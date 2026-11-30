import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import {
  AudienceCards,
  Eyebrow,
  MedicalBillingBanner,
  Section,
  SectionHeading,
  TechMarquee,
  WhyCards,
} from "@/components/Sections";
import { STATS } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export const metadata: Metadata = {
  title: "About Us",
  description: "SoftDevSol is a software partner that designs, builds and supports custom software for teams worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="About SoftDevSol"
          words={["About", "Us"]}
          intro="Practical software, global delivery. We are a new, focused team with the process of a larger partner."
        />

        <Section>
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <Reveal>
              <Eyebrow>Our Story</Eyebrow>
              <h2 className="mt-4 uppercase leading-[0.95]" style={{ fontSize: "clamp(1.75rem, 4vw, 3.25rem)" }}>
                Turning business requirements into reliable software
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-5 text-base leading-relaxed text-black/70 md:text-lg">
              <p>
                SoftDevSol designs, builds and supports custom software, web and mobile applications, integrations and
                AI automation for startups, growing businesses and enterprise teams around the world.
              </p>
              <p>
                We started SoftDevSol because too many businesses get stuck between expensive agencies and
                unreliable freelancers. Our answer is a focused, senior-led team that works with the structure,
                transparency and care of a much larger partner.
              </p>
              <p>
                We are a new company, so we let our process speak first: honest estimates, weekly demos, code you
                own and support after launch. Client work is published only with written permission.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-black/10 pt-10 md:mt-24">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <p className="leading-none" style={{ fontSize: "clamp(1.75rem, 6vw, 4.5rem)" }}>
                  {s.value}
                  <span style={{ color: ACCENT, fontSize: "0.5em", verticalAlign: "top" }}>{s.suffix}</span>
                </p>
                <p className="mt-2 whitespace-pre-line text-[10px] uppercase leading-tight tracking-widest sm:text-xs md:text-sm">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </Section>

        <TechMarquee />

        <Section>
          <SectionHeading eyebrow="Our Values" title="Senior-led delivery. Transparent engagement. Secure by default." />
          <WhyCards />
        </Section>

        <Section>
          <SectionHeading eyebrow="Who We Serve" title="Built for businesses at every stage" />
          <AudienceCards />
        </Section>

        <Section>
          <MedicalBillingBanner />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
