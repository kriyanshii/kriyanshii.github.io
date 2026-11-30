import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types';

function displayUrl(href: string) {
  const url = new URL(href);
  const path = url.pathname.replace(/\/$/, '');
  return `${url.hostname.replace(/^www\./, '')}${path}`;
}

export function ProjectGrid({ items }: { items: ProjectItem[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title}>
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block border-t border-gray-200 pt-5 transition-colors hover:border-blue-600 dark:border-gray-800 dark:hover:border-blue-400"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-serif text-[21px] leading-snug text-gray-900 transition-colors group-hover:text-blue-700 dark:text-gray-100 dark:group-hover:text-blue-300">
                {item.title}
              </h3>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="mt-1.5 shrink-0 text-gray-400 transition-colors group-hover:text-blue-700 dark:text-gray-600 dark:group-hover:text-blue-300"
              />
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-gray-600 dark:text-gray-400">
              {item.description}
            </p>
            {item.link && (
              <p className="mt-3 truncate text-xs text-gray-500 dark:text-gray-500">{displayUrl(item.link)}</p>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
