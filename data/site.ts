// Site-wide content. Any value still written as {{PLACEHOLDER}} is treated as missing:
// the link or block that uses it is hidden until you replace it.

export const isSet = (v?: string | null): v is string => !!v && !/\{\{.*\}\}/.test(v);

export const SITE = {
  name: "S. M. Rafi Alam",
  short: "Rafi",
  role: "Software Engineer",
  url: "https://portfolio-v2-ten-rust.vercel.app",
  title: "WooCommerce Automation Engineer | n8n, APIs, AI — S. M. Rafi Alam",
  description:
    "I automate WooCommerce inventory, orders and product data with n8n, custom code (Node.js, NestJS, PHP) and AI, built to retry, log and alert so nothing fails silently.",
  location: "Dhaka, Bangladesh",
  email: "smrafialam007@gmail.com",
  bookingUrl: "{{CALENDLY_URL}}",
  githubUrl: "https://github.com/SmRafialam",
  linkedinUrl: "https://www.linkedin.com/in/s-m-rafi-898bb3160/",
  upworkUrl: "{{UPWORK_URL}}",
  videoPortfolioUrl: "https://www.youtube.com/@curioustoriesus",
  resumePath: "/Rafi_Alam_Resume.pdf",
  // Free email delivery for the contact form: create a key at https://web3forms.com and paste it here.
  web3formsKey: "{{WEB3FORMS_KEY}}",
};

export const PROBLEMS = [
  { t: "Overselling and stock mismatch", d: "Your supplier, warehouse and store show different numbers, so you sell items you no longer have." },
  { t: "Manual order entry", d: "Someone copies every order into a courier portal, a sheet or your accounting tool by hand." },
  { t: "Messy supplier product data", d: "Feeds arrive as spreadsheets with missing fields, odd sizes and weak descriptions that take hours to clean." },
  { t: "Fragile, expensive Zapier flows", d: "Task-based bills keep growing, and when a zap breaks nobody notices until a customer complains." },
];

export const SERVICES = [
  { t: "Store automation audit", d: "A short review of where your team re-types, copies or checks data, with a prioritised list of what to automate first." },
  { t: "Inventory & stock sync", d: "Supplier, warehouse and WooCommerce stock kept in step on a schedule, with alerts when a feed fails or a number looks wrong." },
  { t: "Order → fulfilment & accounting pipelines", d: "New orders flow to your courier, fulfilment team and accounting tool automatically, without double entries." },
  { t: "AI product data & PIM pipelines", d: "Supplier data cleaned, enriched and written with AI, then held for human approval before it reaches your store." },
  { t: "Zapier / Make → n8n migration", d: "Existing zaps rebuilt in n8n you own, self-hosted or cloud, usually with a much smaller monthly bill." },
  { t: "Monthly automation care", d: "Monitoring, fixes when an API changes, and small improvements every month, on a fixed retainer." },
];

export const PROCESS = [
  { t: "Audit", d: "We map how stock, orders and product data move today and pick the one flow that costs you the most time or money." },
  { t: "Fixed-scope build", d: "You get a written scope and a fixed price. I build it in n8n plus custom code where n8n alone is not enough." },
  { t: "Monitoring & alerts", d: "Every workflow retries failed calls, logs each run, skips records it already processed so nothing is created twice, and sends you an alert if something still fails." },
  { t: "Loom handover", d: "A recorded walkthrough of every workflow, plus written notes, so your team can run and change it without me." },
];

export const RELIABILITY = [
  { t: "Retries", d: "If a supplier or store API times out, the step tries again with a pause before it gives up." },
  { t: "Error alerts", d: "When a step still fails, you get an email or Slack message saying what failed and for which order or product." },
  { t: "Logging", d: "Each run is recorded, so we can see exactly what changed and when." },
  { t: "Duplicate-safe syncs", d: "Records carry an ID the workflow checks first, so running it twice never creates double orders or products." },
];

export const FAQ = [
  { q: "Self-hosted or cloud n8n?", a: "Both work. Self-hosted n8n on a small server costs little and keeps data with you; n8n Cloud needs no server upkeep. I recommend one after the audit, based on your volume and team." },
  { q: "Who owns the workflows?", a: "You do. Everything is built in your n8n instance and your accounts, and you get the exported workflows and any custom code." },
  { q: "What about maintenance?", a: "APIs and plugins change. You can take the monthly care plan, or call me when you need a fix; the Loom handover means your team can handle small changes." },
  { q: "How long does a project take?", a: "A focused flow, such as one inventory sync or one order pipeline, usually takes one to three weeks from the audit to handover. The written scope gives the exact timeline." },
  { q: "How is pricing set?", a: "Fixed price per scoped project, agreed before work starts, plus an optional monthly retainer for monitoring and changes. No surprise hourly bills." },
];

export const EXPERIENCE = [
  { c: "AKIJ iBOS Limited", r: "Software Engineer", p: "Sep 2025 — Present", d: "Angular and WordPress frontends, plus n8n workflows that send KPI, OEM, progress, MTD and YTD reports to the MD and management, and post AI-generated images to social media." },
  { c: "Meraki Innovations (Grameen Telecom)", r: "Software Engineer", p: "Dec 2024 — Sep 2025", d: "Enterprise web applications for the Atheeb Group with Angular, Django and PostgreSQL." },
  { c: "Zecodeek IT Ltd.", r: "Software Engineer (Full Stack)", p: "Jul 2022 — Nov 2024", d: "Built a Product Information Management system on the MEAN stack with Nest.js." },
];

export const CREDENTIALS = [
  { y: "2022", t: "Research paper, ACM Digital Library", s: "Deep-learning image analysis for smart traffic control (ICCA 2022)", href: "https://dl.acm.org/doi/10.1145/3542954.3542973" },
  { y: "2022", t: "PHP with Laravel Framework", s: "BASIS · SEIP certification" },
  { y: "—", t: "BSc in Computer Science", s: "University of Asia Pacific" },
];

/** Shown once, in "Other builds". Each has a looping preview and a link out. */
export const SHOWCASE = [
  { n: "Trend Up", media: "demo-trendup", url: "e-commerce-site-two-steel.vercel.app", live: "https://e-commerce-site-two-steel.vercel.app", d: "Fashion store with a 3D runway hero, shop-the-look cards, cart and checkout.", tags: ["Next.js", "Node.js", "E-commerce"] },
  { n: "Meridian", media: "demo-meridian", url: "smrafialam.github.io/Meridian-RealState-Site", live: "https://smrafialam.github.io/Meridian-RealState-Site/", d: "Scroll-driven real-estate site: drop a pin, walk the street, step inside the home.", tags: ["HTML", "CSS", "JavaScript"] },
  { n: "Nextora", media: "demo-nextora", url: "nextora", live: "", code: "https://github.com/SmRafialam/Nextora", d: "Home & living store with Three.js product renders, accounts and checkout on Next.js and Postgres.", tags: ["Next.js 15", "Three.js", "Prisma"] },
];

/** Compact list of other shipped work (no duplicates of SHOWCASE). */
export const PROJECTS = [
  { n: "AutoFlow", o: "SaaS", img: "proj-autoflow", d: "Multi-tenant F-commerce SaaS with AI Facebook auto-posting and courier integration.", tags: ["Next.js", "Supabase", "AI"], link: "" },
  { n: "LeadForge-AI", o: "Personal", img: "proj-leadforge", d: "Desktop app that turns one keyword into a lead list with phone, email and socials, exported to Excel.", tags: ["Node.js", "Electron"], link: "https://github.com/SmRafialam/LeadForge-AI" },
  { n: "ScholarPilot", o: "Personal", img: "proj-scholarpilot", d: "AI admissions copilot matching students to universities, scholarships and professors.", tags: ["Next.js", "LLM"], link: "https://scholar-pilot-ai-flame.vercel.app" },
  { n: "Bazaario", o: "Personal", img: "proj-multivendor", d: "Multi-vendor marketplace for Bangladesh with faceted search and seller storefronts.", tags: ["Next.js", "Tailwind"], link: "https://github.com/SmRafialam/MultiVendor-Ecommerce" },
  { n: "ORCA Electronics", o: "AKIJ Resource", img: "proj-orca", d: "WooCommerce electronics store with catalog, search, wishlist and cart.", tags: ["WooCommerce", "PHP"], link: "https://akijce.com" },
  { n: "Sea Sky Fashion", o: "Sea Sky", img: "proj-seasky", d: "WooCommerce fashion store with categories, filters and wishlist.", tags: ["WooCommerce", "PHP"], link: "https://seasky.com.bd" },
  { n: "Enterprise web & automation", o: "AKIJ iBOS", img: "proj-ibos", d: "WordPress platforms and Angular apps with automated KPI reporting.", tags: ["Angular", "WordPress", "n8n"], link: "https://ibos.io" },
  { n: "Oliva Restaurant", o: "Concept", img: "proj-olivia", d: "Restaurant site with reservations and an owner-friendly visual editor.", tags: ["HTML", "CSS", "JS"], link: "https://smrafialam.github.io/Olivia-Restaurant-Site/" },
];

export const HERO_RING = [
  "proj-trendup", "proj-autoflow", "proj-scholarpilot", "proj-leadforge", "proj-meridian", "proj-olivia",
  "proj-multivendor", "proj-ibos", "proj-orca", "proj-seasky", "proj-brainforward", "proj-travilo",
];
