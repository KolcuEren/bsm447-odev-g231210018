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
import { useTheme } from '../context/ThemeContext';

export default function SavedScreen({ navigation }) {
  // 1. KAYITLI VERİ VE TEMA
  const { savedItems, loading } = useSaved();
  const { colors } = useTheme();

  // 2. EKRAN
  if (loading) {
    return (
      <View
        style={[styles.centerContainer, { backgroundColor: colors.background }]}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (savedItems.length === 0) {
    return (
      <View
        style={[styles.centerContainer, { backgroundColor: colors.background }]}
      >
        <Ionicons name="bookmark-outline" size={48} color={colors.placeholder} />
        <Text style={[styles.title, { color: colors.text }]}>
          Henüz kaydedilen haber yok
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedText }]}>
          Detay ekranından kaydettiğiniz Python haberleri burada görünecek.
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[styles.listContainer, { backgroundColor: colors.background }]}
    >
      <FlatList
        data={savedItems}
        keyExtractor={(item) => String(item.objectID)}
        renderItem={({ item }) => (
          <NewsCard
            item={item}
            onPress={() => navigation.navigate('Detay', { item })}
          />
        )}
        ItemSeparatorComponent={() => (
          <View
            style={[styles.separator, { backgroundColor: colors.border }]}
          />
        )}
      />
    </View>
  );
}

// 3. STİLLER
const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  listContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  separator: {
    height: 1,
  },
});
