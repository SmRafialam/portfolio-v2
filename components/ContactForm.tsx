"use client";
import { useState } from "react";

const BUDGETS = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet"];

type Errors = Partial<Record<"name" | "email" | "store" | "manual", string>>;

export default function ContactForm({ email, web3formsKey }: { email: string; web3formsKey: string | null }) {
  const [budget, setBudget] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "mailto">("idle");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    const err: Errors = {};
    if (!v("name")) err.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) err.email = "Please add a valid email.";
    if (v("store") && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/i.test(v("store"))) err.store = "That doesn't look like a web address.";
    if (v("manual").length < 10) err.manual = "A sentence or two helps me prepare.";
    setErrors(err);
    if (Object.keys(err).length) { setNote("Please fix the highlighted fields."); return; }

    const body = `Name: ${v("name")}\nEmail: ${v("email")}\nStore: ${v("store") || "—"}\nBudget: ${budget || "—"}\n\nWhat's manual today:\n${v("manual")}`;
    if (!web3formsKey) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent("Store automation audit — " + v("name"))}&body=${encodeURIComponent(body)}`;
      setState("mailto");
      return;
    }
    setState("sending"); setNote("");
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: web3formsKey, subject: `Store automation audit — ${v("name")}`, from_name: v("name"), name: v("name"), email: v("email"), store: v("store"), budget, message: v("manual") }),
      });
      const j = await r.json();
      if (!j.success) throw new Error();
      setState("sent");
    } catch {
      setState("idle");
      setNote(`Couldn't send right now. Please email ${email}.`);
    }
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };

  if (state === "sent" || state === "mailto") {
    return (
      <div className="cform" role="status">
        <div className="done">
          <span className="num" aria-hidden="true">✓</span>
          <h3>{state === "sent" ? "Thanks, I'll reply within 24 hours." : "Your email app should open now."}</h3>
          <p>{state === "sent" ? "I'll look at your store before we talk, so the audit is useful from the first minute." : `If it didn't, email me at ${email}.`}</p>
          <div className="row">
            <button type="button" className="btn ghost" onClick={copy}><i aria-hidden="true">⧉</i>{copied ? "Copied" : "Copy email"}</button>
            <button type="button" className="btn" onClick={() => setState("idle")}><i aria-hidden="true">↺</i>Send another</button>
          </div>
        </div>
      </div>
    );
  }

  const fld = (name: keyof Errors, label: string, el: React.ReactNode) => (
    <label className={`fld${errors[name] ? " bad" : ""}`}>
      {el}
      <span>{label}</span>
      {errors[name] && <em className="ferr" id={`${name}-err`}>{errors[name]}</em>}
    </label>
  );
  const aria = (n: keyof Errors) => ({ "aria-invalid": !!errors[n], "aria-describedby": errors[n] ? `${n}-err` : undefined });

  return (
    <form className="cform" onSubmit={submit} noValidate>
      <div className="frow">
        {fld("name", "Your name", <input name="name" autoComplete="name" placeholder=" " required {...aria("name")} />)}
        {fld("email", "Email", <input name="email" type="email" autoComplete="email" placeholder=" " required {...aria("email")} />)}
      </div>
      {fld("store", "Store URL (optional)", <input name="store" type="text" inputMode="url" autoComplete="url" placeholder=" " {...aria("store")} />)}
      {fld("manual", "What's manual today?", <textarea name="manual" rows={4} placeholder=" " required {...aria("manual")} />)}
      <fieldset className="fset">
        <legend>Budget range</legend>
        <div className="chips" role="radiogroup" aria-label="Budget range">
          {BUDGETS.map((b) => (
            <button key={b} type="button" role="radio" aria-checked={budget === b} className="opt" onClick={() => setBudget(budget === b ? "" : b)}>{b}</button>
          ))}
        </div>
      </fieldset>
      <button className="send" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Book my free store audit"}</button>
      <p className="fnote" aria-live="polite">{note || "I reply within 24 hours. No spam, no mailing list."}</p>
    </form>
  );
}
