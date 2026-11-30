import { useEffect, useState } from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageSeo } from '../components/PageSeo';
import { ProjectGrid } from '../components/ProjectGrid';
import { SectionHeading } from '../components/SectionHeading';
import { Timeline } from '../components/Timeline';
import { DEFAULT_DESCRIPTION, SITE_TAGLINE, SITE_URL } from '../constants/site';
import {
  BODY_TEXT,
  ENTRY_GRID,
  ENTRY_TITLE,
  GUTTER_TEXT,
  PAGE_CONTAINER,
  QUIET_LINK,
} from '../constants/styles';
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  MERGED_PRS_URL,
  RESUME_URL,
  X_URL,
  openSourceSummaryItems,
  projectItems,
  talkItems,
  workItems,
} from '../data/portfolio';
import type { BlogPost } from '../types';
import { getAllPosts } from '../utils/blog';

const socialLinks = [
  { href: GITHUB_URL, label: 'GitHub', Icon: Github },
  { href: LINKEDIN_URL, label: 'LinkedIn', Icon: Linkedin },
  { href: X_URL, label: 'X', Icon: Twitter },
];

export function Home() {
  const [latestNewPost, setLatestNewPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadLatestNewPost = async () => {
      try {
        const posts = await getAllPosts();
        if (cancelled) return;
        setLatestNewPost(posts.find((post) => post.isNew) ?? null);
      } catch (error) {
        console.error('Error loading latest blog post:', error);
      }
    };

    loadLatestNewPost();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className={`${PAGE_CONTAINER} pb-24`}>
      <PageSeo
        title={SITE_TAGLINE}
        description={DEFAULT_DESCRIPTION}
        canonical={`${SITE_URL}/`}
      />

      <header className="hero-fade-in pb-20 pt-6 sm:pt-12">
        <p className="mb-6 inline-flex items-center gap-2 text-[13px] text-emerald-800 dark:text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          Open to backend, Go and platform roles
        </p>
        <h1 className="font-serif text-6xl tracking-tight text-gray-900 dark:text-white sm:text-7xl">
          Kriyanshi
        </h1>
        <p className="mt-5 max-w-[30ch] font-serif text-[26px] leading-[1.25] text-gray-700 dark:text-gray-300 sm:text-[32px]">
          I build backend and platform systems: workflow engines, job queues, and pipelines for
          weather-satellite data.
        </p>
        <p className={`mt-6 max-w-[60ch] ${BODY_TEXT}`}>
          Independent since August 2026. Before that, software engineer at Matrix Business, Cloudraft
          and ISRO&apos;s Space Applications Centre. Top contributor to Dagu, with merged work in Ray
          and Temporal.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-gray-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-blue-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-blue-300"
          >
            Resume
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-md border border-gray-300 px-4 py-2 text-[13px] font-medium text-gray-800 transition-colors hover:border-gray-900 dark:border-gray-700 dark:text-gray-200 dark:hover:border-gray-300"
          >
            Email me
          </a>
          <div className="flex items-center gap-4">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-1 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </header>

      {latestNewPost && (
        <Link
          to={`/blog/${latestNewPost.slug}`}
          className="group mb-24 block max-w-[62ch] border-l-2 border-blue-600 py-1 pl-5 dark:border-blue-400"
        >
          <p className="mb-1.5 text-xs text-blue-700 dark:text-blue-300">New on the blog</p>
          <p className="font-serif text-[21px] leading-snug text-gray-900 transition-colors group-hover:text-blue-700 dark:text-gray-100 dark:group-hover:text-blue-300">
            {latestNewPost.title}
          </p>
          <p className={`mt-1.5 line-clamp-2 ${BODY_TEXT}`}>{latestNewPost.description}</p>
        </Link>
      )}

      <section className="mb-24">
        <SectionHeading title="Experience" />
        <Timeline items={workItems} />
      </section>

      <section className="mb-24">
        <SectionHeading
          title="Open source"
          intro={
            <>
              <a
                href={MERGED_PRS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-900 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-100 dark:decoration-gray-600 dark:hover:text-blue-300"
              >
                40 merged pull requests
              </a>{' '}
              as author, plus 4 co-authored with the Dagu maintainer, across workflow and
              distributed-systems projects.
            </>
          }
          action={
            <Link to="/opensource" className={QUIET_LINK}>
              All contributions
            </Link>
          }
        />
        <ul className="space-y-8">
          {openSourceSummaryItems.map((item) => (
            <li key={item.project} className={ENTRY_GRID}>
              <p className={GUTTER_TEXT}>{item.count}</p>
              <div className="min-w-0">
                <h3 className={ENTRY_TITLE}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-blue-700 dark:hover:text-blue-300"
                  >
                    {item.project}
                  </a>
                </h3>
                <p className={`mt-1.5 max-w-[62ch] ${BODY_TEXT}`}>{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-24">
        <SectionHeading
          title="Projects"
          action={
            <Link to="/projects" className={QUIET_LINK}>
              All projects
            </Link>
          }
        />
        <ProjectGrid items={projectItems} />
      </section>

      <section className="mb-24">
        <SectionHeading
          title="Talks"
          action={
            <Link to="/talks" className={QUIET_LINK}>
              All talks
            </Link>
          }
        />
        <ul className="space-y-8">
          {talkItems.map((talk) => (
            <li key={talk.link} className={ENTRY_GRID}>
              <p className={GUTTER_TEXT}>{talk.year}</p>
              <div className="min-w-0">
                <h3 className={ENTRY_TITLE}>
                  <a
                    href={talk.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-blue-700 dark:hover:text-blue-300"
                  >
                    {talk.title}
                  </a>
                </h3>
                <p className={`mt-1.5 ${BODY_TEXT}`}>{talk.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-gray-200 pt-14 dark:border-gray-800">
        <h2 className="font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100">
          Get in touch
        </h2>
        <p className={`mt-2 max-w-[60ch] ${BODY_TEXT}`}>
          I&apos;m looking for backend, Go and platform roles. Email is the fastest way to reach me.
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-6 inline-block break-all font-serif text-2xl text-gray-900 underline decoration-gray-300 decoration-1 underline-offset-[6px] transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-100 dark:decoration-gray-600 dark:hover:text-blue-300 sm:text-[32px]"
        >
          {EMAIL}
        </a>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={QUIET_LINK}>
            Resume
          </a>
          {socialLinks.map(({ href, label }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={QUIET_LINK}>
              {label}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
