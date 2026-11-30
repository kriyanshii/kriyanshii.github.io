import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { OpenToWorkNote } from '../components/OpenToWorkNote';
import { PageHeader } from '../components/PageHeader';
import { PageSeo } from '../components/PageSeo';
import { DEFAULT_OG_IMAGE, SITE_URL } from '../constants/site';
import { BODY_TEXT, ENTRY_GRID, GUTTER_TEXT, PAGE_CONTAINER } from '../constants/styles';
import { BlogPost } from '../types';
import { getAllPosts } from '../utils/blog';

export function Blog() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [visitedPosts, setVisitedPosts] = useState<Set<string>>(new Set());

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  useEffect(() => {
    // Load visited posts from localStorage
    const savedVisitedPosts = localStorage.getItem('visitedPosts');
    if (savedVisitedPosts) {
      setVisitedPosts(new Set(JSON.parse(savedVisitedPosts)));
    }
  }, []);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const posts = await getAllPosts();
        setBlogPosts(posts);
      } catch (error) {
        console.error('Error loading posts:', error);
      }
    };
    
    loadPosts();
  }, []);

  const handlePostClick = (slug: string) => {
    const updatedVisitedPosts = new Set(visitedPosts).add(slug);
    setVisitedPosts(updatedVisitedPosts);
    localStorage.setItem('visitedPosts', JSON.stringify(Array.from(updatedVisitedPosts)));
  };

  const getTagStyles = (tag: 'Tech' | 'Life' | 'Other'): string => {
    switch (tag) {
      case 'Tech':
        return 'text-blue-700 dark:text-blue-300';
      case 'Life':
        return 'text-emerald-700 dark:text-emerald-300';
      case 'Other':
        return 'text-purple-700 dark:text-purple-300';
    }
  };

  return (
    <div className={`${PAGE_CONTAINER} pb-24`}>
      <PageSeo
        title="Blog"
        description="Thoughts and insights on software development, backend engineering, distributed systems, and interactive computing."
        canonical={`${SITE_URL}/blog`}
        ogImage={DEFAULT_OG_IMAGE}
      />

      <PageHeader
        title="Blog"
        intro="Thoughts and insights on software development and backend engineering."
      />

      <ul className="space-y-12">
        {blogPosts.map((post) => {
          const visited = visitedPosts.has(post.slug);
          return (
            <li key={post.slug}>
              <Link
                to={`/blog/${post.slug}`}
                onClick={() => handlePostClick(post.slug)}
                className={`group ${ENTRY_GRID}`}
              >
                <div className={GUTTER_TEXT}>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <p className={getTagStyles(post.tag)}>{post.tag}</p>
                </div>
                <div className="min-w-0">
                  <h2
                    className={`font-serif text-[21px] leading-snug transition-colors group-hover:text-blue-700 dark:group-hover:text-blue-300 ${
                      visited ? 'text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-gray-100'
                    }`}
                  >
                    {post.title}
                    {post.isNew && (
                      <span className="ml-3 align-middle font-sans text-xs text-blue-700 dark:text-blue-300">
                        New
                      </span>
                    )}
                  </h2>
                  <p className={`mt-1.5 max-w-[62ch] ${BODY_TEXT}`}>{post.description}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <OpenToWorkNote className="mt-20" />
    </div>
  );
}