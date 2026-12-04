import React from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { isDark, colors, toggleTheme } = useTheme();

  return (
    <View style={styles.container}>
      <Ionicons
        name={isDark ? 'moon' : 'sunny-outline'}
        size={18}
        color={colors.text}
      />
      <Switch
        value={isDark}
        onValueChange={toggleTheme}
        trackColor={{ false: '#cbd5e1', true: '#2563eb' }}
        thumbColor="#ffffff"
        accessibilityLabel="Karanlık tema anahtarı"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginRight: 12,
  },
});
