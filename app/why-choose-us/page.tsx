import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import { EngagementCards, FeatureCards, FirstTwoWeeks, Section, SectionHeading } from "@/components/Sections";
import { WHY, WHY_EXTRA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description: "A focused team with the process of a larger partner: senior-led, transparent, business-first and secure.",
};

export default function WhyChooseUsPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Why SoftDevSol"
          words={["Why", "Choose Us"]}
          intro="A focused team, with the process of a larger partner. Senior-led delivery, transparent engagement and security by default."
        />

        <Section>
          <SectionHeading eyebrow="Our Promise" title="What you can count on" />
          <FeatureCards items={WHY} />
        </Section>

        <Section>
          <SectionHeading eyebrow="How It Shows Up" title="In the day-to-day work" />
          <FeatureCards items={WHY_EXTRA} />
        </Section>

        <Section>
          <SectionHeading eyebrow="Engagement" title="Flexible ways to work together" />
          <EngagementCards />
        </Section>

        <Section>
          <FirstTwoWeeks />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
