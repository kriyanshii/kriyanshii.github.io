import { ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageSeo } from '../components/PageSeo';
import { DEFAULT_OG_IMAGE, SITE_URL } from '../constants/site';
import { PAGE_CONTAINER } from '../constants/styles';
import { RESUME_URL } from '../data/portfolio';

export function Resume() {
  return (
    <div className={`${PAGE_CONTAINER} pb-24`}>
      <PageSeo
        title="Resume"
        description="Resume of Kriyanshi — distributed systems, satellite data pipelines, JupyterHub platforms, and open-source contributions."
        canonical={`${SITE_URL}/resume`}
        ogImage={DEFAULT_OG_IMAGE}
      />

      <PageHeader
        title="Resume"
        intro="Backend and infra engineer working on satellite data systems, interactive computing platforms, and open-source workflow tooling."
      />

      <a
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-blue-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-blue-300"
      >
        View resume (PDF)
        <ExternalLink size={14} aria-hidden="true" />
      </a>
    </div>
  );
}
