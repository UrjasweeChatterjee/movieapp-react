import { Search, Film } from 'lucide-react';

const EmptyState = ({ type = 'search', query = '' }) => {
  const configs = {
    search: {
      icon: Search,
      title: 'No results found',
      message: query ? `No movies found for "${query}". Try a different search term.` : 'Start typing to search for movies.',
    },
    favorites: {
      icon: Film,
      title: 'No favorites yet',
      message: 'Browse movies and click the heart icon to save your favorites here.',
    },
    compare: {
      icon: Film,
      title: 'No movies selected',
      message: 'Select up to 2 movies from the home page to compare them side by side.',
    },
  };

  const { icon: Icon, title, message } = configs[type] || configs.search;

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center animate-fade-in">
      <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-dark-600 flex items-center justify-center">
        <Icon className="text-gray-400 dark:text-gray-500" size={36} />
      </div>
      <div>
        <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-sm">{message}</p>
      </div>
    </div>
  );
};

export default EmptyState;
