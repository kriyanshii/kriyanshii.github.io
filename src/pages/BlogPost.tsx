import { ReviewFriend } from '../components/ReviewFriends';
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { ArrowLeft, ArrowUpRight, X, ZoomIn } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { OpenToWorkNote } from '../components/OpenToWorkNote';
import { PageSeo } from '../components/PageSeo';
import { AUTHOR_NAME, postOgImageUrl, postUrl } from '../constants/site';
import { PAGE_CONTAINER } from '../constants/styles';
import { RESUME_URL } from '../data/portfolio';
import { BlogPost as BlogPostType } from '../types';
import { getPostBySlug } from '../utils/blog';

const MIN_HEADINGS_FOR_CONTENTS = 3;

export function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  useEffect(() => {
    const loadPost = async () => {
      if (!slug) {
        navigate('/blog');
        return;
      }

      try {
        const postData = await getPostBySlug(slug);
        if (postData) {
          setPost(postData);
        } else {
          navigate('/blog');
        }
      } catch (error) {
        console.error('Error loading post:', error);
        navigate('/blog');
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [slug, navigate]);

  useEffect(() => {
    if (!lightboxSrc) return;

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxSrc(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxSrc]);

  const openDiagram = (figure: Element) => {
    const src =
      figure.getAttribute('data-diagram-src') ||
      figure.querySelector('img')?.getAttribute('src');
    if (src) setLightboxSrc(src);
  };

  const copyWithSelection = (text: string) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    textarea.remove();
    return copied;
  };

  const copyCode = async (button: HTMLButtonElement) => {
    const code = (button.closest('.code-block')?.querySelector('pre')?.textContent ?? '').replace(/\n$/, '');
    let copied = false;
    try {
      await navigator.clipboard.writeText(code);
      copied = true;
    } catch {
      copied = copyWithSelection(code);
    }
    button.textContent = copied ? 'Copied' : 'Copy failed';
    window.setTimeout(() => {
      button.textContent = 'Copy';
    }, 1600);
  };

  const handleArticleClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    const copyButton = target.closest<HTMLButtonElement>('.code-copy');
    if (copyButton) {
      void copyCode(copyButton);
      return;
    }
    const figure = target.closest('.mermaid-figure');
    if (figure) openDiagram(figure);
  };

  const handleArticleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const target = event.target as HTMLElement;
    const figure = target.closest('.mermaid-figure');
    if (!figure || target !== figure) return;
    event.preventDefault();
    openDiagram(figure);
  };

  if (loading) {
    return (
      <div className={`${PAGE_CONTAINER} pb-16`}>
        <p className="text-[15px] text-gray-500 dark:text-gray-400">Loading...</p>
      </div>
    );
  }

  if (!post) {
    return null;
  }

  const isReview = post.slug === 'year-in-review-2026';

  return (
    <div className={`${PAGE_CONTAINER} pb-16`}>
      <div className="max-w-2xl">
      <PageSeo
        title={post.title}
        description={post.description}
        canonical={postUrl(post.slug)}
        ogType="article"
        ogImage={postOgImageUrl(post.slug, post.ogImage)}
        publishedTime={post.date}
        author={AUTHOR_NAME}
        tag={post.tag}
      />

      <header className="mb-12">
        <div className="mb-6 flex items-center justify-between gap-3">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-1 text-[11px] font-medium text-emerald-800 transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/60"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Open to work
            <ArrowUpRight size={11} className="opacity-70" />
          </a>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 -mr-2.5 text-[13px] font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white dark:hover:bg-[#242424] hover:shadow-sm transition-all group"
          >
            <ArrowLeft
              size={14}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            Blog
          </Link>
        </div>

        <h1 className="mb-5 font-serif text-4xl leading-[1.1] tracking-tight text-gray-900 dark:text-gray-100 sm:text-[46px]">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-gray-500 dark:text-gray-400">
          {isReview && <ReviewFriend />}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
            {post.tag}
          </span>
        </div>

        {post.headings.length >= MIN_HEADINGS_FOR_CONTENTS && (
          <nav aria-label="In this post" className="mt-9 border-l-2 border-gray-200 pl-5 dark:border-gray-800">
            <p className="text-[12px] text-gray-500 dark:text-gray-500">In this post</p>
            <ol className="mt-2 space-y-1.5">
              {post.headings.map((heading) => (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className="font-serif text-[17px] leading-snug text-gray-700 transition-colors hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-300"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </header>

      <article>
        <div
          onClick={handleArticleClick}
          onKeyDown={handleArticleKeyDown}
          className="post-body"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        {isReview && <ReviewFriend panda />}
      </article>

      <OpenToWorkNote className="mt-14" />
      </div>

      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-5 backdrop-blur-sm"
          onClick={() => setLightboxSrc(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Expanded diagram"
        >
          <div
            className="flex max-h-[92vh] max-w-[96vw] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl dark:bg-[#161616]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-gray-100 px-4 py-2.5 text-[12px] font-medium text-gray-500 dark:border-gray-800 dark:text-gray-400 sm:px-5">
              <span className="flex items-center gap-1.5">
                <ZoomIn size={13} />
                Expanded view · Esc to close
              </span>
              <button
                type="button"
                onClick={() => setLightboxSrc(null)}
                className="-mr-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-all duration-150 hover:bg-gray-100 hover:text-gray-700 active:scale-[0.98] dark:text-gray-400 dark:hover:bg-[#2a2a2a] dark:hover:text-gray-200"
                aria-label="Close expanded diagram"
              >
                <X size={15} />
              </button>
            </div>
            <div className="min-h-0 overflow-auto p-4 sm:p-6">
              {/* Sized off the viewport, not the panel, so the panel shrink-wraps the diagram instead of reserving 92vh. */}
              <img
                src={lightboxSrc}
                alt="Expanded diagram"
                draggable={false}
                className="mx-auto block h-auto max-h-[calc(92vh-7rem)] w-auto max-w-full select-none object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
