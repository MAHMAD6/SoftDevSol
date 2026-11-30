import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { ProcessSteps, Section, SectionHeading, ServicesGrid } from "@/components/Sections";
import { ACCENT } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, mobile apps, cloud & DevOps, UI/UX design, AI & data, and QA from SoftDevSol.",
};

const ENGAGEMENTS = [
  {
    title: "Fixed-Scope Project",
    text: "A defined product or feature with a clear timeline and budget. Ideal for MVPs and well-scoped builds.",
  },
  {
    title: "Dedicated Team",
    text: "A cross-functional squad that works as part of your company, scaling up or down as you need.",
  },
  {
    title: "Ongoing Support",
    text: "Maintenance, monitoring and continuous improvements for software that's already live.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <SiteNav />
      <main>
        <PageHeader
          eyebrow="Services"
          words={["What We", "Build"]}
          intro="From product strategy to cloud operations, we cover the full software lifecycle. Bring us a single challenge or the whole roadmap."
        />

        <Section>
          <SectionHeading eyebrow="Capabilities" title="Six ways we help you ship" />
          <ServicesGrid detailed />
        </Section>

        <Section>
          <SectionHeading eyebrow="Engagement Models" title="Work with us the way that fits" />
          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3">
            {ENGAGEMENTS.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-black/10 p-6 md:p-8">
                  <span className="text-xs uppercase tracking-widest" style={{ color: ACCENT }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-lg uppercase tracking-wide md:text-xl">{e.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-black/60 md:text-base">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="Process" title="How every project runs" />
          <ProcessSteps />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
