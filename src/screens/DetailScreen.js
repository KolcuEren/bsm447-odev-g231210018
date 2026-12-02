import React from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { getFallbackUrl } from '../constants/api';
import { useSaved } from '../context/SavedContext';
import {
  formatDate,
  formatRelativeTime,
  isPopularStory,
} from '../utils/formatters';

export default function DetailScreen({ route }) {
  // 1. PARAMETRE VE KAYIT DURUMU
  const { isSaved, toggleSave } = useSaved();
  const item = route.params?.item;

  if (!item) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Haber bilgisi bulunamadı.</Text>
      </View>
    );
  }

  const saved = isSaved(item.objectID);
  const points = item.points ?? 0;
  const comments = item.num_comments ?? 0;
  const popular = isPopularStory(points);
  const relativeTime = formatRelativeTime(item.created_at);
  const formattedDate = formatDate(item.created_at);
  const targetUrl = item.url?.trim()
    ? item.url.trim()
    : getFallbackUrl(item.objectID);

  // 2. HABERİ AÇ
  const openNews = async () => {
    try {
      await Linking.openURL(targetUrl);
    } catch (e) {
      console.log(e);
      Alert.alert('Hata', 'Haber bağlantısı açılamadı.');
    }
  };

  // 3. EKRAN
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        {popular && (
          <View style={styles.popularBadge}>
            <Text style={styles.popularBadgeText}>Popüler</Text>
          </View>
        )}

        <Text style={styles.title}>{item.title}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Yazar</Text>
          <Text style={styles.value}>{item.author || 'Bilinmiyor'}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Tarih</Text>
          <Text style={styles.value}>
            {relativeTime ? `${formattedDate} (${relativeTime})` : formattedDate}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Puan</Text>
          <Text style={styles.value}>{points}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Yorum</Text>
          <Text style={styles.value}>{comments}</Text>
        </View>

        <View style={[styles.infoRow, styles.lastInfoRow]}>
          <Text style={styles.label}>Bağlantı</Text>
          <Text style={styles.urlValue} numberOfLines={2}>
            {targetUrl}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={openNews}
        style={({ pressed }) => [
          styles.openButton,
          pressed && styles.openButtonPressed,
        ]}
      >
        <Text style={styles.openButtonText}>Haberi aç</Text>
      </Pressable>

      <Pressable
        onPress={() => toggleSave(item)}
        style={({ pressed }) => [
          styles.saveButton,
          saved ? styles.removeButton : styles.addButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text
          style={[
            styles.saveButtonText,
            saved ? styles.removeButtonText : styles.addButtonText,
          ]}
        >
          {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

// 4. STİLLER
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
    color: '#64748b',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  popularBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 8,
  },
  popularBadgeText: {
    color: '#b45309',
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    lineHeight: 28,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    gap: 12,
  },
  lastInfoRow: {
    paddingBottom: 2,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  value: {
    flex: 1,
    textAlign: 'right',
    fontSize: 14,
    color: '#0f172a',
  },
  urlValue: {
    flex: 1,
    textAlign: 'right',
    fontSize: 13,
    color: '#2563eb',
  },
  openButton: {
    marginTop: 16,
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  openButtonPressed: {
    backgroundColor: '#1d4ed8',
  },
  openButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  saveButton: {
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
  },
  addButton: {
    backgroundColor: '#fff',
    borderColor: '#2563eb',
  },
  removeButton: {
    backgroundColor: '#fef2f2',
    borderColor: '#fca5a5',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  addButtonText: {
    color: '#2563eb',
  },
  removeButtonText: {
    color: '#b91c1c',
  },
});
