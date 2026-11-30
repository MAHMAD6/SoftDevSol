import type { Metadata } from "next";
import { Gauge, Handshake, Layers, Eye } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { ProcessSteps, Section, SectionHeading } from "@/components/Sections";
import { STATS } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export const metadata: Metadata = {
  title: "About",
  description: "Meet SoftDevSol, a team of engineers and designers who build software that lasts.",
};

const VALUES = [
  {
    icon: Eye,
    title: "Radical Transparency",
    text: "Weekly demos, shared boards and honest estimates. You always know where your project stands.",
  },
  {
    icon: Layers,
    title: "Craft Over Shortcuts",
    text: "Clean architecture, tests and documentation, so your product is easy to grow long after launch.",
  },
  {
    icon: Gauge,
    title: "Speed With Purpose",
    text: "We ship small, ship often and measure results, focusing effort where it moves the needle.",
  },
  {
    icon: Handshake,
    title: "True Partnership",
    text: "We act as an extension of your team, invested in your outcomes rather than just the scope.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteNav />
      <main>
        <PageHeader
          eyebrow="About SoftDevSol"
          words={["Engineers", "Who Care"]}
          intro="SoftDevSol is a software development agency of engineers, designers and product thinkers. We partner with startups and established businesses to turn ideas into reliable, well-crafted software, and we stay to help it grow."
        />

        <Section>
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <Reveal>
              <p className="flex items-center gap-2 text-[10px] uppercase tracking-widest sm:text-xs md:text-sm">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ACCENT }} />
                Our Story
              </p>
              <h2 className="mt-4 uppercase leading-[0.95]" style={{ fontSize: "clamp(1.75rem, 4vw, 3.25rem)" }}>
                Built by developers, for people with big ideas
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-5 text-base leading-relaxed text-black/70 md:text-lg">
              <p>
                SoftDevSol started with a simple belief: great software comes from small, senior teams who
                understand the business problem as well as the code.
              </p>
              <p>
                Today we design and build web platforms, mobile apps and cloud systems for companies across
                fintech, healthcare, logistics and SaaS. Every project gets a dedicated team, a clear roadmap and
                direct access to the people writing your code.
              </p>
              <p>
                Whether you&apos;re validating an MVP or modernising a platform used by thousands, we bring the
                same care: thoughtful design, robust engineering and honest communication.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-black/10 pt-10 md:mt-24">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <p className="leading-none" style={{ fontSize: "clamp(1.75rem, 6vw, 4.5rem)" }}>
                  <span style={{ color: ACCENT, fontSize: "0.5em", verticalAlign: "top" }}>+</span>
                  {s.value}
                </p>
                <p className="mt-2 whitespace-pre-line text-[10px] uppercase leading-tight tracking-widest sm:text-xs md:text-sm">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="Our Values" title="What you can count on" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={(i % 2) * 0.08}>
                  <div className="h-full rounded-2xl border border-black/10 p-6 md:p-8">
                    <Icon size={24} style={{ color: ACCENT }} />
                    <h3 className="mt-6 text-lg uppercase tracking-wide md:text-xl">{v.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-black/60 md:text-base">{v.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="How We Work" title="From idea to launch, step by step" />
          <ProcessSteps />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
