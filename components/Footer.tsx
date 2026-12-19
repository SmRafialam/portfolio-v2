import { SITE, isSet } from "@/data/site";

export default function Footer() {
  const links = [
    ["GitHub", SITE.githubUrl],
    ["LinkedIn", SITE.linkedinUrl],
    ["Upwork", SITE.upworkUrl],
    ["Resume (PDF)", SITE.resumePath],
  ].filter(([, h]) => isSet(h));
  return (
    <footer>
      <span>© {new Date().getFullYear()} {SITE.name} · {SITE.location}</span>
      <nav aria-label="Elsewhere">
        {links.map(([l, h]) => (
          <a key={l} href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l}</a>
        ))}
        {isSet(SITE.videoPortfolioUrl) && <a href={SITE.videoPortfolioUrl} target="_blank" rel="noopener noreferrer">AI content production work →</a>}
      </nav>
    </footer>
  );
}
