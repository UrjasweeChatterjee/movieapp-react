import { Link, NavLink } from 'react-router-dom';
import { Film, Heart, GitCompare, Sun, Moon, Menu, X, Clapperboard } from 'lucide-react';
import { useState } from 'react';
import { useThemeContext } from '../context/ThemeContext';
import { useCompareContext } from '../context/CompareContext';

const Navbar = () => {
  const { theme, toggleTheme } = useThemeContext();
  const { compareList } = useCompareContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home', icon: Film },
    { to: '/favorites', label: 'Favorites', icon: Heart },
    { to: '/compare',   label: 'Compare',   icon: GitCompare, badge: compareList.length },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-sm transition-all duration-200 relative ${
      isActive
        ? 'text-brand-500 bg-brand-50 dark:bg-brand-500/10'
        : 'text-gray-600 dark:text-gray-400 hover:text-brand-500 hover:bg-gray-100 dark:hover:bg-dark-600'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/60 dark:border-dark-600/60 bg-white/80 dark:bg-dark-800/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-shadow duration-300">
              <Clapperboard size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-gradient hidden sm:block">CineVault</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon, badge }) => (
              <NavLink key={to} to={to} className={linkClass}>
                <Icon size={16} />
                {label}
                {badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl text-gray-600 dark:text-gray-400 hover:text-brand-500 hover:bg-gray-100 dark:hover:bg-dark-600 transition-all duration-200"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden p-2 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-600 transition-all"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-dark-600 bg-white dark:bg-dark-800 px-4 py-3 space-y-1">
          {navLinks.map(({ to, label, icon: Icon, badge }) => (
            <NavLink
              key={to}
              to={to}
              className={linkClass}
              onClick={() => setMobileOpen(false)}
            >
              <Icon size={16} />
              {label}
              {badge > 0 && (
                <span className="ml-auto bg-brand-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {badge}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
