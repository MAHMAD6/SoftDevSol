import Link from "next/link";
import { ArrowUpRight, Check, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  AUDIENCES,
  ENGAGEMENTS,
  FAQS,
  FIRST_WEEKS,
  PROCESS,
  SERVICES,
  TECH,
  WHY,
  type FaqItem,
} from "@/lib/site";
import { ACCENT } from "@/lib/motion";

const pad = (n: number) => String(n).padStart(2, "0");

export function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`border-t border-black/10 px-5 py-20 sm:px-8 md:px-12 md:py-32 ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[10px] uppercase tracking-widest sm:text-xs md:text-sm">
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ACCENT }} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  action,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  action?: { label: string; href: string };
}) {
  return (
    <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-3xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 uppercase leading-[0.95]" style={{ fontSize: "clamp(1.75rem, 5vw, 4rem)" }}>
          {title}
        </h2>
        {text && <p className="mt-6 max-w-2xl text-base leading-relaxed text-black/60 md:text-lg">{text}</p>}
      </div>
      {action && <ArrowLink href={action.href}>{action.label}</ArrowLink>}
    </Reveal>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex w-fit items-center gap-1 whitespace-nowrap text-sm uppercase tracking-wide md:text-base"
      style={{ color: ACCENT }}
    >
      {children}
      <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-xs uppercase tracking-widest transition-opacity hover:opacity-85 md:px-8 md:py-4 md:text-sm"
      style={
        variant === "solid"
          ? { backgroundColor: ACCENT, borderColor: ACCENT, color: "#fff" }
          : { borderColor: "#000", color: "#000" }
      }
    >
      {children}
      <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Infinite scrolling strip of technologies. */
export function TechMarquee() {
  const items = [...TECH, ...TECH];
  return (
    <div className="overflow-hidden border-y border-black/10 py-6 uppercase md:py-8" aria-label="Technologies we use">
      <div className="flex w-max animate-marquee gap-10 pr-10 hover:[animation-play-state:paused] md:gap-16 md:pr-16">
        {items.map((t, i) => (
          <span
            key={`${t}-${i}`}
            aria-hidden={i >= TECH.length}
            className="flex items-center gap-10 whitespace-nowrap text-sm tracking-widest md:gap-16 md:text-lg"
          >
            {t}
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: ACCENT }} />
          </span>
        ))}
      </div>
    </div>
  );
}

export function ServicesGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        return (
          <Reveal key={s.slug} delay={(i % 3) * 0.08} className="bg-white">
            <Link
              href={`/services/${s.slug}`}
              className="group flex h-full flex-col p-6 transition-colors hover:bg-black/[0.02] md:p-8"
            >
              <div className="flex items-center justify-between">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${ACCENT}14`, color: ACCENT }}
                >
                  <Icon size={20} />
                </span>
                <span className="text-xs tracking-widest text-black/40">{pad(i + 1)}</span>
              </div>
              <h3 className="mt-8 text-lg uppercase tracking-wide md:text-xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-black/60 md:text-base">{s.summary}</p>
              {detailed && (
                <ul className="mt-6 flex flex-col gap-2 border-t border-black/10 pt-6 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: ACCENT }} />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
              <span
                className="mt-auto flex items-center gap-1 pt-8 text-xs uppercase tracking-widest"
                style={{ color: ACCENT }}
              >
                View service
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

/** Numbered text cards (e.g. audiences, values). */
export function NumberedCards({
  items,
  cols = 3,
}: {
  items: { title: string; text: string }[];
  cols?: 2 | 3 | 4;
}) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <div className={`mt-12 grid gap-6 md:mt-16 ${grid}`}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 4) * 0.08}>
          <div className="flex h-full flex-col rounded-2xl border border-black/10 p-6 md:p-8">
            <span className="text-xs tracking-widest" style={{ color: ACCENT }}>
              {pad(i + 1)}
            </span>
            <h3 className="mt-6 text-lg uppercase tracking-wide md:text-xl">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-black/60 md:text-base">{item.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Icon feature cards (e.g. why choose us). */
export function FeatureCards({
  items,
}: {
  items: { icon: LucideIcon; title: string; text: string }[];
}) {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <Reveal key={item.title} delay={(i % 2) * 0.08}>
            <div className="h-full rounded-2xl border border-black/10 p-6 md:p-8">
              <Icon size={24} style={{ color: ACCENT }} />
              <h3 className="mt-6 text-lg uppercase tracking-wide md:text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-black/60 md:text-base">{item.text}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export function AudienceCards() {
  return <NumberedCards items={AUDIENCES} />;
}

export function WhyCards() {
  return <FeatureCards items={WHY} />;
}

export function EngagementCards() {
  return <NumberedCards items={ENGAGEMENTS} cols={4} />;
}

export function ProcessSteps({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 md:mt-16">
      {PROCESS.map((step, i) => (
        <Reveal key={step.title} delay={i * 0.08}>
          <li className="border-t-2 pt-6" style={{ borderColor: i === 0 ? ACCENT : "rgba(0,0,0,0.1)" }}>
            <span className="text-xs tracking-widest" style={{ color: ACCENT }}>
              {pad(i + 1)}
            </span>
            <h3 className="mt-3 text-lg uppercase tracking-wide md:text-xl">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-black/60">{step.text}</p>
            {detailed && (
              <ul className="mt-5 flex flex-col gap-2 text-sm">
                {step.details.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <Check size={14} className="mt-1 shrink-0" style={{ color: ACCENT }} />
                    {d}
                  </li>
                ))}
              </ul>
            )}
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export function FirstTwoWeeks() {
  return (
    <div className="grid gap-12 md:grid-cols-2 md:gap-20">
      <Reveal>
        <Eyebrow>First Two Weeks</Eyebrow>
        <h2 className="mt-4 uppercase leading-[0.95]" style={{ fontSize: "clamp(1.75rem, 4.5vw, 3.5rem)" }}>
          What you can expect before any build starts
        </h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-black/60 md:text-lg">
          We are a new company and we publish client work only with written permission. Until then, this is the start
          you can count on.
        </p>
      </Reveal>
      <ol className="border-t border-black/10">
        {FIRST_WEEKS.map((item, i) => (
          <Reveal key={item} delay={i * 0.06}>
            <li className="flex gap-6 border-b border-black/10 py-6">
              <span className="text-xs tracking-widest" style={{ color: ACCENT }}>
                {pad(i + 1)}
              </span>
              <span className="text-base md:text-lg">{item}</span>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export function MedicalBillingBanner() {
  return (
    <Reveal>
      <div
        className="relative overflow-hidden rounded-3xl p-8 text-white md:p-16"
        style={{ background: `linear-gradient(135deg, ${ACCENT} 0%, #2a0670 100%)` }}
      >
        <p className="text-[10px] uppercase tracking-widest text-white/70 sm:text-xs md:text-sm">
          Separate Service Line · Early Access
        </p>
        <h2 className="mt-4 max-w-3xl uppercase leading-[0.95]" style={{ fontSize: "clamp(1.75rem, 4.5vw, 3.75rem)" }}>
          Revenue cycle support for healthcare providers
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
          Alongside software development, SoftDevSol is building a dedicated medical billing and revenue cycle
          management service for healthcare providers.
        </p>
        <Link
          href="/medical-billing-rcm"
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs uppercase tracking-widest text-black md:px-8 md:py-4 md:text-sm"
        >
          Learn About Medical Billing
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border-[40px] border-white/10"
        />
      </div>
    </Reveal>
  );
}

export function Faq({ items = FAQS.slice(0, 5) }: { items?: FaqItem[] }) {
  return (
    <div className="mt-12 border-t border-black/10 md:mt-16">
      {items.map((f, i) => (
        <Reveal key={f.q} delay={Math.min(i, 5) * 0.04}>
          <details className="group border-b border-black/10 py-6 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base uppercase tracking-wide md:text-xl">
              {f.q}
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-lg transition-transform group-open:rotate-45"
                style={{ borderColor: ACCENT, color: ACCENT }}
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-black/60">{f.a}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
