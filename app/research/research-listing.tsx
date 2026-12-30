import { notFound } from "next/navigation";
import { Header, Footer } from "../components";
import { researchPosts } from "../fleet-content";
const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
export const PAGE_SIZE = 24;
export const uniqueResearchPosts = researchPosts.filter((post, index, posts) => posts.findIndex(candidate => candidate.slug === post.slug) === index);
export function ResearchListing({ page = 1 }: { page?: number }) {
  const totalPages = Math.max(1, Math.ceil(uniqueResearchPosts.length / PAGE_SIZE));
  if (!Number.isInteger(page) || page < 1 || page > totalPages) notFound();
  const ordered = [...uniqueResearchPosts].sort(
    (a, b) =>
      b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug),
  );
  return (
    <>
      <Header />
      <main className="fleet-main research-directory">
        <section className="fleet-hero">
          <div className="container">
            <p className="eyebrow">Research library</p>
            <h1>Research for planning Philippines-based teams</h1>
            <p className="lead">
              Sourced notes about role design, operating controls, and staffing
              decisions for small businesses.
            </p>
          </div>
        </section><div dangerouslySetInnerHTML={{__html:""+(page===1?"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/back-office-tasks-prior-experience-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 42, 58);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/back-office-tasks-prior-experience-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Newsreader, Georgia, serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Office clerks in the U.S.: 52.9% cite over 1 year of prior experience</strong><span>Read the study &rarr;</span></span></a></div>":"")+"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/small-business-email-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 42, 58);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/small-business-email-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Fraunces, Georgia, 'Times New Roman', serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Small business email: 88.9% of office clerks use email daily</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/where-small-business-operations-need-support-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 42, 58);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/where-small-business-operations-need-support-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Fraunces, Georgia, 'Times New Roman', serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Where small business operations need support</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/outsourcing-for-small-businesses\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 42, 58);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/outsourcing-for-small-businesses.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Fraunces, Georgia, 'Times New Roman', serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Small business support: Can the team work without the owner?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/small-business-time-management-tools\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 42, 58);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/small-business-time-management-tools.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Fraunces, Georgia, 'Times New Roman', serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which time tools do office assistants use?</strong><span>Read the study &rarr;</span></span></a></div>"}} />
        <section className="section">
          <div className="container fleet-card-grid">
            {ordered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((p) => (
              <a
                className="fleet-card"
                href={`/research/${p.slug}`}
                key={p.slug}
              >
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
                <p className="eyebrow">
                  Published <time dateTime={p.published}>{formatDate(p.published)}</time>
                </p>
              </a>
            ))}
          </div>
          <nav className="pagination container" aria-label="Research pages">
            {Array.from({length: totalPages}, (_, i) => i + 1).map(n => <a key={n} href={n === 1 ? "/research" : `/research/page/${n}`} aria-current={n === page ? "page" : undefined}>{n}</a>)}
          </nav>
        </section>
      </main>
      <Footer />
    </>
  );
}
