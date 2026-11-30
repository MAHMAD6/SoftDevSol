import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { FAQS, PROCESS, PROJECTS, SERVICES, TESTIMONIALS, type Project } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: { label: string; href: string };
}) {
  return (
    <Reveal className="flex flex-col justify-between gap-6 uppercase md:flex-row md:items-end">
      <div>
        <p className="flex items-center gap-2 text-[10px] tracking-widest sm:text-xs md:text-sm">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ACCENT }} />
          {eyebrow}
        </p>
        <h2 className="mt-4 max-w-3xl leading-[0.95]" style={{ fontSize: "clamp(1.75rem, 5vw, 4rem)" }}>
          {title}
        </h2>
      </div>
      {action && (
        <Link
          href={action.href}
          className="group flex items-center gap-1 whitespace-nowrap text-sm tracking-wide md:text-base"
          style={{ color: ACCENT }}
        >
          {action.label}
          <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </Reveal>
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
              id={s.slug}
              className="group flex h-full scroll-mt-28 flex-col p-6 transition-colors hover:bg-black/[0.02] md:p-8"
            >
              <div className="flex items-center justify-between">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${ACCENT}14`, color: ACCENT }}
                >
                  <Icon size={20} />
                </span>
                <span className="flex items-center gap-2 text-xs tracking-widest text-black/40">
                  {String(i + 1).padStart(2, "0")}
                  <ArrowUpRight
                    size={16}
                    className="text-black transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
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
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={(index % 2) * 0.1}>
      <Link href={`/work/${project.slug}`} className="group block">
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient}`}
        >
          <span
            className="absolute inset-0 flex items-center justify-center uppercase text-white/90 transition-transform duration-700 group-hover:scale-105"
            style={{ fontSize: "clamp(2rem, 6vw, 4.5rem)" }}
          >
            {project.name}
          </span>
          <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:rotate-45">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4 uppercase">
          <div>
            <h3 className="text-lg tracking-wide md:text-xl">{project.name}</h3>
            <p className="mt-1 text-sm normal-case text-black/60">{project.summary}</p>
          </div>
          <p className="whitespace-nowrap text-xs tracking-widest text-black/50">
            {project.industry} · {project.year}
          </p>
        </div>
      </Link>
    </Reveal>
  );
}

export function WorkGrid({ limit }: { limit?: number }) {
  const items = limit ? PROJECTS.slice(0, limit) : PROJECTS;
  return (
    <div className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2">
      {items.map((p, i) => (
        <ProjectCard key={p.slug} project={p} index={i} />
      ))}
    </div>
  );
}

export function ProcessSteps() {
  return (
    <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
      {PROCESS.map((step, i) => (
        <Reveal key={step.title} delay={i * 0.08}>
          <li className="border-t-2 pt-6" style={{ borderColor: i === 0 ? ACCENT : "rgba(0,0,0,0.1)" }}>
            <span className="text-xs tracking-widest" style={{ color: ACCENT }}>
              Step {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-xl uppercase tracking-wide">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-black/60 md:text-base">{step.text}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export function Testimonials() {
  return (
    <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3">
      {TESTIMONIALS.map((t, i) => (
        <Reveal key={t.role + t.company} delay={i * 0.08}>
          <figure className="flex h-full flex-col justify-between rounded-2xl border border-black/10 p-6 md:p-8">
            <blockquote className="text-base leading-relaxed md:text-lg">
              <span className="mb-4 block text-4xl leading-none" style={{ color: ACCENT }}>
                &ldquo;
              </span>
              {t.quote}
            </blockquote>
            <figcaption className="mt-8 text-xs uppercase tracking-widest text-black/50">
              {t.role} · {t.company}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

export function Faq() {
  return (
    <div className="mt-12 border-t border-black/10 md:mt-16">
      {FAQS.map((f, i) => (
        <Reveal key={f.q} delay={i * 0.05}>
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

export function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`border-t border-black/10 px-5 py-20 sm:px-8 md:px-12 md:py-32 ${className}`}>
      {children}
    </section>
  );
}
