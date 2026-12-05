import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import NewsCard from '../components/NewsCard';
import { API_URL } from '../constants/api';
import { useTheme } from '../context/ThemeContext';

export default function ListScreen({ navigation }) {
  // 1. DURUM (STATE)
  const { colors } = useTheme();
  const [news, setNews] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. VERİYİ ÇEK
  const loadNews = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Sunucu hatası: ${response.status}`);
      }
      const json = await response.json();
      setNews((json.hits || []).filter((item) => item.title));
    } catch (e) {
      console.log(e);
      setError('Haberler yüklenemedi. İnterneti kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  // 3. ARAMA SÜZGECİ
  const normalizedSearch = search.trim().toLowerCase();
  const filteredNews = normalizedSearch
    ? news.filter((item) =>
        (item.title || '').toLowerCase().includes(normalizedSearch)
      )
    : news;

  // 4. EKRAN
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TextInput
        style={[
          styles.search,
          {
            backgroundColor: colors.inputBg,
            borderColor: colors.inputBorder,
            color: colors.text,
          },
        ]}
        placeholder="Haberlerde ara..."
        placeholderTextColor={colors.placeholder}
        value={search}
        onChangeText={setSearch}
        autoCapitalize="none"
        autoCorrect={false}
      />

      {loading && (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={styles.loader}
        />
      )}

      {error && (
        <View style={[styles.errorBox, { backgroundColor: colors.dangerBg }]}>
          <Text style={[styles.errorText, { color: colors.dangerText }]}>
            {error}
          </Text>
          <Pressable style={styles.retry} onPress={loadNews}>
            <Text style={styles.retryText}>Tekrar dene</Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && (
        <FlatList
          data={filteredNews}
          keyExtractor={(item) => String(item.objectID)}
          keyboardShouldPersistTaps="handled"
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
          ListEmptyComponent={
            <Text style={[styles.empty, { color: colors.mutedText }]}>
              {normalizedSearch
                ? 'Aramanızla eşleşen haber bulunamadı.'
                : 'Gösterilecek haber bulunamadı.'}
            </Text>
          }
        />
      )}
    </View>
  );
}

// 5. STİLLER
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  search: {
    height: 44,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 10,
    fontSize: 16,
  },
  loader: {
    marginTop: 40,
  },
  errorBox: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  errorText: {
    textAlign: 'center',
  },
  retry: {
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#dc2626',
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
  separator: {
    height: 1,
  },
  empty: {
    padding: 32,
    textAlign: 'center',
  },
});
