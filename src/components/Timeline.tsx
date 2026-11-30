import { useId, useState, type ReactNode } from 'react';
import { BODY_TEXT, ENTRY_GRID, ENTRY_TITLE, GUTTER_TEXT } from '../constants/styles';
import { ProjectItem } from '../types';

const VISIBLE_BULLETS = 3;

function ItemLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

function BulletText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const [, label, href] = match;
    nodes.push(
      <ItemLink
        key={`${href}-${match.index}`}
        href={href}
        className="text-gray-800 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-200 dark:decoration-gray-600 dark:hover:text-blue-300"
      >
        {label}
      </ItemLink>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex === 0) return text;
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return <>{nodes}</>;
}

function TimelineEntry({ item }: { item: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const bullets = item.bulletPoints ?? [];
  const hiddenCount = bullets.length - VISIBLE_BULLETS >= 2 ? bullets.length - VISIBLE_BULLETS : 0;
  const shownBullets = expanded || hiddenCount === 0 ? bullets : bullets.slice(0, VISIBLE_BULLETS);

  return (
    <li className={ENTRY_GRID}>
      <div className={GUTTER_TEXT}>
        <p>{item.date}</p>
        {item.isNew && (
          <p className="mt-1 inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" aria-hidden="true" />
            Current
          </p>
        )}
      </div>

      <div className="min-w-0">
        <h3 className={ENTRY_TITLE}>
          {item.link ? (
            <ItemLink
              href={item.link}
              className="transition-colors hover:text-blue-700 dark:hover:text-blue-300"
            >
              {item.title}
            </ItemLink>
          ) : (
            item.title
          )}
        </h3>
        {item.role && <p className="mt-0.5 text-[13px] text-gray-500 dark:text-gray-500">{item.role}</p>}

        {item.description && <p className={`mt-3 max-w-[62ch] ${BODY_TEXT}`}>{item.description}</p>}

        {shownBullets.length > 0 && (
          <ul id={detailsId} className="mt-3 max-w-[62ch] space-y-2">
            {shownBullets.map((bullet) => (
              <li key={bullet} className={`flex gap-3 ${BODY_TEXT}`}>
                <span
                  className="mt-[0.7em] h-px w-2.5 shrink-0 bg-gray-400 dark:bg-gray-600"
                  aria-hidden="true"
                />
                <span>
                  <BulletText text={bullet} />
                </span>
              </li>
            ))}
          </ul>
        )}

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls={detailsId}
            className="mt-3 pl-[1.375rem] text-[13px] text-gray-500 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-400 dark:decoration-gray-600 dark:hover:text-blue-300"
          >
            {expanded ? 'Show less' : `Show ${hiddenCount} more`}
          </button>
        )}
      </div>
    </li>
  );
}

export function Timeline({ items }: { items: ProjectItem[] }) {
  return (
    <ol className="space-y-14">
      {items.map((item) => (
        <TimelineEntry key={`${item.title}-${item.date}`} item={item} />
      ))}
    </ol>
  );
}
