import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { BusinessForm } from '../components/BusinessForm';
import { ArticleForm } from '../components/ArticleForm';
import { BusinessList } from '../components/BusinessList';
import { ArticleList } from '../components/ArticleList';

export const HomeScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'businesses' | 'articles' | 'businessList' | 'articleList'>('businesses');

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Offline CRUD App</Text>
      
      <View style={styles.tabContainer}>
        <Text 
          style={[styles.tab, activeTab === 'businesses' && styles.activeTab]}
          onPress={() => setActiveTab('businesses')}
        >
          Add Business
        </Text>
        <Text 
          style={[styles.tab, activeTab === 'articles' && styles.activeTab]}
          onPress={() => setActiveTab('articles')}
        >
          Add Article
        </Text>
        <Text 
          style={[styles.tab, activeTab === 'businessList' && styles.activeTab]}
          onPress={() => setActiveTab('businessList')}
        >
          View Businesses
        </Text>
        <Text 
          style={[styles.tab, activeTab === 'articleList' && styles.activeTab]}
          onPress={() => setActiveTab('articleList')}
        >
          View Articles
        </Text>
      </View>

      <View style={styles.content}>
        {activeTab === 'businesses' && (
          <ScrollView style={styles.scrollContent}>
            <BusinessForm />
          </ScrollView>
        )}
        {activeTab === 'articles' && (
          <ScrollView style={styles.scrollContent}>
            <ArticleForm />
          </ScrollView>
        )}
        {activeTab === 'businessList' && <BusinessList />}
        {activeTab === 'articleList' && <ArticleList />}
      </View>
    </View>
  );
};

// ... keep the same styles as before
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: 'white'
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingHorizontal: 4
  },
  tab: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    flex: 1
  },
  activeTab: {
    color: '#007AFF',
    fontWeight: 'bold',
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF'
  },
  content: {
    flex: 1
  },
  scrollContent: {
    flex: 1
  }
});