import { ResearchListing } from "./research-listing";
export const metadata = { alternates: { canonical: 'https://outsourcingsmallbusinesses.com/research' },
  title: "Research",
  description:
    "Research notes about Philippines-based staffing and operations.",
};
function OriginalResearchList() { return <ResearchListing />; }

export default function ResearchWithStudy(){return <><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/outsourcing-for-small-businesses\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 42, 58);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/outsourcing-for-small-businesses.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Fraunces, Georgia, 'Times New Roman', serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Small business support: Can the team work without the owner?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><OriginalResearchList /></>}
