import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { DatabaseManager } from '../database';
import uuid from 'react-native-uuid';

export const BusinessForm: React.FC = () => {
  const [businessName, setBusinessName] = useState('');

  const handleCreateBusiness = async () => {
    if (!businessName.trim()) {
      Alert.alert('Error', 'Please enter a business name');
      return;
    }

    try {
      const dbManager = DatabaseManager.getInstance();
      const db = dbManager.getDatabase();

      const newBusiness = {
        id: uuid.v4(),
        name: businessName.trim(),
        created: new Date().toISOString()
      };

      await db.businesses.insert(newBusiness);
      setBusinessName('');
      Alert.alert('Success', 'Business created successfully!');
    } catch (error) {
      console.error('Error creating business:', error);
      Alert.alert('Error', 'Failed to create business');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter business name"
        value={businessName}
        onChangeText={setBusinessName}
      />
      <Button title="Create Business" onPress={handleCreateBusiness} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 12,
    borderRadius: 4,
    backgroundColor: 'white'
  }
});