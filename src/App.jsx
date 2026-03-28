import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { ThemeProvider } from './context/ThemeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { CompareProvider } from './context/CompareContext';

import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import LoadingSpinner from './components/LoadingSpinner';

// Lazy-loaded pages for better performance
const Home         = lazy(() => import('./pages/Home'));
const MovieDetails = lazy(() => import('./pages/MovieDetails'));
const Favorites    = lazy(() => import('./pages/Favorites'));
const Compare      = lazy(() => import('./pages/Compare'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <LoadingSpinner size="lg" text="Loading…" />
  </div>
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <FavoritesProvider>
          <CompareProvider>
            <BrowserRouter>
              <div className="min-h-screen bg-gray-50 dark:bg-dark-900 transition-colors duration-300">
                <Navbar />
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/"          element={<Home />} />
                    <Route path="/movie/:id" element={<MovieDetails />} />
                    <Route path="/favorites" element={<Favorites />} />
                    <Route path="/compare"   element={<Compare />} />
                    {/* 404 fallback */}
                    <Route path="*" element={
                      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center gap-4">
                        <span className="text-7xl">🎬</span>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Page Not Found</h2>
                        <p className="text-gray-500 dark:text-gray-400">The page you are looking for doesn&#39;t exist.</p>
                      </div>
                    } />
                  </Routes>
                </Suspense>
                <ScrollToTop />
              </div>
            </BrowserRouter>
          </CompareProvider>
        </FavoritesProvider>
      </ThemeProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
