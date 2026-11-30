import Hero from "@/components/Hero";
import SiteFooter from "@/components/SiteFooter";
import {
  AudienceCards,
  EngagementCards,
  Faq,
  FirstTwoWeeks,
  MedicalBillingBanner,
  ProcessSteps,
  Section,
  SectionHeading,
  ServicesGrid,
  TechMarquee,
  WhyCards,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <TechMarquee />

        <Section>
          <SectionHeading
            eyebrow="What We Do"
            title="Software that fits the work"
            text="Whether you are launching a new product, replacing spreadsheets with a proper system, or connecting tools that do not talk to each other, SoftDevSol turns business requirements into reliable, maintainable software."
            action={{ label: "View All Services", href: "/services" }}
          />
          <ServicesGrid />
        </Section>

        <Section>
          <SectionHeading
            eyebrow="Who It Is For"
            title="Built for businesses at every stage"
            action={{ label: "See Industries", href: "/industries" }}
          />
          <AudienceCards />
        </Section>

        <Section>
          <SectionHeading
            eyebrow="Why SoftDevSol"
            title="A focused team, with the process of a larger partner"
            action={{ label: "Why Choose Us", href: "/why-choose-us" }}
          />
          <WhyCards />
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
          <SectionHeading eyebrow="Engagement" title="Flexible ways to work together" />
          <EngagementCards />
        </Section>

        <Section>
          <MedicalBillingBanner />
        </Section>

        <Section>
          <FirstTwoWeeks />
        </Section>

        <Section>
          <SectionHeading eyebrow="FAQs" title="Questions, answered" action={{ label: "All FAQs", href: "/faqs" }} />
          <Faq />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
