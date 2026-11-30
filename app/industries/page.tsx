import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { AudienceCards, Section, SectionHeading } from "@/components/Sections";
import { INDUSTRIES } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "SoftDevSol builds software for healthcare, finance, retail, logistics, education, professional services, real estate and manufacturing.",
};

export default function IndustriesPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Industries"
          words={["Industries", "We Serve"]}
          intro="Every industry has its own workflows, rules and data. We learn yours first, then build software that fits."
        />

        <Section>
          <SectionHeading eyebrow="Sectors" title="Where our software makes a difference" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
            {INDUSTRIES.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <Reveal key={ind.slug} delay={(i % 4) * 0.06}>
                  <article id={ind.slug} className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-black/10 p-6">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-full"
                      style={{ backgroundColor: `${ACCENT}14`, color: ACCENT }}
                    >
                      <Icon size={20} />
                    </span>
                    <h3 className="mt-6 text-lg uppercase tracking-wide">{ind.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-black/60">{ind.text}</p>
                    <ul className="mt-6 flex flex-col gap-2 border-t border-black/10 pt-5 text-xs uppercase tracking-wide">
                      {ind.solutions.map((s) => (
                        <li key={s} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="Who It Is For" title="Built for businesses at every stage" />
          <AudienceCards />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
