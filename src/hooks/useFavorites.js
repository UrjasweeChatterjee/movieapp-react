import { useState, useCallback } from 'react';

const STORAGE_KEY = 'movieapp_favorites';

const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (favorites) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    /* silently fail */
  }
};

/**
 * Hook to manage a favorites list persisted in localStorage.
 */
const useFavorites = () => {
  const [favorites, setFavorites] = useState(loadFromStorage);

  const addFavorite = useCallback((movie) => {
    setFavorites((prev) => {
      if (prev.some((m) => m.imdbID === movie.imdbID)) return prev;
      const updated = [movie, ...prev];
      saveToStorage(updated);
      return updated;
    });
  }, []);

  const removeFavorite = useCallback((imdbID) => {
    setFavorites((prev) => {
      const updated = prev.filter((m) => m.imdbID !== imdbID);
      saveToStorage(updated);
      return updated;
    });
  }, []);

  const isFavorite = useCallback(
    (imdbID) => favorites.some((m) => m.imdbID === imdbID),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (movie) => {
      if (isFavorite(movie.imdbID)) {
        removeFavorite(movie.imdbID);
      } else {
        addFavorite(movie);
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  return { favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite };
};

export default useFavorites;
