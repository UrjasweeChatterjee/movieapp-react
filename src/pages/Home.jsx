import { useState, useEffect, useRef, useCallback } from 'react';
import { Flame, TrendingUp } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import useDebounce from '../hooks/useDebounce';
import useInfiniteMovies from '../hooks/useInfiniteMovies';

const DEFAULT_QUERY = 'Batman';

const Home = () => {
  const [searchInput, setSearchInput] = useState('');
  const debouncedQuery = useDebounce(searchInput, 500);
  const activeQuery = debouncedQuery.trim() || DEFAULT_QUERY;
  const isSearching = debouncedQuery.trim().length > 0;

  const observerRef = useRef(null);
  const loadMoreRef = useRef(null);

  const {
    data,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    isError,
    error,
    refetch,
  } = useInfiniteMovies(activeQuery);

  // Flatten all pages into one array
  const movies = data?.pages?.flatMap((p) => p.Search || []) ?? [];

  // Infinite scroll via IntersectionObserver
  const handleObserver = useCallback(
    (entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    [fetchNextPage, hasNextPage, isFetchingNextPage]
  );

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();
    observerRef.current = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: '0px 0px 300px 0px',
      threshold: 0,
    });
    if (loadMoreRef.current) observerRef.current.observe(loadMoreRef.current);
    return () => observerRef.current?.disconnect();
  }, [handleObserver]);

  const skeletonCount = 10;

  return (
    <div className="min-h-screen">
      {/* Hero / Search Section */}
      <div className="relative bg-hero-gradient py-12 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 w-64 h-64 bg-brand-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-20 w-48 h-48 bg-purple-700 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-2xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-semibold uppercase tracking-wider">
            <Flame size={12} />
            Discover Movies
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Find Your Next{' '}
            <span className="text-gradient">Favourite Film</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Search from millions of movies, series, and documentaries
          </p>
          <SearchBar value={searchInput} onChange={setSearchInput} />
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Section header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp size={20} className="text-brand-500" />
            <h2 className="section-title">
              {isSearching ? `Results for "${debouncedQuery}"` : 'Trending Now'}
            </h2>
          </div>
          {movies.length > 0 && (
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {data?.pages?.[0]?.totalResults
                ? `${parseInt(data.pages[0].totalResults).toLocaleString()} results`
                : ''}
            </span>
          )}
        </div>

        {/* Error State */}
        {isError && !isLoading && (
          <ErrorMessage message={error?.message} onRetry={refetch} />
        )}

        {/* Movie Grid */}
        {!isError && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 animate-fade-in">
            {isLoading
              ? Array.from({ length: skeletonCount }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))
              : movies.map((movie) => (
                  <MovieCard key={movie.imdbID} movie={movie} />
                ))}
          </div>
        )}

        {/* Empty State */}
        {!isError && !isLoading && movies.length === 0 && (
          <EmptyState type="search" query={debouncedQuery} />
        )}

        {/* Infinite scroll sentinel */}
        <div ref={loadMoreRef} className="h-4 mt-6" />

        {/* Loading more */}
        {isFetchingNextPage && (
          <LoadingSpinner text="Loading more movies…" />
        )}

        {/* End of results */}
        {!hasNextPage && movies.length > 0 && !isFetchingNextPage && (
          <p className="text-center text-sm text-gray-400 dark:text-gray-600 py-6">
            You&#39;ve seen all results
          </p>
        )}
      </main>
    </div>
  );
};

export default Home;
