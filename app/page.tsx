import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import HeroFX from "@/components/HeroFX";
import Reveal from "@/components/Reveal";
import ModeSwitch from "@/components/ModeSwitch";
import ShowcaseVideo from "@/components/ShowcaseVideo";
import ContactForm from "@/components/ContactForm";
import Flow from "@/components/Flow";
import Footer from "@/components/Footer";
import { SITE, isSet, PROBLEMS, SERVICES, PROCESS, RELIABILITY, FAQ, EXPERIENCE, CREDENTIALS, SHOWCASE, PROJECTS, HERO_RING } from "@/data/site";
import { publishedCaseStudies } from "@/data/caseStudies";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  const cases = publishedCaseStudies();
  const hasCases = cases.length > 0;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <Nav showCases={hasCases} />
      <main id="main">
        {/* HERO */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="fx" aria-hidden="true">
            <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
            <div className="gridfx" />
          </div>
          <HeroFX images={HERO_RING} />
          <div className="portrait">
            <Image src="/img/rafi.webp" alt="S. M. Rafi Alam" width={360} height={360} priority sizes="(max-width: 900px) 220px, 360px" />
          </div>
          <div className="intro">
            <p className="who"><span className="dot" aria-hidden="true" /> {SITE.name} — {SITE.role}</p>
            <h1 id="hero-title">I automate <em>WooCommerce</em> operations.</h1>
            <p className="sub">Inventory sync, order pipelines and AI product data — built with n8n and custom code, designed to never fail silently.</p>
            <div className="ctas">
              <a className="btn" href="#contact"><i aria-hidden="true">→</i>Book a free store automation audit</a>
              {hasCases && <a className="btn ghost" href="#case-studies"><i aria-hidden="true">↓</i>See case studies</a>}
            </div>
          </div>
        </section>

        {/* PROBLEMS */}
        <section id="problems" className="band" aria-labelledby="problems-title">
          <p className="eyebrow head">Sound familiar?</p>
          <h2 id="problems-title" className="h2 reveal">The work that quietly eats your team&apos;s week.</h2>
          <p className="lead reveal">Small WooCommerce teams lose hours to copying, checking and fixing data between tools. These are the four problems I fix most.</p>
          <div className="grid2">
            {PROBLEMS.map((p, i) => (
              <article key={p.t} className="card pain reveal">
                <span className="ic" aria-hidden="true">{i + 1}</span>
                <div><h3>{p.t}</h3><p>{p.d}</p></div>
              </article>
            ))}
          </div>
        </section>

        {/* CASE STUDIES */}
        {hasCases && (
          <section id="case-studies" className="band" aria-labelledby="cases-title">
            <p className="eyebrow head">Case studies</p>
            <h2 id="cases-title" className="h2 reveal">Automation I have built and run.</h2>
            <p className="lead reveal">What the problem was, how the workflow is built, and what keeps it reliable.</p>
            <div className="grid3">
              {cases.map((c) => (
                <Link key={c.slug} href={`/case-studies/${c.slug}`} className="card cs reveal">
                  <span className="meta">{c.clientType}</span>
                  <h3>{c.title}</h3>
                  <p>{c.summary}</p>
                  {c.flow && <Flow steps={c.flow} label={`${c.title}: workflow`} />}
                  <div>{c.stack.slice(0, 4).map((s) => <span className="tag" key={s}>{s}</span>)}</div>
                  <span className="go">Read the case study →</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* SERVICES */}
        <section id="services" className="band" aria-labelledby="services-title">
          <p className="eyebrow head">Services</p>
          <h2 id="services-title" className="h2 reveal">Six ways I can help your store.</h2>
          <p className="lead reveal">Each one is scoped and priced up front. Most clients start with the audit.</p>
          <div className="grid3">
            {SERVICES.map((s, i) => (
              <article key={s.t} className="card reveal">
                <span className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="band" aria-labelledby="process-title">
          <p className="eyebrow head">How I work</p>
          <h2 id="process-title" className="h2 reveal">From audit to handover in four steps.</h2>
          <p className="lead reveal">Clear scope, fixed price, and workflows that tell you when something goes wrong.</p>
          <ol className="steps" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {PROCESS.map((s, i) => (
              <li key={s.t} className="card reveal">
                <span className="num" aria-hidden="true">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
          <h3 className="reveal" style={{ fontSize: 28, margin: "48px 0 4px" }}>Built so nothing fails silently</h3>
          <div className="rel">
            {RELIABILITY.map((r) => (
              <div key={r.t} className="reveal"><b>{r.t}</b><p>{r.d}</p></div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="band" aria-labelledby="about-title">
          <p className="eyebrow head">About</p>
          <div className="about">
            <div className="reveal">
              <h2 id="about-title" className="h2">Hi, I&apos;m Rafi.</h2>
              <p>I&apos;m a software engineer with 5+ years of experience building enterprise systems: product information management, inventory and business workflows. Today I put that background to work on WooCommerce stores, connecting them to suppliers, couriers and accounting with n8n and custom code.</p>
              <p>I&apos;m based in Dhaka, Bangladesh, and work with clients in US, UK, EU and Australian time zones. I reply to every message within 24 hours.</p>
              <div className="facts">
                <div><b>5+ yrs</b><small>building production software</small></div>
                <div><b>&lt; 24h</b><small>reply time, any time zone</small></div>
                <div><b>n8n</b><small>plus Node.js, NestJS and PHP</small></div>
                <div><b>AI</b><small>OpenAI and Claude in workflows</small></div>
              </div>
              {CREDENTIALS.map((c) => (
                <div className="cred" key={c.t}>
                  <b>{c.y}</b>
                  <div>{c.href ? <a className="link" href={c.href} {...ext}>{c.t}</a> : c.t}<span>{c.s}</span></div>
                </div>
              ))}
            </div>
            <div className="reveal">
              <h3 style={{ fontSize: 28, marginBottom: 8 }}>Experience</h3>
              {EXPERIENCE.map((j) => (
                <div className="job" key={j.c}>
                  <h3>{j.c}</h3>
                  <p className="r">{j.r} · {j.p}</p>
                  <p>{j.d}</p>
                </div>
              ))}
              <p style={{ marginTop: 16 }}><a className="link" href={SITE.resumePath} target="_blank" rel="noopener">Download resume (PDF)</a></p>
            </div>
          </div>
        </section>

        {/* OTHER BUILDS */}
        <section id="builds" className="band" aria-labelledby="builds-title">
          <p className="eyebrow head">Other builds</p>
          <h2 id="builds-title" className="h2 reveal">Storefronts and web apps I&apos;ve shipped.</h2>
          <p className="lead reveal">Before automation, I built the stores and apps themselves. A few interactive ones are below.</p>
          <div className="grid3">
            {SHOWCASE.map((s) => (
              <article key={s.n} className="card sc reveal">
                <div className="bw">
                  <div className="bar" aria-hidden="true"><i /><i /><i /><span>{s.url}</span></div>
                  <ShowcaseVideo name={s.media} label={`${s.n} preview`} />
                </div>
                <h3>{s.n}</h3>
                <p>{s.d}</p>
                <div>{s.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                <div className="links">
                  {s.live ? <a className="link" href={s.live} {...ext}>Visit live site ↗</a> : <span className="soon">Live link coming soon</span>}
                  {"code" in s && s.code && <a className="link" href={s.code} {...ext}>Code ↗</a>}
                </div>
              </article>
            ))}
          </div>
          <ul className="plist" style={{ listStyle: "none", padding: 0 }}>
            {PROJECTS.map((p) => {
              const inner = (
                <>
                  <span className="th"><Image src={`/img/${p.img}-sm.webp`} alt="" fill sizes="96px" /></span>
                  <span><b>{p.n} <small style={{ display: "inline" }}>· {p.o}</small></b><small>{p.d}</small></span>
                </>
              );
              return (
                <li key={p.n} className="reveal">
                  {p.link ? <a className="card pitem" href={p.link} {...ext} aria-label={`${p.n} (opens in a new tab)`}>{inner}</a> : <div className="card pitem">{inner}</div>}
                </li>
              );
            })}
          </ul>
        </section>

        {/* FAQ */}
        <section id="faq" className="band faq" aria-labelledby="faq-title">
          <p className="eyebrow head">FAQ</p>
          <h2 id="faq-title" className="h2 reveal">Questions store owners ask.</h2>
          <div className="reveal" style={{ marginTop: 24 }}>
            {FAQ.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        </section>

        {/* CONTACT */}
        <div className="cta">
          <section id="contact" className="band" aria-labelledby="contact-title">
            <div className="cwrap">
              <div className="reveal">
                <p className="eyebrow">Free store automation audit</p>
                <h2 id="contact-title" className="h2" style={{ marginTop: 14 }}>Tell me what&apos;s manual today.</h2>
                <p className="lead" style={{ marginBottom: 0 }}>I&apos;ll look at your store and reply with the one or two automations that would save you the most time, and what they would cost.</p>
                <div className="citems">
                  <a className="citem" href={`mailto:${SITE.email}`}><span className="ci" aria-hidden="true">✉</span><span><b>Email</b><small>{SITE.email}</small></span></a>
                  {isSet(SITE.bookingUrl) && <a className="citem" href={SITE.bookingUrl} {...ext}><span className="ci" aria-hidden="true">◷</span><span><b>Book a call</b><small>Pick a time that suits you</small></span></a>}
                  {isSet(SITE.upworkUrl) && <a className="citem" href={SITE.upworkUrl} {...ext}><span className="ci" aria-hidden="true">↗</span><span><b>Hire on Upwork</b><small>Contract and payment through Upwork</small></span></a>}
                  <a className="citem" href={SITE.linkedinUrl} {...ext}><span className="ci" aria-hidden="true">in</span><span><b>LinkedIn</b><small>Connect or message me</small></span></a>
                </div>
              </div>
              <div className="reveal">
                <ContactForm email={SITE.email} web3formsKey={isSet(SITE.web3formsKey) ? SITE.web3formsKey : null} />
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <ModeSwitch />
      <Reveal />
    </>
  );
}
