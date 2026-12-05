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
import { useTheme } from '../context/ThemeContext';
import {
  formatDate,
  formatRelativeTime,
  isPopularStory,
} from '../utils/formatters';

export default function DetailScreen({ route }) {
  // 1. PARAMETRE, TEMA VE KAYIT DURUMU
  const { isSaved, toggleSave } = useSaved();
  const { colors } = useTheme();
  const item = route.params?.item;

  if (!item) {
    return (
      <View
        style={[styles.emptyContainer, { backgroundColor: colors.background }]}
      >
        <Text style={[styles.emptyText, { color: colors.mutedText }]}>
          Haber bilgisi bulunamadı.
        </Text>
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
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        {popular && (
          <View
            style={[styles.popularBadge, { backgroundColor: colors.badgeBg }]}
          >
            <Text style={[styles.popularBadgeText, { color: colors.badgeText }]}>
              Popüler
            </Text>
          </View>
        )}

        <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>

        <View style={[styles.infoRow, { borderTopColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.mutedText }]}>Yazar</Text>
          <Text style={[styles.value, { color: colors.text }]}>
            {item.author || 'Bilinmiyor'}
          </Text>
        </View>

        <View style={[styles.infoRow, { borderTopColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.mutedText }]}>Tarih</Text>
          <Text style={[styles.value, { color: colors.text }]}>
            {relativeTime ? `${formattedDate} (${relativeTime})` : formattedDate}
          </Text>
        </View>

        <View style={[styles.infoRow, { borderTopColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.mutedText }]}>Puan</Text>
          <Text style={[styles.value, { color: colors.text }]}>{points}</Text>
        </View>

        <View style={[styles.infoRow, { borderTopColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.mutedText }]}>Yorum</Text>
          <Text style={[styles.value, { color: colors.text }]}>{comments}</Text>
        </View>

        <View
          style={[
            styles.infoRow,
            styles.lastInfoRow,
            { borderTopColor: colors.border },
          ]}
        >
          <Text style={[styles.label, { color: colors.mutedText }]}>
            Bağlantı
          </Text>
          <Text
            style={[styles.urlValue, { color: colors.primary }]}
            numberOfLines={2}
          >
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
          saved
            ? {
                backgroundColor: colors.dangerBg,
                borderColor: colors.dangerBorder,
              }
            : {
                backgroundColor: colors.surface,
                borderColor: colors.primary,
              },
          pressed && styles.buttonPressed,
        ]}
      >
        <Text
          style={[
            styles.saveButtonText,
            { color: saved ? colors.dangerText : colors.primary },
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
  },
  content: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  popularBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 8,
  },
  popularBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 28,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 12,
  },
  lastInfoRow: {
    paddingBottom: 2,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  value: {
    flex: 1,
    textAlign: 'right',
    fontSize: 14,
  },
  urlValue: {
    flex: 1,
    textAlign: 'right',
    fontSize: 13,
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
  buttonPressed: {
    opacity: 0.8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
