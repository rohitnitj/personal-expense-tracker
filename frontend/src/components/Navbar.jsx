import { HiOutlineBars3, HiOutlineSun, HiOutlineMoon } from 'react-icons/hi2';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onMenuClick }) => {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <header
      className="sticky top-0 z-30 glass"
      style={{ borderBottom: '1px solid var(--tw-border-opacity, 1)' }}
    >
      <div
        className="flex items-center justify-between px-4 py-3 sm:px-6"
        style={{
          borderBottom: isDark ? '1px solid #334155' : '1px solid #E2E8F0',
        }}
      >
        {/* Left: Menu button + Page title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            id="mobile-menu-btn"
          >
            <HiOutlineBars3 className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Welcome back,
            </p>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white -mt-0.5">
              {user?.name || 'User'} 👋
            </h2>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-200"
            id="theme-toggle-btn"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <HiOutlineSun className="w-5 h-5 text-amber-400" />
            ) : (
              <HiOutlineMoon className="w-5 h-5 text-slate-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
