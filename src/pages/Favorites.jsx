import { Heart, Trash2 } from 'lucide-react';
import { useFavoritesContext } from '../context/FavoritesContext';
import MovieCard from '../components/MovieCard';
import EmptyState from '../components/EmptyState';

const Favorites = () => {
  const { favorites, removeFavorite } = useFavoritesContext();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
            <Heart className="text-brand-500" size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Favorites</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'} saved
            </p>
          </div>
        </div>
        {favorites.length > 0 && (
          <button
            onClick={() => favorites.forEach((m) => removeFavorite(m.imdbID))}
            className="btn-ghost text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <Trash2 size={16} />
            Clear All
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <EmptyState type="favorites" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 animate-fade-in">
          {favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
