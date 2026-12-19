"use client";
import { useEffect, useRef } from "react";

/** Looping, muted preview that loads and plays only while on screen. Shows the poster under reduced motion. */
export default function ShowcaseVideo({ name, label }: { name: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!v.src) v.src = `/media/${name}.mp4`; v.play().catch(() => {}); } else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [name]);
  return <video ref={ref} poster={`/media/${name}.webp`} muted loop playsInline preload="none" aria-label={label} width={640} height={360} />;
}
