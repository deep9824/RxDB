import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { DatabaseManager } from '../database';
import uuid from 'react-native-uuid';
import { Business } from '../types';

export const ArticleForm: React.FC = () => {
  const [articleName, setArticleName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [selectedBusinessId, setSelectedBusinessId] = useState('');
  const [businesses, setBusinesses] = useState<Business[]>([]);

  useEffect(() => {
    loadBusinesses();
  }, []);

  const loadBusinesses = async () => {
    try {
      const dbManager = DatabaseManager.getInstance();
      const db = dbManager.getDatabase();
      const result = await db.businesses.find().exec();
      setBusinesses(result.map((doc:any) => doc.toJSON()));
    } catch (error) {
      console.error('Error loading businesses:', error);
    }
  };

  const handleCreateArticle = async () => {
    if (!articleName.trim() || !quantity || !sellingPrice || !selectedBusinessId) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    try {
      const dbManager = DatabaseManager.getInstance();
      const db = dbManager.getDatabase();

      const newArticle = {
        id: uuid.v4(),
        name: articleName.trim(),
        qty: parseInt(quantity),
        selling_price: parseFloat(sellingPrice),
        business_id: selectedBusinessId,
        created: new Date().toISOString(),
      };

      await db.articles.insert(newArticle);

      setArticleName('');
      setQuantity('');
      setSellingPrice('');
      setSelectedBusinessId('');

      Alert.alert('Success', 'Article created successfully!');
    } catch (error) {
      console.error('Error creating article:', error);
      Alert.alert('Error', 'Failed to create article');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Article name"
        value={articleName}
        onChangeText={setArticleName}
      />
      <TextInput
        style={styles.input}
        placeholder="Quantity"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Selling price"
        value={sellingPrice}
        onChangeText={setSellingPrice}
        keyboardType="decimal-pad"
      />

      <Picker
        selectedValue={selectedBusinessId}
        onValueChange={setSelectedBusinessId}
        style={styles.picker}
      >
        <Picker.Item label="Select a business" value="" />
        {businesses.map((business) => (
          <Picker.Item key={business.id} label={business.name} value={business.id} />
        ))}
      </Picker>

      <Button title="Create Article" onPress={handleCreateArticle} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 12,
    borderRadius: 4,
    backgroundColor: 'white',
  },
  picker: {
    marginBottom: 12,
    backgroundColor: 'white',
  },
});
