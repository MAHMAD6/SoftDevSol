import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { NumberedCards, Section, SectionHeading, WhyCards } from "@/components/Sections";
import { PERKS, ROLES, SITE } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join SoftDevSol. We're building a senior-led team of engineers, designers and billing specialists.",
};

export default function CareersPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Careers"
          words={["Build With", "Us"]}
          intro="We're a new company building a senior-led team that values craft, ownership and honest communication."
        />

        <Section>
          <SectionHeading
            eyebrow="Who We Hire"
            title="Roles we are always interested in"
            text="We grow the team as projects grow. If you're great at one of these, introduce yourself and we'll keep in touch."
          />
          <NumberedCards items={ROLES} cols={4} />
        </Section>

        <Section>
          <SectionHeading eyebrow="Perks" title="Why you'll like it here" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
            {PERKS.map((perk, i) => (
              <Reveal key={perk} delay={(i % 3) * 0.06}>
                <div className="flex items-center gap-4 rounded-2xl border border-black/10 p-6 text-sm uppercase tracking-wide md:text-base">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${ACCENT}14`, color: ACCENT }}
                  >
                    <Check size={16} />
                  </span>
                  {perk}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="How We Work" title="Senior-led. Transparent. Secure by default." />
          <WhyCards />
        </Section>

        <Section>
          <Reveal className="flex flex-col items-start gap-6 uppercase">
            <p className="text-[10px] tracking-widest text-black/60 sm:text-xs md:text-sm">Interested?</p>
            <a
              href={`mailto:${SITE.careersEmail}?subject=${encodeURIComponent("Careers at SoftDevSol")}`}
              className="group inline-flex items-end gap-2 leading-[0.95]"
              style={{ fontSize: "clamp(1.75rem, 5vw, 4rem)", color: ACCENT }}
            >
              Send Us Your CV
              <ArrowUpRight className="mb-[0.1em] h-[0.6em] w-[0.6em] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <p className="text-sm normal-case text-black/60">{SITE.careersEmail}</p>
          </Reveal>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
