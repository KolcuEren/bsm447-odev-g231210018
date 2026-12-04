import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { DARK_THEME, LIGHT_THEME } from '../constants/themes';

const THEME_STORAGE_KEY = '@pynews_theme';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // 1. DURUM (STATE)
  const [isDark, setIsDark] = useState(false);

  // 2. KAYITLI TEMAYI YÜKLE
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme === 'dark') {
          setIsDark(true);
        }
      } catch (e) {
        console.log(e);
      }
    };

    loadTheme();
  }, []);

  // 3. TEMA DEĞİŞTİR VE KAYDET
  const toggleTheme = async () => {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);

    try {
      await AsyncStorage.setItem(
        THEME_STORAGE_KEY,
        nextIsDark ? 'dark' : 'light'
      );
    } catch (e) {
      console.log(e);
    }
  };

  const colors = isDark ? DARK_THEME : LIGHT_THEME;

  return (
    <ThemeContext.Provider value={{ isDark, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
