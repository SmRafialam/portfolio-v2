import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE, isSet } from "@/data/site";

const sans = localFont({ src: "./fonts/inter.woff2", weight: "100 900", variable: "--font-sans", display: "swap" });
const serif = localFont({
  src: [{ path: "./fonts/is.woff2", style: "normal", weight: "400" }, { path: "./fonts/is-i.woff2", style: "italic", weight: "400" }],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: "%s — S. M. Rafi Alam" },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: SITE.url, title: SITE.title, description: SITE.description, siteName: SITE.name, images: [{ url: "/og.png", width: 1200, height: 630, alt: "S. M. Rafi Alam — WooCommerce Automation Engineer" }] },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, images: ["/og.png"] },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#0a1020", width: "device-width", initialScale: 1 };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "WooCommerce Automation Engineer",
  url: SITE.url,
  image: `${SITE.url}/img/rafi.webp`,
  email: `mailto:${SITE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  knowsAbout: ["WooCommerce", "n8n", "Workflow automation", "Node.js", "NestJS", "PHP", "OpenAI API", "Claude API", "Product Information Management"],
  sameAs: [SITE.githubUrl, SITE.linkedinUrl, SITE.upworkUrl].filter(isSet),
};

// Applies the saved colour mode before first paint, so the page never flashes the wrong colours.
const modeScript = `try{var m=localStorage.getItem('rafi-mode');if(m)document.documentElement.dataset.mode=m}catch(e){}document.documentElement.dataset.js='1'`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="midnight" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
