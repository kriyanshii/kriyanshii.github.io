import { useState } from 'react';
import { ArrowUpRight, Satellite, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { PAGE_CONTAINER } from '../constants/styles';
import { RESUME_URL } from '../data/portfolio';

// Session-scoped so a dismissal hides the banner for this visit only.
const DISMISS_KEY = 'home-announcement-isro-tweet-dismissed-session';
const TWEET_URL = 'https://x.com/kriyanshii/status/2116203185597804869';

function isDismissed() {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

const linkClass =
  'inline-flex items-center gap-0.5 whitespace-nowrap text-blue-700 underline decoration-blue-300 underline-offset-[3px] transition-colors hover:text-blue-900 hover:decoration-blue-600 dark:text-blue-300 dark:decoration-blue-500/50 dark:hover:text-blue-200 dark:hover:decoration-blue-300';

export function AnnouncementBanner() {
  const { pathname } = useLocation();
  const [dismissed, setDismissed] = useState(isDismissed);

  if (pathname !== '/' || dismissed) return null;

  const dismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* private mode */
    }
    setDismissed(true);
  };

  return (
    <div className="border-b border-blue-100 bg-blue-50/80 dark:border-blue-900/40 dark:bg-blue-950/30">
      <div className={`${PAGE_CONTAINER} flex items-start gap-3 py-2.5 text-[13px] leading-relaxed sm:items-center`}>
        <Satellite
          size={15}
          strokeWidth={1.75}
          aria-hidden="true"
          className="mt-[3px] shrink-0 text-blue-600 dark:text-blue-400 sm:mt-0"
        />
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-4 gap-y-1">
          <p className="text-gray-700 dark:text-gray-300">
            <span className="font-bold text-gray-900 dark:text-gray-100">2.4k people</span> visited in a day after{' '}
            <a href={TWEET_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              my ISRO satellite tweet
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </p>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Resume
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="-mr-1.5 shrink-0 rounded p-1 text-gray-500 transition-colors hover:bg-blue-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-blue-900/40 dark:hover:text-gray-100"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
