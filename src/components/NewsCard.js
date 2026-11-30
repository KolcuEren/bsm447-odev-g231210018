import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatRelativeTime, isPopularStory } from '../utils/formatters';

export default function NewsCard({ item, onPress }) {
  const points = item.points ?? 0;
  const comments = item.num_comments ?? 0;
  const relativeTime = formatRelativeTime(item.created_at);
  const popular = isPopularStory(points);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      {popular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularBadgeText}>Popüler</Text>
        </View>
      )}
      <Text style={styles.rowTitle}>{item.title}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.rowMeta}>{points} puan</Text>
        <Text style={styles.rowMeta}>·</Text>
        <Text style={styles.rowMeta}>{comments} yorum</Text>
        {relativeTime ? (
          <>
            <Text style={styles.rowMeta}>·</Text>
            <Text style={styles.rowMeta}>{relativeTime}</Text>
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
    backgroundColor: '#fff',
  },
  rowPressed: {
    backgroundColor: '#f1f5f9',
  },
  popularBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 6,
  },
  popularBadgeText: {
    color: '#b45309',
    fontSize: 12,
    fontWeight: '700',
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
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
    color: '#64748b',
  },
});
