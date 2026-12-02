import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@pynews_saved_stories';

const SavedContext = createContext();

export function SavedProvider({ children }) {
  // 1. DURUM (STATE)
  const [savedItems, setSavedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2. KAYITLARI YÜKLE
  useEffect(() => {
    const loadSavedItems = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setSavedItems(parsed);
          }
        }
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    };

    loadSavedItems();
  }, []);

  // 3. KAYIT KONTROLÜ VE EKLEME / ÇIKARMA
  const isSaved = (objectID) =>
    savedItems.some((item) => String(item.objectID) === String(objectID));

  const toggleSave = async (story) => {
    if (!story || !story.objectID) {
      return;
    }

    const alreadySaved = isSaved(story.objectID);
    const updated = alreadySaved
      ? savedItems.filter(
          (item) => String(item.objectID) !== String(story.objectID)
        )
      : [story, ...savedItems];

    setSavedItems(updated);

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <SavedContext.Provider value={{ savedItems, loading, isSaved, toggleSave }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}
