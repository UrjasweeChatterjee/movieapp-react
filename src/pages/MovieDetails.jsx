import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Heart, Star, Clock, Calendar, Users, Film, Award } from 'lucide-react';
import { getMovieById } from '../services/api';
import { useFavoritesContext } from '../context/FavoritesContext';
import { getPosterUrl, formatRating } from '../utils/helpers';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const RatingBadge = ({ source, value }) => (
  <div className="flex flex-col items-center px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-600 gap-1">
    <span className="text-xl font-bold text-gray-900 dark:text-white">{value}</span>
    <span className="text-xs text-gray-500 dark:text-gray-400 text-center leading-tight">{source}</span>
  </div>
);

const InfoRow = ({ icon: Icon, label, value }) => {
  if (!value || value === 'N/A') return null;
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 dark:border-dark-600 last:border-0">
      <div className="mt-0.5 text-brand-500">
        <Icon size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-0.5">{label}</p>
        <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">{value}</p>
      </div>
    </div>
  );
};

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useFavoritesContext();

  const { data: movie, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['movie', id],
    queryFn: () => getMovieById(id),
    staleTime: 1000 * 60 * 10,
    retry: 2,
  });

  if (isLoading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <LoadingSpinner size="lg" text="Loading movie details…" />
    </div>
  );

  if (isError) return (
    <div className="max-w-xl mx-auto py-20 px-4">
      <ErrorMessage message={error?.message} onRetry={refetch} />
    </div>
  );

  const fav = isFavorite(movie.imdbID);
  const rating = formatRating(movie.imdbRating);
  const poster = getPosterUrl(movie.Poster);

  const ratings = movie.Ratings || [];
  const rtScore   = ratings.find(r => r.Source === 'Rotten Tomatoes')?.Value;
  const metaScore = ratings.find(r => r.Source === 'Metacritic')?.Value;

  return (
    <div className="min-h-screen animate-fade-in">
      {/* Blurred backdrop */}
      <div
        className="absolute inset-0 h-80 lg:h-96 bg-cover bg-center blur-2xl opacity-20 dark:opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${poster})` }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="btn-ghost mb-6"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-12">
          {/* Poster Column */}
          <div className="flex flex-col items-center lg:items-start gap-4">
            <div className="w-56 lg:w-full max-w-[280px] rounded-2xl overflow-hidden shadow-card-hover ring-1 ring-white/10">
              <img src={poster} alt={movie.Title} className="w-full h-auto" />
            </div>
            <button
              onClick={() => toggleFavorite(movie)}
              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                fav
                  ? 'bg-brand-500 text-white shadow-glow hover:bg-brand-600'
                  : 'bg-gray-100 dark:bg-dark-600 text-gray-700 dark:text-gray-300 hover:bg-brand-100 dark:hover:bg-brand-500/20 hover:text-brand-500'
              }`}
            >
              <Heart size={16} fill={fav ? 'currentColor' : 'none'} />
              {fav ? 'In Favorites' : 'Add to Favorites'}
            </button>
          </div>

          {/* Details Column */}
          <div className="space-y-6">
            {/* Genre tags */}
            {movie.Genre && movie.Genre !== 'N/A' && (
              <div className="flex flex-wrap gap-2">
                {movie.Genre.split(', ').map((g) => (
                  <span key={g} className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-500/30">
                    {g}
                  </span>
                ))}
              </div>
            )}

            {/* Title & year */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
                {movie.Title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
                {movie.Year !== 'N/A' && <span>{movie.Year}</span>}
                {movie.Runtime !== 'N/A' && <span>· {movie.Runtime}</span>}
                {movie.Rated !== 'N/A' && (
                  <span className="px-2 py-0.5 border border-gray-300 dark:border-dark-500 rounded text-xs font-semibold">
                    {movie.Rated}
                  </span>
                )}
              </div>
            </div>

            {/* Ratings */}
            {(rating || rtScore || metaScore) && (
              <div className="flex flex-wrap gap-3">
                {rating && <RatingBadge source="IMDb" value={`⭐ ${rating}`} />}
                {rtScore && <RatingBadge source="Rotten Tomatoes" value={rtScore} />}
                {metaScore && <RatingBadge source="Metacritic" value={metaScore} />}
              </div>
            )}

            {/* Plot */}
            {movie.Plot && movie.Plot !== 'N/A' && (
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed border-l-4 border-brand-500 pl-4">
                {movie.Plot}
              </p>
            )}

            {/* Info grid */}
            <div className="bg-white dark:bg-dark-700 rounded-2xl shadow-card p-2">
              <InfoRow icon={Users}    label="Director"  value={movie.Director} />
              <InfoRow icon={Users}    label="Cast"      value={movie.Actors} />
              <InfoRow icon={Film}     label="Writer"    value={movie.Writer} />
              <InfoRow icon={Star}     label="IMDb Votes" value={movie.imdbVotes} />
              <InfoRow icon={Calendar} label="Released"  value={movie.Released} />
              <InfoRow icon={Clock}    label="Runtime"   value={movie.Runtime} />
              <InfoRow icon={Award}    label="Awards"    value={movie.Awards} />
            </div>

            {/* Country / Language */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
              {movie.Country && movie.Country !== 'N/A' && (
                <span><strong className="text-gray-700 dark:text-gray-300">Country:</strong> {movie.Country}</span>
              )}
              {movie.Language && movie.Language !== 'N/A' && (
                <span><strong className="text-gray-700 dark:text-gray-300">Language:</strong> {movie.Language}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
