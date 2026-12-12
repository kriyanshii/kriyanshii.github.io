import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { PageSeo } from '../components/PageSeo';
import { DEFAULT_OG_IMAGE, SITE_URL } from '../constants/site';
import { BODY_TEXT, ENTRY_GRID, PAGE_CONTAINER, QUIET_LINK } from '../constants/styles';
import { opensourceHighlights, type OpensourcePr } from '../data/portfolio';

function prSeparator(count: number, index: number, join: 'and' | 'comma' = 'comma') {
  if (index === 0) return null;
  if (join === 'and' && count === 2) return ' and ';
  return ', ';
}

function PullRequestLinks({ prs, join }: { prs: OpensourcePr[]; join?: 'and' | 'comma' }) {
  const nodes: ReactNode[] = [];

  prs.forEach((pr, index) => {
    const separator = prSeparator(prs.length, index, join);
    if (separator) nodes.push(separator);
    nodes.push(
      <a
        key={pr.href}
        href={pr.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-700 underline decoration-blue-200 underline-offset-4 transition-colors hover:decoration-blue-600 dark:text-blue-300 dark:decoration-blue-900 dark:hover:decoration-blue-400"
      >
        {pr.label}
      </a>,
    );
  });

  return <>{nodes}</>;
}

export function Opensource() {
  return (
    <div className={`${PAGE_CONTAINER} pb-24`}>
      <PageSeo
        title="Open Source"
        description="Merged pull requests across Hatchet, Dragonfly, Temporal, Grafana k6, Dagu, Argo Workflows, and Ray."
        canonical={`${SITE_URL}/opensource`}
        ogImage={DEFAULT_OG_IMAGE}
      />

      <PageHeader title="Open source" intro="Merged pull requests, newest first." />

      <div className="space-y-20">
        {opensourceHighlights.map((item) => (
          <section key={item.project}>
            <h2 className="font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100">
              {item.project}
            </h2>
            <p className="mt-1 text-[13px] text-gray-500 dark:text-gray-500">{item.summary}</p>

            {item.bullets && item.bullets.length > 0 && (
              <ul className="mt-6 space-y-4">
                {item.bullets.map((bullet) => (
                  <li key={bullet.prs.map((pr) => pr.href).join(' ')} className={ENTRY_GRID}>
                    <p className="text-[13px] leading-relaxed">
                      <PullRequestLinks prs={bullet.prs} join={bullet.join} />
                      {bullet.status === 'open' && (
                        <span className="ml-2 text-xs text-amber-700 dark:text-amber-300">Open</span>
                      )}
                    </p>
                    <p className={BODY_TEXT}>{bullet.text}</p>
                  </li>
                ))}
              </ul>
            )}

            {item.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {item.links.map((link) =>
                  link.href.startsWith('/') ? (
                    <Link key={link.href} to={link.href} className={QUIET_LINK}>
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={QUIET_LINK}
                    >
                      {link.label}
                    </a>
                  ),
                )}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
