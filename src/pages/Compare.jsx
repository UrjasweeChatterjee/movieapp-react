import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { GitCompare, Trash2, Star, Clock, Calendar, Film, Award, Users } from 'lucide-react';
import { useCompareContext } from '../context/CompareContext';
import { getMovieById } from '../services/api';
import { getPosterUrl, formatRating } from '../utils/helpers';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';

// Row with optional "winner" highlight
const CompareRow = ({ label, icon: Icon, a, b }) => {
  // Highlight numeric winner
  const aNum = parseFloat(a);
  const bNum = parseFloat(b);
  let aWins = false, bWins = false;
  if (!isNaN(aNum) && !isNaN(bNum)) {
    aWins = aNum > bNum;
    bWins = bNum > aNum;
  }

  const cellClass = (wins) =>
    `text-sm font-medium text-center py-3 px-4 flex-1 ${
      wins
        ? 'text-green-600 dark:text-green-400 font-bold'
        : 'text-gray-700 dark:text-gray-300'
    }`;

  return (
    <div className="flex items-stretch border-b border-gray-100 dark:border-dark-600 last:border-0 hover:bg-gray-50 dark:hover:bg-dark-600/50 transition-colors duration-150">
      {/* A value */}
      <div className={cellClass(aWins)}>{a || '—'}</div>
      {/* Label center */}
      <div className="flex items-center justify-center gap-1.5 w-36 text-xs font-semibold text-gray-500 dark:text-gray-400 py-3 px-2 text-center border-x border-gray-100 dark:border-dark-600">
        <Icon size={13} className="text-brand-500 shrink-0" />
        <span>{label}</span>
      </div>
      {/* B value */}
      <div className={cellClass(bWins)}>{b || '—'}</div>
    </div>
  );
};

const MovieColumn = ({ movie, onRemove }) => {
  const { data, isLoading } = useQuery({
    queryKey: ['movie', movie.imdbID],
    queryFn: () => getMovieById(movie.imdbID),
    staleTime: 1000 * 60 * 10,
  });

  if (isLoading) return (
    <div className="flex-1 flex items-center justify-center py-20">
      <LoadingSpinner text="Loading…" />
    </div>
  );

  const poster = getPosterUrl(data?.Poster || movie.Poster);

  return (
    <div className="flex-1 min-w-0">
      <div className="sticky top-20 space-y-3">
        <div className="relative rounded-2xl overflow-hidden shadow-card aspect-[2/3]">
          <img src={poster} alt={movie.Title} className="w-full h-full object-cover" />
          <button
            onClick={() => onRemove(movie.imdbID)}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-brand-500 transition-colors duration-200"
            aria-label="Remove from compare"
          >
            <Trash2 size={14} />
          </button>
        </div>
        <h3 className="font-bold text-base text-center text-gray-900 dark:text-white leading-tight px-2">
          {data?.Title || movie.Title}
        </h3>
      </div>
    </div>
  );
};

const Compare = () => {
  const { compareList, removeFromCompare } = useCompareContext();
  const navigate = useNavigate();

  const { data: a } = useQuery({
    queryKey: ['movie', compareList[0]?.imdbID],
    queryFn: () => getMovieById(compareList[0].imdbID),
    enabled: !!compareList[0],
    staleTime: 1000 * 60 * 10,
  });
  const { data: b } = useQuery({
    queryKey: ['movie', compareList[1]?.imdbID],
    queryFn: () => getMovieById(compareList[1].imdbID),
    enabled: !!compareList[1],
    staleTime: 1000 * 60 * 10,
  });

  const rows = [
    { label: 'Year',     icon: Calendar, av: a?.Year,       bv: b?.Year },
    { label: 'Rating',   icon: Star,     av: a?.imdbRating, bv: b?.imdbRating },
    { label: 'Runtime',  icon: Clock,    av: a?.Runtime,    bv: b?.Runtime },
    { label: 'Genre',    icon: Film,     av: a?.Genre,      bv: b?.Genre },
    { label: 'Director', icon: Users,    av: a?.Director,   bv: b?.Director },
    { label: 'Awards',   icon: Award,    av: a?.Awards,     bv: b?.Awards },
    { label: 'Votes',    icon: Users,    av: a?.imdbVotes,  bv: b?.imdbVotes },
    { label: 'Country',  icon: Film,     av: a?.Country,    bv: b?.Country },
    { label: 'Language', icon: Film,     av: a?.Language,   bv: b?.Language },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
          <GitCompare className="text-blue-500" size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Movie Comparison</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {compareList.length < 2
              ? `Select ${2 - compareList.length} more movie(s) to compare`
              : 'Side-by-side comparison'}
          </p>
        </div>
        {compareList.length < 2 && (
          <button onClick={() => navigate('/')} className="btn-primary ml-auto">
            Browse Movies
          </button>
        )}
      </div>

      {compareList.length === 0 ? (
        <EmptyState type="compare" />
      ) : (
        <div className="space-y-6">
          {/* Poster columns */}
          <div className="flex gap-6 lg:gap-12">
            {compareList.map((movie) => (
              <MovieColumn key={movie.imdbID} movie={movie} onRemove={removeFromCompare} />
            ))}
            {compareList.length === 1 && (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 min-h-[300px] border-2 border-dashed border-gray-200 dark:border-dark-600 rounded-2xl">
                <GitCompare className="text-gray-300 dark:text-dark-500" size={40} />
                <p className="text-sm text-gray-400 dark:text-gray-600 font-medium">
                  Select a 2nd movie from home
                </p>
              </div>
            )}
          </div>

          {/* Comparison table */}
          {compareList.length === 2 && (
            <div className="bg-white dark:bg-dark-700 rounded-2xl shadow-card overflow-hidden animate-fade-in">
              {rows.map(({ label, icon, av, bv }) => (
                <CompareRow key={label} label={label} icon={icon} a={av} b={bv} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Compare;
