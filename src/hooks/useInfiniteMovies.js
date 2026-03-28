import { useInfiniteQuery } from '@tanstack/react-query';
import { searchMovies } from '../services/api';

/**
 * Infinite scrolling hook for movie search results.
 * Uses TanStack Query's useInfiniteQuery to manage paginated OMDb responses.
 * @param {string} query - Search term
 */
const useInfiniteMovies = (query) => {
  return useInfiniteQuery({
    queryKey: ['movies', query],
    queryFn: ({ pageParam = 1 }) => searchMovies(query, pageParam),
    getNextPageParam: (lastPage, allPages) => {
      const totalResults = parseInt(lastPage.totalResults, 10);
      const loadedCount = allPages.reduce(
        (acc, page) => acc + (page.Search?.length || 0),
        0
      );
      return loadedCount < totalResults ? allPages.length + 1 : undefined;
    },
    enabled: !!query && query.trim().length >= 1,
    staleTime: 1000 * 60 * 5, // 5 minutes
    cacheTime: 1000 * 60 * 10,
    retry: 2,
  });
};

export default useInfiniteMovies;
