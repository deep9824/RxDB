import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import { DatabaseManager } from '../database';
import { Article, Business } from '../types';

export const ArticleList: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [businesses, setBusinesses] = useState<{[key: string]: Business}>({});

  useEffect(() => {
    loadArticlesAndBusinesses();
    
    // Subscribe to real-time changes
    const dbManager = DatabaseManager.getInstance();
    const db = dbManager.getDatabase();
    
    const articleSubscription = db.articles
      .find()
      .$.subscribe((result:any) => {
        setArticles(result.map((doc:any) => doc.toJSON()));
      });

    const businessSubscription = db.businesses
      .find()
      .$.subscribe((result:any) => {
        const businessMap: {[key: string]: Business} = {};
        result.forEach((doc:any) => {
          const business = doc.toJSON();
          businessMap[business.id] = business;
        });
        setBusinesses(businessMap);
      });

    return () => {
      articleSubscription.unsubscribe();
      businessSubscription.unsubscribe();
    };
  }, []);

  const loadArticlesAndBusinesses = async () => {
    try {
      const dbManager = DatabaseManager.getInstance();
      const db = dbManager.getDatabase();
      
      const articlesResult = await db.articles.find().exec();
      setArticles(articlesResult.map((doc:any) => doc.toJSON()));

      const businessesResult = await db.businesses.find().exec();
      const businessMap: {[key: string]: Business} = {};
      businessesResult.forEach((doc:any) => {
        const business = doc.toJSON();
        businessMap[business.id] = business;
      });
      setBusinesses(businessMap);
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Error', 'Failed to load articles');
    }
  };

  const renderArticle = ({ item }: { item: Article }) => (
    <View style={styles.articleItem}>
      <Text style={styles.articleName}>{item.name}</Text>
      <Text style={styles.articleDetails}>
        Quantity: {item.qty} | Price: ${item.selling_price}
      </Text>
      <Text style={styles.businessName}>
        Business: {businesses[item.business_id]?.name || 'Unknown Business'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Articles</Text>
      {articles.length === 0 ? (
        <Text style={styles.emptyText}>No articles found. Create some articles to see them here.</Text>
      ) : (
        <FlatList
          data={articles}
          renderItem={renderArticle}
          keyExtractor={item => item.id}
          style={styles.list}
        />
      )}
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
  articleItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: 'white',
    marginBottom: 8,
    borderRadius: 4
  },
  articleName: {
    fontSize: 16,
    fontWeight: '500'
  },
  articleDetails: {
    fontSize: 14,
    color: '#666',
    marginTop: 4
  },
  businessName: {
    fontSize: 12,
    color: '#888',
    marginTop: 2
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    marginTop: 20,
    fontStyle: 'italic'
  }
});