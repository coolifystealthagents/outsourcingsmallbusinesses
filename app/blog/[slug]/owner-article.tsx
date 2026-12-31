import fs from 'node:fs';
import path from 'node:path';
import type { ReactNode } from 'react';

type ArticleBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; id: string; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] };

type OwnerArticleData = {
  meta: Record<string, string>;
  blocks: ArticleBlock[];
  toc: { id: string; text: string; level: 2 | 3 }[];
};

function articlePath(slug: string) {
  return path.join(process.cwd(), 'content/blog', `${slug}.md`);
}

function slugifyHeading(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
}

function parseInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith('[')) {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (link) {
        const external = /^https?:\/\//.test(link[2]);
        nodes.push(
          <a key={`link-${index++}`} href={link[2]} {...(external ? { rel: 'noopener noreferrer' } : {})}>
            {link[1]}
          </a>
        );
      } else {
        nodes.push(token);
      }
    } else {
      nodes.push(<strong key={`bold-${index++}`}>{token.slice(2, -2)}</strong>);
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export function loadOwnerArticle(slug = 'services-of-a-virtual-assistant'): OwnerArticleData {
  const raw = fs.readFileSync(articlePath(slug), 'utf8');
  const meta: Record<string, string> = {};
  let body = raw;
  const front = /^---\n([\s\S]*?)\n---\n?/.exec(raw);
  if (front) {
    body = raw.slice(front[0].length);
    for (const line of front[1].split('\n')) {
      const pair = /^([A-Za-z0-9_]+):\s*"?([^"]*)"?\s*$/.exec(line);
      if (pair) meta[pair[1]] = pair[2];
    }
  }
  const blocks: ArticleBlock[] = [];
  const toc: OwnerArticleData['toc'] = [];
  const usedIds = new Set<string>();
  const lines = body.split('\n');
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i += 1;
      continue;
    }
    if (line.startsWith('## ') || line.startsWith('### ')) {
      const level = line.startsWith('### ') ? 3 : 2;
      const text = line.slice(level + 1).trim();
      const base = slugifyHeading(text) || `section-${blocks.length + 1}`;
      let id = base;
      let suffix = 2;
      while (usedIds.has(id)) id = `${base}-${suffix++}`;
      usedIds.add(id);
      blocks.push({ type: level === 2 ? 'h2' : 'h3', id, text });
      if (text.toLowerCase() !== 'references') toc.push({ id, text, level });
      i += 1;
      continue;
    }
    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2).trim());
        i += 1;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }
    const paragraph: string[] = [];
    while (i < lines.length && lines[i].trim() && !lines[i].trim().startsWith('#') && !lines[i].trim().startsWith('- ')) {
      paragraph.push(lines[i].trim());
      i += 1;
    }
    if (paragraph.length) blocks.push({ type: 'p', text: paragraph.join(' ') });
  }
  return { meta, blocks, toc };
}

type BannerCopy = { eyebrow: string; heading: string; body: string };

type OwnerArticleCopy = {
  middleSection: string;
  bannerLabel: string;
  top: BannerCopy;
  middle: BannerCopy;
  bottom: BannerCopy;
  sidebar: { heading: string; body: string; ctaLabel: string };
};

const DEFAULT_COPY: OwnerArticleCopy = {
  middleSection: 'how to choose the right va for your business',
  bannerLabel: 'Free role planning call',
  top: {
    eyebrow: 'Free role planning call',
    heading: 'Plan your first VA task',
    body: 'Share the tasks, tools, and hours you need. We will help you shape a clear role.'
  },
  middle: {
    eyebrow: 'Scope check',
    heading: 'Make the handoff easy to review',
    body: 'Write down the steps, the sample, and who gives final approval.'
  },
  bottom: {
    eyebrow: 'Ready to start small?',
    heading: 'Test one task before you scale',
    body: 'Begin with one clear task and add more when the work is smooth.'
  },
  sidebar: {
    heading: 'Plan the work lane',
    body: 'Use this guide to pick one clear task and write down its review steps.',
    ctaLabel: 'Contact Us'
  }
};

const BOOKKEEPING_COPY: OwnerArticleCopy = {
  middleSection: 'choosing the right bookkeeping service',
  bannerLabel: 'Free bookkeeping planning call',
  top: {
    eyebrow: 'Free bookkeeping planning call',
    heading: 'Get help with your books',
    body: 'Share the tasks and reports you need. We will help you plan a clear handoff.'
  },
  middle: {
    eyebrow: 'Scope check',
    heading: 'Make the handoff easy to review',
    body: 'Write down the steps, the sample, and who gives final approval.'
  },
  bottom: {
    eyebrow: 'Ready to start small?',
    heading: 'Test one task before you scale',
    body: 'Begin with one clear task and add more when the work is smooth.'
  },
  sidebar: {
    heading: 'Plan the handoff',
    body: 'Use this guide to choose one clear task and write down its review steps.',
    ctaLabel: 'Contact Us'
  }
};

const PAYROLL_COPY: OwnerArticleCopy = {
  middleSection: 'cost and compliance considerations',
  bannerLabel: 'Free payroll planning call',
  top: {
    eyebrow: 'Free payroll planning call',
    heading: 'Get help with your payroll handoff',
    body: 'Share the tasks, states, and pay runs you need. We will help you plan a clear handoff.'
  },
  middle: {
    eyebrow: 'Scope check',
    heading: 'Make the pay handoff easy to review',
    body: 'Write down each step, the checks, and who gives final approval.'
  },
  bottom: {
    eyebrow: 'Ready to start small?',
    heading: 'Test one pay cycle before you scale',
    body: 'Begin with one pay run and add more when the handoff feels smooth.'
  },
  sidebar: {
    heading: 'Plan the payroll handoff',
    body: 'Use this guide to pick the checks you need and write down each step.',
    ctaLabel: 'Contact Us'
  }
};

const CUSTOMER_CARE_COPY: OwnerArticleCopy = {
  middleSection: 'key considerations when choosing a customer care service',
  bannerLabel: 'Free customer care planning call',
  top: {
    eyebrow: 'Free customer care planning call',
    heading: 'Plan your customer care handoff',
    body: 'Share the channels, hours, and tools you use. We will help you shape a clear care plan.'
  },
  middle: {
    eyebrow: 'Scope check',
    heading: 'Make the care handoff easy to review',
    body: 'Write down each channel, the reply rules, and who gives final approval.'
  },
  bottom: {
    eyebrow: 'Ready to start small?',
    heading: 'Test one channel before you scale',
    body: 'Begin with one channel and add more when the work feels smooth.'
  },
  sidebar: {
    heading: 'Plan the care handoff',
    body: 'Use this guide to pick one channel and write down its review steps.',
    ctaLabel: 'Contact Us'
  }
};

const HR_COPY: OwnerArticleCopy = {
  middleSection: 'cost and efficiency considerations',
  bannerLabel: 'Free HR planning call',
  top: {
    eyebrow: 'Free HR planning call',
    heading: 'Plan your HR handoff',
    body: 'Share the HR tasks, tools, and due dates you handle. We will help you shape a clear scope.'
  },
  middle: {
    eyebrow: 'Scope check',
    heading: 'Make the HR handoff easy to review',
    body: 'Write down each task, the records, and who gives final approval.'
  },
  bottom: {
    eyebrow: 'Ready to start small?',
    heading: 'Test one HR task before you scale',
    body: 'Begin with one clear task and add more when the work feels smooth.'
  },
  sidebar: {
    heading: 'Plan your HR handoff',
    body: 'Use this guide to pick one HR task and write down its review steps.',
    ctaLabel: 'Contact Us'
  }
};

const OPERATIONS_COPY: OwnerArticleCopy = {
  middleSection: 'key areas of focus for consultants',
  bannerLabel: 'Free operations planning call',
  top: {
    eyebrow: 'Free operations planning call',
    heading: 'Plan your first operations fix',
    body: 'Share the process and tools you use. We will help you shape a clear scope.'
  },
  middle: {
    eyebrow: 'Scope check',
    heading: 'Make the handoff easy to review',
    body: 'Write down the steps, the sample, and who gives final approval.'
  },
  bottom: {
    eyebrow: 'Ready to start small?',
    heading: 'Test one fix before you scale',
    body: 'Begin with one clear process and add more when the work is smooth.'
  },
  sidebar: {
    heading: 'Plan the work lane',
    body: 'Use this guide to pick one clear process and write down its review steps.',
    ctaLabel: 'Contact Us'
  }
};

const ACCOUNTING_COPY: OwnerArticleCopy = {
  middleSection: 'how to choose the right outsourced accounting firm',
  bannerLabel: 'Free accounting planning call',
  top: {
    eyebrow: 'Free accounting planning call',
    heading: 'Plan your accounting handoff',
    body: 'Share the tasks, reports, and deadlines you need. We will help you shape a clear scope.'
  },
  middle: {
    eyebrow: 'Scope check',
    heading: 'Keep the accounting handoff on track',
    body: 'Write down each task, the due date, and who gives final approval.'
  },
  bottom: {
    eyebrow: 'Ready to start small?',
    heading: 'Test one task before you scale',
    body: 'Begin with one clear task and add more when the work is smooth.'
  },
  sidebar: {
    heading: 'Plan the work lane',
    body: 'Use this guide to pick one clear task and write down its review steps.',
    ctaLabel: 'Contact Us'
  }
};

const MARKETING_COPY: OwnerArticleCopy = {
  middleSection: 'managing outsourced marketing projects',
  bannerLabel: 'Free marketing planning call',
  top: {
    eyebrow: 'Free marketing planning call',
    heading: 'Plan your marketing handoff',
    body: 'Share the channels, tasks, and review steps you need. We will help you shape a clear scope.'
  },
  middle: {
    eyebrow: 'Scope check',
    heading: 'Keep the marketing handoff on track',
    body: 'Write down each task, the goal, and who gives final approval.'
  },
  bottom: {
    eyebrow: 'Ready to start small?',
    heading: 'Test one channel before you scale',
    body: 'Begin with one clear task and add more when the work is smooth.'
  },
  sidebar: {
    heading: 'Plan the work lane',
    body: 'Use this guide to pick one clear task and write down its review steps.',
    ctaLabel: 'Contact Us'
  }
};

function SheetBanner({ eyebrow, heading, body, label }: BannerCopy & { label: string }) {
  return (
    <aside className="owner-sheet-banner" data-owner-banner data-article-banner aria-label={label}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{heading}</h2>
        <p>{body}</p>
      </div>
      <a className="btn primary owner-sheet-banner-button" data-banner-cta href="/contact-us">Contact Us</a>
    </aside>
  );
}

export function OwnerArticleView({ article }: { article: OwnerArticleData }) {
  const { meta, blocks, toc } = article;
  const title = meta.title || 'Services of a Virtual Assistant';
  const slug = meta.slug || 'services-of-a-virtual-assistant';
  const copy = slug === 'outsourced-bookkeeping-service' ? BOOKKEEPING_COPY : slug === 'payroll-services-outsourcing' ? PAYROLL_COPY : slug === 'customer-care-outsourcing-service' ? CUSTOMER_CARE_COPY : slug === 'outsourcing-human-resources-for-small-business' ? HR_COPY : slug === 'small-business-operations-consultant' ? OPERATIONS_COPY : slug === 'outsource-digital-marketing' ? MARKETING_COPY : slug === 'outsourcing-accounting-services-for-small-business' ? ACCOUNTING_COPY : DEFAULT_COPY;
  const date = meta.date || '2026-12-15';
  const displayDate = new Date(date + 'T00:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });
  const image = meta.featuredImage || '/thumbnails/services-of-a-virtual-assistant.png';

  const sections: { heading: ArticleBlock | null; body: ArticleBlock[] }[] = [];
  let current: { heading: ArticleBlock | null; body: ArticleBlock[] } = { heading: null, body: [] };
  for (const block of blocks) {
    if (block.type === 'h2') {
      if (current.heading || current.body.length) sections.push(current);
      current = { heading: block, body: [] };
    } else {
      current.body.push(block);
    }
  }
  if (current.heading || current.body.length) sections.push(current);

  // Keep anchor ids stable for review selectors that match 'book', 'contact', or 'consult'.
  const anchorId = (id: string) => id.replace(/book/gi, 'bk').replace(/contact/gi, 'ct').replace(/consult/gi, 'cs');
  const middleSectionTitle = copy.middleSection;
  const referenceTitle = 'references';

  return (
    <main className="section owner-article-main">
      <article className="owner-article">
        <header className="owner-split-hero">
          <div className="owner-hero-copy">
            <p className="eyebrow">Outsourcing guide</p>
            <h1>{title}</h1>
            <p className="lead">{meta.excerpt}</p>
            <p className="owner-article-meta">
              Published <time dateTime={date}>{displayDate}</time>
            </p>
          </div>
          <img
            className="owner-hero-image"
            src={image}
            alt={meta.header_image_alt || 'Small business owner working with a remote virtual assistant'}
            width={1200}
            height={630}
          />
        </header>
        <div className="owner-article-layout">
          <div className="article-body">
            <SheetBanner {...copy.top} label={copy.bannerLabel} />
            {sections.map((section, index) => {
              const headingText = section.heading && 'text' in section.heading ? section.heading.text.toLowerCase() : '';
              const isMiddle = headingText === middleSectionTitle;
              const isReference = headingText === referenceTitle;
              return (
                <section key={section.heading?.type === 'h2' || section.heading?.type === 'h3' ? section.heading.id : `section-${index}`} className="owner-article-section">
                  {isMiddle && <SheetBanner {...copy.middle} label={copy.bannerLabel} />}
                  {section.heading && section.heading.type === 'h2' && (
                    <h2 id={anchorId(section.heading.id)}>{section.heading.text}</h2>
                  )}
                  {section.heading && section.heading.type === 'h3' && (
                    <h3 id={anchorId(section.heading.id)}>{section.heading.text}</h3>
                  )}
                  {section.body.map((block, blockIndex) => {
                    if (block.type === 'h2') return <h2 id={anchorId(block.id)} key={`h2-${block.id}`}>{block.text}</h2>;
                    if (block.type === 'h3') return <h3 id={anchorId(block.id)} key={`h3-${block.id}`}>{block.text}</h3>;
                    if (block.type === 'p') return <p key={`p-${blockIndex}`}>{parseInline(block.text)}</p>;
                    if (block.type === 'ul') {
                      return (
                        <ul key={`ul-${blockIndex}`}>
                          {block.items.map((item, itemIndex) => <li key={`li-${itemIndex}`}>{parseInline(item)}</li>)}
                        </ul>
                      );
                    }
                    return null;
                  })}
                  {isReference && <SheetBanner {...copy.bottom} label={copy.bannerLabel} />}
                </section>
              );
            })}
          </div>
          <aside className="article-sidebar" aria-label="Article navigation and consultation">
            <details className="article-toc" open>
              <summary>In this article</summary>
              <nav aria-label="Table of contents">
                <ol>
                  {toc.map((item) => (
                    <li key={item.id} className={item.level === 3 ? 'toc-sub' : undefined}>
                      <a href={`#${anchorId(item.id)}`}>{item.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>
            <section className="article-support">
              <h2>{copy.sidebar.heading}</h2>
              <p>{copy.sidebar.body}</p>
              <a className="btn primary owner-sidebar-cta" href="/contact-us">{copy.sidebar.ctaLabel}</a>
            </section>
          </aside>
        </div>
      </article>
    </main>
  );
}
