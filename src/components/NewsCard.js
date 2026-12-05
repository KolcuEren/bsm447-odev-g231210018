import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../context/ThemeContext';
import { formatRelativeTime, isPopularStory } from '../utils/formatters';

export default function NewsCard({ item, onPress }) {
  const { colors } = useTheme();
  const points = item.points ?? 0;
  const comments = item.num_comments ?? 0;
  const relativeTime = formatRelativeTime(item.created_at);
  const popular = isPopularStory(points);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: pressed ? colors.surfacePressed : colors.surface },
      ]}
    >
      {popular && (
        <View style={[styles.popularBadge, { backgroundColor: colors.badgeBg }]}>
          <Text style={[styles.popularBadgeText, { color: colors.badgeText }]}>
            Popüler
          </Text>
        </View>
      )}
      <Text style={[styles.rowTitle, { color: colors.text }]}>{item.title}</Text>
      <View style={styles.metaRow}>
        <Text style={[styles.rowMeta, { color: colors.mutedText }]}>
          {points} puan
        </Text>
        <Text style={[styles.rowMeta, { color: colors.mutedText }]}>·</Text>
        <Text style={[styles.rowMeta, { color: colors.mutedText }]}>
          {comments} yorum
        </Text>
        {relativeTime ? (
          <>
            <Text style={[styles.rowMeta, { color: colors.mutedText }]}>·</Text>
            <Text style={[styles.rowMeta, { color: colors.mutedText }]}>
              {relativeTime}
            </Text>
          </>
        ) : null}
      </View>
    </Pressable>
  );
}

// STİLLER
const styles = StyleSheet.create({
  row: {
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  popularBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 6,
  },
  popularBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  rowMeta: {
    fontSize: 13,
  },
});
