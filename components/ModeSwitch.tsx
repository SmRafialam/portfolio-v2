"use client";
import { useEffect, useState } from "react";

const MODES = [
  { id: "light", label: "Light", c: "linear-gradient(135deg,#ffffff,#c9d6f5)" },
  { id: "midnight", label: "Midnight", c: "linear-gradient(135deg,#3b82f6,#8b5cf6)" },
  { id: "emerald", label: "Emerald", c: "linear-gradient(135deg,#10b981,#06b6d4)" },
  { id: "burgundy", label: "Burgundy", c: "linear-gradient(135deg,#e11d48,#f97316)" },
];

export default function ModeSwitch() {
  const [mode, setMode] = useState("midnight");
  useEffect(() => { setMode(document.documentElement.dataset.mode || "midnight"); }, []);
  const pick = (m: string) => {
    document.documentElement.dataset.mode = m;
    try { localStorage.setItem("rafi-mode", m); } catch {}
    setMode(m);
  };
  return (
    <div className="modes" role="group" aria-label="Colour mode">
      {MODES.map((m) => (
        <button key={m.id} type="button" title={m.label} aria-label={`${m.label} mode`} aria-pressed={mode === m.id} style={{ background: m.c }} onClick={() => pick(mode === m.id ? MODES[(MODES.findIndex((x) => x.id === m.id) + 1) % MODES.length].id : m.id)} />
      ))}
    </div>
  );
}
