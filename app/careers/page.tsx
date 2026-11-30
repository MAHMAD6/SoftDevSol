import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Sections";
import { JOBS, PERKS } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join SoftDevSol. Open roles for engineers and designers who love building great software.",
};

const CAREERS_EMAIL = "careers@softdevsol.com";

export default function CareersPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Careers"
          words={["Build With", "Us"]}
          intro="We're a small, senior team that values craft, ownership and kindness. Come do the best work of your career."
        />

        <Section>
          <SectionHeading eyebrow="Open Roles" title={`${JOBS.length} positions open now`} />
          <ul className="mt-12 border-t border-black/10 md:mt-16">
            {JOBS.map((job, i) => (
              <Reveal key={job.slug} delay={i * 0.05}>
                <li>
                  <a
                    href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                    className="group grid gap-3 border-b border-black/10 py-8 md:grid-cols-[2fr_3fr_auto] md:items-center md:gap-8"
                  >
                    <div>
                      <h3 className="text-lg uppercase tracking-wide md:text-2xl">{job.title}</h3>
                      <p className="mt-2 text-xs uppercase tracking-widest text-black/50">
                        {job.type} · {job.location}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-black/60 md:text-base">{job.summary}</p>
                    <span
                      className="flex items-center gap-1 text-sm uppercase tracking-widest"
                      style={{ color: ACCENT }}
                    >
                      Apply
                      <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>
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
          <Reveal className="flex flex-col items-start gap-6 uppercase">
            <p className="text-[10px] tracking-widest text-black/60 sm:text-xs md:text-sm">Don&apos;t see your role?</p>
            <a
              href={`mailto:${CAREERS_EMAIL}`}
              className="group inline-flex items-end gap-2 leading-[0.95]"
              style={{ fontSize: "clamp(1.75rem, 5vw, 4rem)", color: ACCENT }}
            >
              Send Us Your CV
              <ArrowUpRight className="mb-[0.1em] h-[0.6em] w-[0.6em] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
