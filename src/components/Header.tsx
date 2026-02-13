import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { user, logout } = useAuth();
  const { theme, themeMode, toggleTheme } = useTheme();

  const getThemeIcon = () => {
    if (themeMode === 'auto') {
      return '🌓'; // Auto mode
    }
    return theme === 'light' ? '🌙' : '☀️';
  };

  const getThemeLabel = () => {
    if (themeMode === 'auto') {
      return `Auto (${theme === 'light' ? 'Day' : 'Night'})`;
    }
    return theme === 'light' ? 'Light' : 'Dark';
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle menu"
          >
            ☰
          </button>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
            <span className="hidden sm:inline">Welcome, {user?.name}</span>
            <span className="sm:hidden">{user?.name}</span>
          </h2>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group relative"
            aria-label="Toggle theme"
            title={getThemeLabel()}
          >
            <span className="text-xl">{getThemeIcon()}</span>
            <span className="hidden xl:inline text-xs text-gray-600 dark:text-gray-400">
              {getThemeLabel()}
            </span>
          </button>
          <div className="hidden md:block text-sm text-gray-600 dark:text-gray-400">
            Role: <span className="font-medium capitalize">{user?.role}</span>
          </div>
          <button
            onClick={logout}
            className="px-3 sm:px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm sm:text-base"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
