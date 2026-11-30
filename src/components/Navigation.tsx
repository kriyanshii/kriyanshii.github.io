import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { PAGE_CONTAINER } from '../constants/styles';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { to: '/', label: 'Home', match: (path: string) => path === '/' },
  { to: '/blog', label: 'Blog', match: (path: string) => path === '/blog' || path.startsWith('/blog/') },
  { to: '/projects', label: 'Projects', match: (path: string) => path === '/projects' },
  { to: '/resume', label: 'Resume', match: (path: string) => path === '/resume' },
  { to: '/talks', label: 'Talks', match: (path: string) => path === '/talks' },
  { to: '/opensource', label: 'OSS', match: (path: string) => path === '/opensource' },
] as const;

export function Navigation() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="py-8">
      <div className={PAGE_CONTAINER}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <Link
            to="/"
            className="font-serif text-xl text-gray-900 transition-colors hover:text-blue-700 dark:text-gray-100 dark:hover:text-blue-300"
          >
            kriyanshi
          </Link>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {navLinks.map(({ to, label, match }) => {
              const active = match(location.pathname);
              return (
                <Link
                  key={to}
                  to={to}
                  aria-current={active ? 'page' : undefined}
                  className={`text-[13px] underline-offset-[6px] transition-colors ${
                    active
                      ? 'text-gray-900 underline decoration-blue-600 decoration-2 dark:text-gray-100 dark:decoration-blue-400'
                      : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <button
              onClick={toggleTheme}
              className="p-1 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
