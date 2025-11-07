import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { DatabaseManager } from './src/database';
import { ReplicationManager } from './src/database/replication';
import { HomeScreen } from './src/screens/HomeScreen';

const App: React.FC = () => {
  const [isDbReady, setIsDbReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      console.log('Starting app initialization...');
      
      // Initialize database
      const dbManager = DatabaseManager.getInstance();
      const db = await dbManager.init();
      console.log('Database initialized successfully');
      
      // Initialize replication
      const replicationManager = new ReplicationManager();
      replicationManager.setupConnectivityListener(db);
      console.log('Replication manager initialized');
      
      setIsDbReady(true);
    } catch (err) {
      console.error('App initialization failed:', err);
      setError('Failed to initialize application');
    }
  };

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (!isDbReady) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Initializing Database...</Text>
      </View>
    );
  }

  return <HomeScreen />;
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white'
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666'
  },
  error: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center'
  }
});

export default App;