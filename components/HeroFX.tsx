"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Decorative hero motion: an orbiting 3D ring of project screenshots and a particle network.
 * Loads after the page is idle, and only on capable devices without reduced motion.
 * Otherwise the static gradient and grid behind it stay as the fallback.
 */
export default function HeroFX({ images }: { images: string[] }) {
  const [on, setOn] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const weak = (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2 || !!nav.connection?.saveData;
    if (reduced || weak) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const go = () => setOn(true);
    if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 1500 });
    else setTimeout(go, 600);
  }, []);

  useEffect(() => {
    if (!on || !stage.current || !ring.current || !canvas.current) return;
    const st = stage.current, rg = ring.current, cv = canvas.current;
    const ctx = cv.getContext("2d");
    const hero = st.closest(".hero") as HTMLElement;
    const cards = Array.from(rg.children) as HTMLElement[];
    let raf = 0, angle = 0, vel = 0.06, dragging = false, lastX = 0, visible = true, W = 0, H = 0;
    let pts: { x: number; y: number; vx: number; vy: number }[] = [];

    const layout = () => {
      const mobile = innerWidth < 900;
      // On desktop, fit the ring into the empty space between the nav and the headline.
      const intro = hero.querySelector(".intro") as HTMLElement | null;
      const avail = intro ? intro.offsetTop - 96 : 300;
      const ch = mobile ? 74 : Math.max(70, Math.min(124, avail * 0.36));
      const cw = ch / 0.62;
      const R = mobile ? Math.min(innerWidth * 0.62, 300) : Math.min(innerWidth * 0.34, cw * 2.6);
      // Too little room above the headline on short screens: keep only the particles.
      st.style.display = !mobile && avail < 150 ? "none" : "";
      st.style.height = mobile ? "150px" : Math.max(160, avail) + "px";
      st.style.perspective = mobile ? "700px" : "1400px";
      cards.forEach((c, i) => {
        c.style.width = cw + "px"; c.style.height = ch + "px";
        c.style.left = -cw / 2 + "px"; c.style.top = -ch / 2 + "px";
        c.style.transform = `rotateY(${(i * 360) / cards.length}deg) translateZ(${R}px)`;
      });
      W = cv.width = hero.clientWidth; H = cv.height = hero.clientHeight;
      const n = Math.min(70, Math.round((W * H) / 22000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 }));
    };

    const color = () => getComputedStyle(document.documentElement).getPropertyValue("--ice").trim() || "#9cc2ff";
    let col = color();
    const mo = new MutationObserver(() => { col = color(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });

    const frame = () => {
      raf = 0;
      if (!visible) return;
      if (!dragging) { vel += (0.06 - vel) * 0.02; angle += vel; }
      rg.style.transform = `rotateX(-4deg) rotateY(${angle}deg)`;
      if (ctx) {
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = ctx.strokeStyle = col;
        for (const p of pts) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
          ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(p.x, p.y, 1.4, 0, 7); ctx.fill();
        }
        for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = dx * dx + dy * dy;
          if (d < 14000) { ctx.globalAlpha = 0.16 * (1 - d / 14000); ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
        }
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };

    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; };
    const move = (e: PointerEvent) => { if (!dragging) return; const d = (e.clientX - lastX) * 0.25; angle += d; vel = d; lastX = e.clientX; };
    const up = () => { dragging = false; };
    st.addEventListener("pointerdown", down);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerup", up);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io.observe(hero);
    const vis = () => start();
    document.addEventListener("visibilitychange", vis);
    let rt = 0;
    const rs = () => { clearTimeout(rt); rt = window.setTimeout(layout, 150); };
    addEventListener("resize", rs);
    layout(); start();
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); mo.disconnect();
      st.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up);
      removeEventListener("resize", rs); document.removeEventListener("visibilitychange", vis);
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <canvas ref={canvas} className="net" aria-hidden="true" />
      <div ref={stage} className="stage" aria-hidden="true">
        <div ref={ring} className="ring">
          {images.map((n) => (
            // eslint-disable-next-line @next/next/no-img-element -- decorative, sized by script
            <div className="rcard" key={n}><img src={`/img/${n}-sm.webp`} alt="" loading="lazy" decoding="async" draggable={false} /></div>
          ))}
        </div>
      </div>
    </>
  );
}
