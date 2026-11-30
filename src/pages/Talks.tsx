import { PageHeader } from '../components/PageHeader';
import { PageSeo } from '../components/PageSeo';
import { DEFAULT_OG_IMAGE, SITE_URL } from '../constants/site';
import {
  BODY_TEXT,
  ENTRY_GRID,
  ENTRY_TITLE,
  GUTTER_TEXT,
  PAGE_CONTAINER,
  QUIET_LINK,
} from '../constants/styles';
import { talkItems } from '../data/portfolio';

export function Talks() {
  return (
    <div className={`${PAGE_CONTAINER} pb-24`}>
      <PageSeo
        title="Talks"
        description="Conference talks on Dagu, workflow orchestration, and interactive computing for research teams."
        canonical={`${SITE_URL}/talks`}
        ogImage={DEFAULT_OG_IMAGE}
      />

      <PageHeader
        title="Talks"
        intro="Conference talks on workflow orchestration and interactive computing for research teams."
      />

      <ul className="space-y-12">
        {talkItems.map((talk) => (
          <li key={talk.link} className={ENTRY_GRID}>
            <p className={GUTTER_TEXT}>{talk.year}</p>
            <div className="min-w-0">
              <h2 className={ENTRY_TITLE}>{talk.title}</h2>
              <p className={`mt-1.5 ${BODY_TEXT}`}>{talk.description}</p>
              <a
                href={talk.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-3 inline-block ${QUIET_LINK}`}
              >
                {talk.linkLabel ?? 'Watch the talk'}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
