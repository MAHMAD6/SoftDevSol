import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { Faq, ProcessSteps, ProjectCard, Section, SectionHeading } from "@/components/Sections";
import { PROJECTS, SERVICE_DETAILS, SERVICES } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

export default function ServicePage({ params }: Props) {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) notFound();
  const details = SERVICE_DETAILS[service.slug];
  const related = PROJECTS.filter((p) => p.services.includes(service.title)).slice(0, 2);
  const others = SERVICES.filter((s) => s.slug !== service.slug);
  const Icon = service.icon;
  const words = service.title.split(" ");
  const heading = words.length > 2 ? [words.slice(0, -1).join(" "), words[words.length - 1]] : words;

  return (
    <>
      <main>
        <PageHeader
          eyebrow="Service"
          words={heading}
          intro={service.summary}
          back={{ href: "/services", label: "All Services" }}
        />

        <Section>
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <Reveal>
              <span
                className="flex h-14 w-14 items-center justify-center rounded-full"
                style={{ backgroundColor: `${ACCENT}14`, color: ACCENT }}
              >
                <Icon size={26} />
              </span>
              <p className="mt-8 text-lg leading-relaxed text-black/70 md:text-xl">{details.intro}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {service.points.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-black/15 px-4 py-2 text-xs uppercase tracking-widest"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="flex items-center gap-2 text-[10px] uppercase tracking-widest sm:text-xs md:text-sm">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ACCENT }} />
                What You Get
              </p>
              <ul className="mt-6 border-t border-black/10">
                {details.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-4 border-b border-black/10 py-4 text-base uppercase tracking-wide md:text-lg">
                    <Check size={18} style={{ color: ACCENT }} />
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="Process" title="How we deliver" />
          <ProcessSteps />
        </Section>

        {related.length > 0 && (
          <Section>
            <SectionHeading eyebrow="Related Work" title={`${service.title} in action`} action={{ label: "All Work", href: "/work" }} />
            <div className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2">
              {related.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </Section>
        )}

        <Section>
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <Faq />
        </Section>

        <Section>
          <SectionHeading eyebrow="Explore More" title="Other services" />
          <div className="mt-10 flex flex-wrap gap-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-full border border-black/15 px-5 py-3 text-xs uppercase tracking-widest transition-colors hover:border-black md:text-sm"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
