import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Flow from "@/components/Flow";
import Footer from "@/components/Footer";
import ModeSwitch from "@/components/ModeSwitch";
import { publishedCaseStudies } from "@/data/caseStudies";
import { isSet } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => publishedCaseStudies().map((c) => ({ slug: c.slug }));

const find = (slug: string) => publishedCaseStudies().find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.summary,
    alternates: { canonical: `/case-studies/${c.slug}` },
    openGraph: { title: c.title, description: c.summary, type: "article", images: ["/og.png"] },
  };
}

/** Turns a Loom share link into its embed link. */
const loomEmbed = (u: string) => u.replace("/share/", "/embed/");

export default async function CaseStudy({ params }: Props) {
  const c = find((await params).slug);
  if (!c) notFound();
  const results = c.results.filter((r) => isSet(r.value));
  const reliability = c.reliability ?? [];

  return (
    <>
      <Nav showCases />
      <main id="main" className="csp">
        <Link className="back" href="/#case-studies">← All case studies</Link>
        <p className="eyebrow" style={{ marginTop: 24 }}>{c.clientType}</p>
        <h1>{c.title}</h1>
        <p className="lead">{c.summary}</p>

        <h2>Problem</h2>
        <p>{c.problem}</p>

        <h2>Approach</h2>
        <p>{c.solution}</p>

        {(c.architectureImage || c.flow) && (
          <>
            <h2>Architecture</h2>
            {c.architectureImage
              ? <Image src={c.architectureImage} alt={`Architecture diagram: ${c.title}`} width={1200} height={675} style={{ width: "100%", height: "auto", borderRadius: 14 }} />
              : <div className="card"><Flow steps={c.flow!} label="Workflow architecture" /></div>}
          </>
        )}

        {reliability.length > 0 && (
          <>
            <h2>Reliability</h2>
            <ul>{reliability.map((r) => <li key={r}>{r}</li>)}</ul>
          </>
        )}

        {results.length > 0 && (
          <>
            <h2>Results</h2>
            <div>{results.map((r) => <span className="result" key={r.label}><strong>{r.value}</strong><small>{r.label}</small></span>)}</div>
          </>
        )}

        {c.loomUrl && isSet(c.loomUrl) && (
          <>
            <h2>Walkthrough</h2>
            <div className="loom"><iframe src={loomEmbed(c.loomUrl)} title={`Loom walkthrough: ${c.title}`} loading="lazy" allowFullScreen /></div>
          </>
        )}

        <h2>Stack</h2>
        <div>{c.stack.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
        {c.githubUrl && isSet(c.githubUrl) && <p style={{ marginTop: 16 }}><a className="link" href={c.githubUrl} target="_blank" rel="noopener noreferrer">View code on GitHub ↗</a></p>}

        <div className="card" style={{ marginTop: 56, textAlign: "center" }}>
          <h2 style={{ marginTop: 0 }}>Want something like this for your store?</h2>
          <p style={{ margin: "8px 0 20px" }}>Tell me what&apos;s manual today and I&apos;ll suggest where to start.</p>
          <Link className="btn" href="/#contact"><i aria-hidden="true">→</i>Book a free store automation audit</Link>
        </div>
      </main>
      <Footer />
      <ModeSwitch />
    </>
  );
}
