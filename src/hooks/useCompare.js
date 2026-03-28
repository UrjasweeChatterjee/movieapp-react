import { useState, useCallback } from 'react';

const MAX_COMPARE = 2;

/**
 * Hook to manage up to 2 movies selected for comparison.
 */
const useCompare = () => {
  const [compareList, setCompareList] = useState([]);

  const addToCompare = useCallback((movie) => {
    setCompareList((prev) => {
      if (prev.some((m) => m.imdbID === movie.imdbID)) return prev;
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, movie];
    });
  }, []);

  const removeFromCompare = useCallback((imdbID) => {
    setCompareList((prev) => prev.filter((m) => m.imdbID !== imdbID));
  }, []);

  const isInCompare = useCallback(
    (imdbID) => compareList.some((m) => m.imdbID === imdbID),
    [compareList]
  );

  const toggleCompare = useCallback(
    (movie) => {
      if (isInCompare(movie.imdbID)) {
        removeFromCompare(movie.imdbID);
      } else {
        addToCompare(movie);
      }
    },
    [isInCompare, addToCompare, removeFromCompare]
  );

  const clearCompare = useCallback(() => setCompareList([]), []);

  return {
    compareList,
    addToCompare,
    removeFromCompare,
    isInCompare,
    toggleCompare,
    clearCompare,
    isFull: compareList.length >= MAX_COMPARE,
  };
};

export default useCompare;
