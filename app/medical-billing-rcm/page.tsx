import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { Eyebrow, NumberedCards, Section, SectionHeading } from "@/components/Sections";
import { MEDICAL_BILLING, SITE } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Medical Billing and Revenue Cycle Management",
  description:
    "SoftDevSol is building a dedicated medical billing and revenue cycle management service for healthcare providers. Join early access.",
};

const STEPS = [
  { title: "Assessment", text: "We review your current billing workflow, payer mix, denial patterns and A/R." },
  { title: "Onboarding", text: "Access, workflows and reporting are agreed and set up with your team." },
  { title: "Daily operations", text: "Eligibility, claims, posting and follow-up handled on an agreed schedule." },
  { title: "Reporting and review", text: "Monthly reports and reviews focused on collections and fewer denials." },
];

export default function MedicalBillingPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Separate Service Line · Early Access"
          words={["Medical", "Billing & RCM"]}
          intro="Revenue cycle support for healthcare providers: cleaner claims, fewer denials and faster payments, so your team can focus on patients."
        />

        <Section>
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <Reveal>
              <Eyebrow>Why We Are Building It</Eyebrow>
              <h2 className="mt-4 uppercase leading-[0.95]" style={{ fontSize: "clamp(1.75rem, 4vw, 3.25rem)" }}>
                Billing that keeps revenue moving
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-5 text-base leading-relaxed text-black/70 md:text-lg">
              <p>
                Alongside software development, SoftDevSol is building a dedicated medical billing and revenue cycle
                management service for healthcare providers.
              </p>
              <p>
                Our aim is simple: accurate claims the first time, consistent follow-up on what is outstanding, and
                clear reporting so you always know where your revenue stands.
              </p>
              <p>
                The service is in early access. We are speaking with a small number of providers to shape it around
                real needs before a wider launch.
              </p>
            </Reveal>
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="What We Cover" title="End-to-end revenue cycle support" />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
            {MEDICAL_BILLING.services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 0.06} className="bg-white">
                <div className="h-full p-6 md:p-8">
                  <Check size={20} style={{ color: ACCENT }} />
                  <h3 className="mt-6 text-base uppercase tracking-wide md:text-lg">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-black/60">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="How It Works" title="A clear, steady process" />
          <NumberedCards items={STEPS} cols={4} />
        </Section>

        <Section>
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <Reveal>
              <Eyebrow>Who It Is For</Eyebrow>
              <ul className="mt-6 border-t border-black/10">
                {MEDICAL_BILLING.who.map((w) => (
                  <li key={w} className="border-b border-black/10 py-4 text-lg uppercase tracking-wide md:text-xl">
                    {w}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <div
                className="flex h-full flex-col justify-between rounded-3xl p-8 text-white md:p-12"
                style={{ background: `linear-gradient(135deg, ${ACCENT} 0%, #2a0670 100%)` }}
              >
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/70 sm:text-xs">Early Access</p>
                <h3 className="mt-4 uppercase leading-tight" style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}>
                  Join the early access list
                </h3>
                <p className="mt-4 text-base leading-relaxed text-white/75">
                  Tell us about your practice and current billing setup. We will get back to you within one business
                  day.
                </p>
              </div>
              <a
                href={`mailto:${SITE.billingEmail}?subject=${encodeURIComponent("Medical billing early access")}`}
                className="group mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs uppercase tracking-widest text-black md:text-sm"
              >
                Email {SITE.billingEmail}
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              </div>
            </Reveal>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
