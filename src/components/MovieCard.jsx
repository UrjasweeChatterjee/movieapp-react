import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Heart, GitCompare, Star } from 'lucide-react';
import { useFavoritesContext } from '../context/FavoritesContext';
import { useCompareContext } from '../context/CompareContext';
import { getPosterUrl, formatRating, getYear } from '../utils/helpers';

// Memoized to avoid unnecessary re-renders when parent updates
const MovieCard = memo(({ movie }) => {
  const { imdbID, Title, Year, Poster, imdbRating, Type } = movie;
  const { toggleFavorite, isFavorite } = useFavoritesContext();
  const { toggleCompare, isInCompare, isFull } = useCompareContext();

  const fav     = isFavorite(imdbID);
  const inComp  = isInCompare(imdbID);
  const rating  = formatRating(imdbRating);
  const year    = getYear(Year);
  const poster  = getPosterUrl(Poster);

  const handleFav = (e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(movie); };
  const handleCmp = (e) => { e.preventDefault(); e.stopPropagation(); toggleCompare(movie); };

  return (
    <Link to={`/movie/${imdbID}`} className="group block">
      <div className="card-base relative overflow-hidden transform group-hover:-translate-y-2 transition-all duration-300">
        {/* Poster */}
        <div className="relative aspect-[2/3] overflow-hidden bg-dark-600">
          <img
            src={poster}
            alt={Title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Controls (show on hover) */}
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleFav}
              aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
              className={`p-2 rounded-full backdrop-blur-sm shadow-lg transform hover:scale-110 transition-all duration-200
                ${fav
                  ? 'bg-brand-500 text-white'
                  : 'bg-black/50 text-white hover:bg-brand-500'}`}
            >
              <Heart size={15} fill={fav ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={handleCmp}
              aria-label={inComp ? 'Remove from compare' : 'Add to compare'}
              title={!inComp && isFull ? 'Compare list is full (max 2)' : ''}
              disabled={!inComp && isFull}
              className={`p-2 rounded-full backdrop-blur-sm shadow-lg transform hover:scale-110 transition-all duration-200
                ${inComp
                  ? 'bg-blue-500 text-white'
                  : 'bg-black/50 text-white hover:bg-blue-500'} 
                disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              <GitCompare size={15} />
            </button>
          </div>

          {/* Rating badge */}
          {rating && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/70 backdrop-blur-sm text-yellow-400 text-xs font-bold px-2 py-1 rounded-lg">
              <Star size={11} fill="currentColor" />
              <span>{rating}</span>
            </div>
          )}
        </div>

        {/* Card footer */}
        <div className="p-3">
          <h3 className="font-semibold text-sm text-gray-900 dark:text-white leading-tight line-clamp-2 group-hover:text-brand-500 transition-colors duration-200">
            {Title}
          </h3>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-gray-500 dark:text-gray-400">{year}</span>
            {Type && (
              <span className="text-xs text-brand-400 font-medium capitalize">{Type}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
});

MovieCard.displayName = 'MovieCard';
export default MovieCard;
