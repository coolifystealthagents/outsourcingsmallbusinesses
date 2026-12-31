import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header, Footer, JsonLd, CTA } from '../../components';
import { blogPosts, site } from '../../data';
import { dailyBlogBatch, dailyBlogPublicationDate } from '../../daily-blog-batch';
import { loadOwnerArticle, OwnerArticleView } from './owner-article';

const ownerArticleSlugs = new Set(['services-of-a-virtual-assistant', 'outsourced-bookkeeping-service', 'payroll-services-outsourcing', 'customer-care-outsourcing-service', 'outsourcing-human-resources-for-small-business', 'small-business-operations-consultant', 'outsource-digital-marketing', 'outsourcing-accounting-services-for-small-business']);

const baseUrl = 'https://outsourcingsmallbusinesses.com';
export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return { title: 'Guide' };
  const url = `${baseUrl}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      siteName: site.brand,
      type: 'article',
      publishedTime: 'publicationDate' in post ? post.publicationDate : undefined,
      images: 'imagePath' in post && post.imagePath ? [post.imagePath] : undefined
    }
  };
}

function DailyArticle({ post, focus, index }: { post: (typeof blogPosts)[number]; focus: string; index: number }) {
  const url = `${baseUrl}/blog/${post.slug}`;
  const related = dailyBlogBatch.filter(([slug]) => slug !== post.slug);
  const source = 'https://www.sba.gov/business-guide/manage-your-business';
  const sections = [
    [`Define the ${focus} lane`, `Start with the recurring work that has a clear input and a visible finish line. Write down the source record, the expected output, the due time, and the decisions that remain with the owner. A narrow first lane makes feedback useful and prevents a new assistant from guessing at business policy.`],
    ['Set the review and escalation rules', `Use examples to show what passes, what needs correction, and what must stop for approval. For ${focus}, keep money movement, customer remedies, account changes, legal concerns, and unusual requests with a named owner. The worker should be able to mark an item blocked without hiding the reason.`],
    ['Run a measured first week', `Begin with a small sample and compare completed items with the checklist each day. Track volume, late work, rework, unanswered questions, and escalations. If the same question appears twice, improve the SOP before adding more volume. Review the weekly summary against the original task examples.`],
    ['Protect access and continuity', `Give separate accounts, least-privilege access, and a documented offboarding step. Keep source links in the work record, not only in chat. A backup person should know where the SOP, queue, examples, and escalation contacts live so a short absence does not stop the lane.`]
  ];
  const schema = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt, url, datePublished: dailyBlogPublicationDate, dateModified: dailyBlogPublicationDate, author: { '@type': 'Organization', name: site.brand }, publisher: { '@type': 'Organization', name: site.brand }, citation: source };
  return <><JsonLd data={schema} /><article className="container guide-article strict-article" data-article-family="blog" data-batch={dailyBlogPublicationDate}><p className="eyebrow">Small business operations guide</p><h1>{post.title}</h1><p className="lead">{post.excerpt}</p><time dateTime={dailyBlogPublicationDate}>{dailyBlogPublicationDate}</time><section><h2>Quick answer</h2><p>Outsource {focus} only after the process has an example, an owner, a review point, and a clear stop rule. Keep the first batch small enough to inspect.</p><p>Use the <a href="/services/operations-support">operations support service guide</a> for the handoff pattern, then compare it with the <a href="/blog/outsourcing-for-small-businesses-provider-questions">provider questions checklist</a> before granting wider access. For general small-business management context, consult the <a href={source} target="_blank" rel="noreferrer">U.S. Small Business Administration guidance</a>.</p></section>{sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}<section aria-labelledby="related-heading"><h2 id="related-heading">Related articles</h2><ul className="related-plans">{related.map(([slug, title]) => <li key={slug}><a href={`/blog/${slug}`}>{title}</a></li>)}</ul></section><section className="guide-script"><h2>Owner review prompt</h2><p>Which task passed, which item needed correction, and which decision should remain owner-approved before the next batch?</p></section></article><CTA /></>;
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  if (ownerArticleSlugs.has(slug)) {
    const article = loadOwnerArticle(slug);
    const url = `${baseUrl}/blog/${post.slug}`;
    const datePublished = ('publicationDate' in post && post.publicationDate) || article.meta.date || '2026-12-15';
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        url,
        datePublished,
        dateModified: datePublished,
        author: { '@type': 'Organization', name: site.brand },
        publisher: { '@type': 'Organization', name: site.brand },
        image: `${baseUrl}${'imagePath' in post && post.imagePath ? post.imagePath : '/thumbnails/services-of-a-virtual-assistant.png'}`
      }
    ];
    if (slug === 'services-of-a-virtual-assistant') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What tasks can a virtual assistant handle effectively?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A VA does best with tasks that have clear steps and a clear end. Good picks include email sorting, booking rooms, data entry, client follow-up from set scripts, and simple web checks. Work that needs a license or a final money call should stay with you.'
            }
          },
          {
            '@type': 'Question',
            name: 'How much does a virtual assistant cost?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Costs vary by task, skill, hours, and team. Ask each team for a written quote. Compare what is in the quote, not just the price.'
            }
          }
        ]
      });
    }
    const schema = { '@context': 'https://schema.org', '@graph': graph };
    return <><JsonLd data={schema} /><Header articleMode /><OwnerArticleView article={article} /><Footer articleMode /></>;
  }
  const index = dailyBlogBatch.findIndex(([entry]) => entry === slug);
  if (index < 0) notFound();
  return <><Header articleMode /><main className="section"><DailyArticle post={post} focus={dailyBlogBatch[index][3]} index={index} /></main><Footer articleMode /></>;
}
