import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { FirstTwoWeeks, Section, SectionHeading, TechMarquee } from "@/components/Sections";
import { SOLUTIONS } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "The kinds of software SoftDevSol builds: customer portals, dashboards, booking systems, field apps, integrations and AI automation.",
};

const GRADIENTS = [
  "linear-gradient(135deg, #5E0ED7, #A78BFA)",
  "linear-gradient(135deg, #1E1B4B, #5E0ED7)",
  "linear-gradient(135deg, #5E0ED7, #EC4899)",
  "linear-gradient(135deg, #0EA5E9, #5E0ED7)",
  "linear-gradient(135deg, #111827, #4C1D95)",
  "linear-gradient(135deg, #7C3AED, #F472B6)",
];

export default function PortfolioPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Portfolio"
          words={["What We", "Build"]}
          intro="We publish client work only with written permission. Here are the kinds of solutions we design and deliver."
        />

        <Section>
          <SectionHeading
            eyebrow="Solutions"
            title="Software we design and deliver"
            text="Case studies will appear here as clients approve them. In the meantime, these are the solutions we are set up to build, and we are happy to walk you through our approach to any of them."
          />
          <div className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <article>
                  <div
                    className="flex aspect-[4/3] items-end rounded-2xl p-6"
                    style={{ background: GRADIENTS[i % GRADIENTS.length] }}
                  >
                    <span className="text-xs uppercase tracking-widest text-white/80">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg uppercase tracking-wide md:text-xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-black/60 md:text-base">{s.text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest"
                        style={{ borderColor: `${ACCENT}40`, color: ACCENT }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <TechMarquee />

        <Section>
          <FirstTwoWeeks />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
