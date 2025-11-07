import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { DatabaseManager } from '../database';
import { Business } from '../types';

export const BusinessList: React.FC = () => {
  const [businesses, setBusinesses] = useState<Business[]>([]);

  useEffect(() => {
    loadBusinesses();
    
    // Subscribe to changes
    const dbManager = DatabaseManager.getInstance();
    const db = dbManager.getDatabase();
    
    const subscription = db.businesses
      .find()
      .$.subscribe((result:any) => {
        setBusinesses(result.map((doc:any) => doc.toJSON()));
      });

    return () => subscription.unsubscribe();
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

  const renderBusiness = ({ item }: { item: Business }) => (
    <View style={styles.businessItem}>
      <Text style={styles.businessName}>{item.name}</Text>
      <Text style={styles.businessId}>ID: {item.id}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Businesses</Text>
      <FlatList
        data={businesses}
        renderItem={renderBusiness}
        keyExtractor={item => item.id}
        style={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12
  },
  list: {
    flex: 1
  },
  businessItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: 'white',
    marginBottom: 8,
    borderRadius: 4
  },
  businessName: {
    fontSize: 16,
    fontWeight: '500'
  },
  businessId: {
    fontSize: 12,
    color: '#666',
    marginTop: 4
  }
});