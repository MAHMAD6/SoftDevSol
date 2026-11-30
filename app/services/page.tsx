import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import {
  EngagementCards,
  MedicalBillingBanner,
  ProcessSteps,
  Section,
  SectionHeading,
  ServicesGrid,
  TechMarquee,
} from "@/components/Sections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, web applications, mobile apps, APIs and integrations, AI and automation, and maintenance and support from SoftDevSol.",
};

export default function ServicesPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Services"
          words={["Software", "Services"]}
          intro="From a focused MVP to modernising core systems, we design, build and support software that fits how your business works."
        />
        <TechMarquee />

        <Section>
          <SectionHeading
            eyebrow="What We Do"
            title="Six ways we help you ship"
            text="Pick a single service or combine them. Every engagement is senior-led, transparent and secure by default."
          />
          <ServicesGrid detailed />
        </Section>

        <Section>
          <SectionHeading eyebrow="Engagement" title="Flexible ways to work together" />
          <EngagementCards />
        </Section>

        <Section>
          <SectionHeading
            eyebrow="How We Work"
            title="A simple path from idea to running software"
            action={{ label: "See Our Process", href: "/our-process" }}
          />
          <ProcessSteps />
        </Section>

        <Section>
          <MedicalBillingBanner />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
