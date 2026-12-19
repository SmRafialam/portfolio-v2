// Case studies. Only entries with published: true appear on the site.
// Never add numbers you can't back up: leave results empty and the Results block is hidden.

export type CaseStudy = {
  slug: string;
  title: string;
  published: boolean;
  clientType: string;
  summary: string;
  problem: string;
  solution: string;
  /** Path under /public to a diagram image. If empty, `flow` is drawn as a diagram instead. */
  architectureImage?: string;
  flow?: string[];
  reliability?: string[];
  stack: string[];
  results: { label: string; value: string }[];
  loomUrl?: string;
  githubUrl?: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "management-reporting-automation",
    title: "Automated management reports and social posts with n8n",
    published: true,
    clientType: "Enterprise group (in-house, anonymised)",
    summary: "KPI, OEM, progress, MTD and YTD reports now reach the MD and management automatically, and staff celebration posts are generated and published without manual design work.",
    problem:
      "Management reports were compiled by hand from several systems and sent by email, which took time every reporting cycle. Social posts such as employee work anniversaries also needed someone to design an image and post it manually.",
    solution:
      "I built n8n workflows that pull the figures on a schedule, assemble KPI, OEM, progress, MTD and YTD reports and email them to the MD and management. A second workflow generates celebration images with AI and posts them to the company's social channels.",
    flow: ["Business systems", "n8n schedule", "Build KPI / MTD / YTD report", "Email to MD & management"],
    reliability: [
      "Scheduled runs, so reports go out on time without anyone starting them.",
      "Each report is built from source data on every run instead of copied by hand.",
    ],
    stack: ["n8n", "Email (SMTP)", "AI image generation", "Social media APIs"],
    results: [],
  },
  {
    slug: "product-information-management",
    title: "Product Information Management system",
    published: true,
    clientType: "Software company client (anonymised)",
    summary: "One central place for product data, replacing scattered sources, built on the MEAN stack with Nest.js.",
    problem:
      "Product data lived in several places, so details went out of date and teams could not trust which version was correct.",
    solution:
      "I built and maintained a Product Information Management (PIM) system that centralises product records and inventory, with an Angular interface on top of a Nest.js and MongoDB backend.",
    flow: ["Product sources", "Nest.js API", "MongoDB product store", "Angular PIM dashboard"],
    reliability: ["Validation on the API, so incomplete product records are rejected before they are stored."],
    stack: ["Angular", "Nest.js", "Node.js", "Express", "MongoDB"],
    results: [{ label: "Data accuracy", value: "+20%" }],
  },
  {
    slug: "supplier-woocommerce-inventory-sync",
    title: "Supplier → WooCommerce inventory sync with failure alerts",
    published: false,
    clientType: "{{CLIENT_TYPE}}",
    summary: "{{SUMMARY}}",
    problem: "{{PROBLEM}}",
    solution: "{{SOLUTION}}",
    flow: ["Supplier feed", "n8n", "Match SKUs & compare stock", "WooCommerce REST API", "Alert on failure"],
    reliability: [],
    stack: ["n8n", "WooCommerce REST API", "Node.js"],
    results: [],
  },
  {
    slug: "ai-product-data-pipeline",
    title: "AI product data pipeline with human approval",
    published: false,
    clientType: "{{CLIENT_TYPE}}",
    summary: "{{SUMMARY}}",
    problem: "{{PROBLEM}}",
    solution: "{{SOLUTION}}",
    flow: ["Supplier spreadsheet", "n8n", "AI clean & write", "Human approval", "WooCommerce"],
    reliability: [],
    stack: ["n8n", "OpenAI / Claude", "WooCommerce REST API"],
    results: [],
  },
];

export const publishedCaseStudies = () => CASE_STUDIES.filter((c) => c.published);
