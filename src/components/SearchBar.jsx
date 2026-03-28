import { memo } from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = memo(({ value, onChange, placeholder = 'Search movies, series…' }) => {
  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-500 transition-colors duration-200">
        <Search size={20} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-12 pr-12 py-3.5 rounded-2xl text-sm font-medium
          bg-white dark:bg-dark-700
          border border-gray-200 dark:border-dark-500
          text-gray-900 dark:text-white
          placeholder-gray-400 dark:placeholder-gray-500
          focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent
          shadow-sm hover:shadow-md transition-all duration-200"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-brand-500 transition-colors duration-200"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
});

SearchBar.displayName = 'SearchBar';
export default SearchBar;
