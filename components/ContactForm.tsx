"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { ACCENT } from "@/lib/motion";
import { SERVICES } from "@/lib/site";

const BUDGETS = ["Under $10k", "$10k – $25k", "$25k – $50k", "$50k – $100k", "$100k+"];

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border-b border-black/20 bg-transparent py-3 text-base font-normal normal-case tracking-normal outline-none transition-colors placeholder:text-black/30 focus:border-black";
const label = "text-[10px] uppercase tracking-widest sm:text-xs";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [services, setServices] = useState<string[]>([]);

  const toggle = (s: string) =>
    setServices((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, services }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");
      setStatus("sent");
      form.reset();
      setServices([]);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-6 rounded-2xl border border-black/10 p-8 md:p-12">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-full text-white"
          style={{ backgroundColor: ACCENT }}
        >
          <Check size={22} />
        </span>
        <h2 className="text-2xl uppercase tracking-wide md:text-3xl">Message received</h2>
        <p className="text-base leading-relaxed text-black/60">
          Thanks for reaching out. We&apos;ll get back to you within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm uppercase tracking-widest"
          style={{ color: ACCENT }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-10">
      {/* Honeypot field for bots; hidden from people and assistive tech */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      <div className="grid gap-10 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className={label}>Name *</span>
          <input name="name" required maxLength={100} autoComplete="name" placeholder="Jane Doe" className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Email *</span>
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="jane@company.com"
            className={field}
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Company</span>
          <input name="company" maxLength={100} autoComplete="organization" placeholder="Acme Inc." className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Budget</span>
          <select name="budget" defaultValue="" className={field}>
            <option value="" disabled>
              Select a range
            </option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset>
        <legend className={label}>What do you need?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {[...SERVICES.map((s) => s.title), "Medical Billing"].map((title) => {
            const active = services.includes(title);
            return (
              <button
                key={title}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(title)}
                className="rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition-colors"
                style={
                  active
                    ? { backgroundColor: ACCENT, borderColor: ACCENT, color: "#fff" }
                    : { borderColor: "rgba(0,0,0,0.2)" }
                }
              >
                {title}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="flex flex-col gap-1">
        <span className={label}>Tell us about your project *</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder="Goals, timeline, anything we should know..."
          className={`${field} resize-y`}
        />
      </label>

      {status === "error" && (
        <p role="alert" className="text-sm normal-case text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex w-fit items-center gap-2 rounded-full px-8 py-4 text-sm uppercase tracking-widest text-white transition-opacity disabled:opacity-60"
        style={{ backgroundColor: ACCENT }}
      >
        {status === "sending" ? (
          <>
            Sending <Loader2 size={18} className="animate-spin" />
          </>
        ) : (
          <>
            Send Message
            <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
