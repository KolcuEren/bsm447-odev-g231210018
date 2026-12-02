import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import NewsCard from '../components/NewsCard';
import { useSaved } from '../context/SavedContext';

export default function SavedScreen({ navigation }) {
  // 1. KAYITLI VERİ
  const { savedItems, loading } = useSaved();

  // 2. EKRAN
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  if (savedItems.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="bookmark-outline" size={48} color="#94a3b8" />
        <Text style={styles.title}>Henüz kaydedilen haber yok</Text>
        <Text style={styles.subtitle}>
          Detay ekranından kaydettiğiniz Python haberleri burada görünecek.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={savedItems}
        keyExtractor={(item) => String(item.objectID)}
        renderItem={({ item }) => (
          <NewsCard
            item={item}
            onPress={() => navigation.navigate('Detay', { item })}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

// 3. STİLLER
const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  listContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
    marginTop: 12,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
  },
  separator: {
    height: 1,
    backgroundColor: '#e2e8f0',
  },
});
