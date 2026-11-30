import { PageHeader } from '../components/PageHeader';
import { PageSeo } from '../components/PageSeo';
import { ProjectGrid } from '../components/ProjectGrid';
import { DEFAULT_OG_IMAGE, SITE_URL } from '../constants/site';
import { PAGE_CONTAINER, QUIET_LINK } from '../constants/styles';
import { GITHUB_URL, projectsPageItems } from '../data/portfolio';

export function Projects() {
  return (
    <div className={`${PAGE_CONTAINER} pb-24`}>
      <PageSeo
        title="Projects"
        description="Side projects, open-source work, and systems built from scratch — distributed systems, tools, and interactive computing."
        canonical={`${SITE_URL}/projects`}
        ogImage={DEFAULT_OG_IMAGE}
      />

      <PageHeader
        title="Projects"
        intro="Things I've built."
      />

      <ProjectGrid items={projectsPageItems} />

      <p className="mt-14">
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={QUIET_LINK}>
          More on GitHub
        </a>
      </p>
    </div>
  );
}
