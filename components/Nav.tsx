"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const LINKS = [
  ["Problems", "/#problems"],
  ["Case studies", "/#case-studies"],
  ["Services", "/#services"],
  ["Process", "/#process"],
  ["About", "/#about"],
  ["FAQ", "/#faq"],
];

export default function Nav({ showCases }: { showCases: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <Link href="/" className="logo" aria-label="S. M. Rafi Alam, home">Rafi</Link>
      <nav aria-label="Main">
        <ul>
          {LINKS.filter(([l]) => showCases || l !== "Case studies").map(([l, h]) => (
            <li key={h}><Link href={h}>{l}</Link></li>
          ))}
        </ul>
      </nav>
      <Link className="btn" href="/#contact"><i aria-hidden="true">→</i>Free audit</Link>
    </header>
  );
}
