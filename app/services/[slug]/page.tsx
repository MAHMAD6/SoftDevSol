import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { Eyebrow, Faq, ProcessSteps, Section, SectionHeading, WhyCards } from "@/components/Sections";
import { FAQS, SERVICES } from "@/lib/site";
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
  const others = SERVICES.filter((s) => s.slug !== service.slug);
  const Icon = service.icon;
  const words = service.title.split(" ");
  const heading = words.length > 1 ? [words.slice(0, -1).join(" "), words[words.length - 1]] : words;
  const faqs = FAQS.filter((f) => ["Cost and timeline", "Working together"].includes(f.category)).slice(0, 4);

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
              <p className="mt-8 text-lg leading-relaxed text-black/70 md:text-xl">{service.intro}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {service.points.map((p) => (
                  <span key={p} className="rounded-full border border-black/15 px-4 py-2 text-xs uppercase tracking-widest">
                    {p}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Eyebrow>What You Get</Eyebrow>
              <ul className="mt-6 border-t border-black/10">
                {service.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-4 border-b border-black/10 py-4 text-base uppercase tracking-wide md:text-lg"
                  >
                    <Check size={18} style={{ color: ACCENT }} className="shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="How We Deliver" title="A simple path from idea to running software" />
          <ProcessSteps />
        </Section>

        <Section>
          <SectionHeading eyebrow="Why SoftDevSol" title="A focused team, with the process of a larger partner" />
          <WhyCards />
        </Section>

        <Section>
          <SectionHeading eyebrow="FAQs" title="Common questions" action={{ label: "All FAQs", href: "/faqs" }} />
          <Faq items={faqs} />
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
