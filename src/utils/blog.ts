import frontMatter from 'front-matter';
import MarkdownIt from 'markdown-it';
import type Token from 'markdown-it/lib/token.mjs';
import type { BlogPost, BlogFrontmatter, PostHeading } from '../types';
import mermaidManifest from '../generated/mermaid-manifest.json';

const LEDE_MAX_CHARS = 320;
const PLAIN_CODE_LANGS = new Set(['', 'text', 'txt', 'plain', 'plaintext']);

function normalizeDate(value: string | Date): string {
  if (typeof value === 'string') return value.split('T')[0];
  if (value instanceof Date) return value.toISOString().split('T')[0];
  return String(value).split('T')[0];
}

function mermaidFigureHtml(imageUrl: string, alt = 'Diagram') {
  const safeAlt = alt.replace(/"/g, '&quot;');
  const safeSrc = imageUrl.replace(/"/g, '&quot;');
  // The hint sits outside .mermaid-scroll so it stays pinned while the diagram scrolls sideways.
  return `<figure class="mermaid-figure" data-diagram-src="${safeSrc}" role="button" tabindex="0" aria-label="Expand diagram">
  <div class="mermaid-scroll">
    <img src="${safeSrc}" alt="${safeAlt}" class="mermaid-diagram" loading="lazy" draggable="false" />
  </div>
  <span class="mermaid-expand-hint">Click to expand</span>
</figure>`;
}

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .replace(/<[^>]+>/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-') || 'section'
  );
}

function inlineText(token: Token | undefined) {
  return (token?.children ?? [])
    .filter((child) => child.type === 'text' || child.type === 'code_inline')
    .map((child) => child.content)
    .join('');
}

/** A paragraph that is entirely one emphasis span: a figure caption or an editor's note. */
function isEmphasisOnly(inline: Token | undefined) {
  const children = inline?.children ?? [];
  if (children.length < 3) return false;
  const opens = children.filter((child) => child.type === 'em_open').length;
  return opens === 1 && children[0].type === 'em_open' && children[children.length - 1].type === 'em_close';
}

function createMarkdownRenderer(mermaidImages: string[] = [], headings: PostHeading[] = []) {
  let mermaidIndex = 0;

  const md = new MarkdownIt({
    html: true,
    breaks: true,
    linkify: true,
    typographer: true,
  });

  md.core.ruler.push('post_structure', (state) => {
    const tokens = state.tokens;
    const usedIds = new Map<string, number>();
    let firstBlock = true;

    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];

      if (token.type === 'heading_open' && (token.tag === 'h2' || token.tag === 'h3')) {
        const text = inlineText(tokens[i + 1]);
        const base = slugify(text);
        const seen = usedIds.get(base) ?? 0;
        usedIds.set(base, seen + 1);
        const id = seen ? `${base}-${seen + 1}` : base;
        token.attrSet('id', id);
        if (token.tag === 'h2') headings.push({ id, text });
      }

      if (token.type === 'paragraph_open' && token.level === 0) {
        const inline = tokens[i + 1];
        if (isEmphasisOnly(inline)) {
          const isCaption = /^figure:/i.test(inlineText(inline).trim());
          token.attrJoin('class', isCaption ? 'post-caption' : 'post-aside');
        } else if (
          firstBlock &&
          inlineText(inline).length <= LEDE_MAX_CHARS &&
          tokens[i + 3]?.type === 'paragraph_open'
        ) {
          token.attrJoin('class', 'post-lede');
        }
      }

      if (token.level === 0 && token.nesting !== -1 && token.type !== 'inline') {
        const isLeadingTitle = firstBlock && token.type === 'heading_open' && token.tag === 'h1';
        if (!isLeadingTitle) firstBlock = false;
      }
    }
  });

  md.renderer.rules.table_open = () => '<div class="table-scroll"><table>\n';
  md.renderer.rules.table_close = () => '</table></div>\n';

  md.renderer.rules.fence = (tokens, idx) => {
    const token = tokens[idx];
    const lang = (token.info || '').trim().split(/\s+/)[0].toLowerCase();

    if (lang === 'mermaid') {
      const imageUrl = mermaidImages[mermaidIndex++];
      if (imageUrl) return mermaidFigureHtml(imageUrl);
      return `<div class="mermaid">\n${md.utils.escapeHtml(token.content)}\n</div>`;
    }

    const label = PLAIN_CODE_LANGS.has(lang) ? '' : md.utils.escapeHtml(lang);
    const langClass = lang ? ` class="language-${md.utils.escapeHtml(lang)}"` : '';
    return `<div class="code-block">
  <div class="code-block-bar"><span class="code-block-lang">${label}</span><button type="button" class="code-copy" aria-label="Copy code">Copy</button></div>
  <pre><code${langClass}>${md.utils.escapeHtml(token.content)}</code></pre>
</div>\n`;
  };

  return md;
}

function renderPostBody(body: string, slug: string) {
  const mermaidImages = mermaidManifest[slug as keyof typeof mermaidManifest] ?? [];
  const headings: PostHeading[] = [];
  const md = createMarkdownRenderer(mermaidImages, headings);
  // The page header already shows the front-matter title.
  const html = md.render(body).replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i, '');
  return { html, headings };
}

function toPost(slug: string, content: string): BlogPost {
  const { attributes, body } = frontMatter<BlogFrontmatter>(content);
  const { html, headings } = renderPostBody(body, slug);

  return {
    slug,
    title: attributes.title,
    date: normalizeDate(attributes.date),
    content: html,
    headings,
    description: attributes.description || body.slice(0, 150) + '...',
    tag: attributes.tag,
    ogImage: attributes.ogImage,
    isNew: new Date(attributes.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // New if less than 7 days old
  };
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const files = import.meta.glob('../content/blog/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  });

  const posts = Object.entries(files)
    .map(([filepath, content]) => {
      if (typeof content !== 'string') {
        console.error('Unexpected content type for', filepath);
        return null;
      }

      const fileName = filepath.split('/').pop() || '';
      const slug = fileName.replace(/\.md$/, '');

      try {
        return toPost(slug, content);
      } catch (error) {
        console.error('Error processing', filepath, error);
        return null;
      }
    })
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const files = import.meta.glob('../content/blog/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  });

  const filePath = Object.keys(files).find((path) => path.endsWith(`/${slug}.md`));
  if (!filePath) return null;

  const content = files[filePath];
  if (typeof content !== 'string') return null;

  try {
    return toPost(slug, content);
  } catch (error) {
    console.error('Error processing', filePath, error);
    return null;
  }
}
