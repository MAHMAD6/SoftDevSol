import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import { EngagementCards, Faq, FirstTwoWeeks, ProcessSteps, Section, SectionHeading } from "@/components/Sections";
import { FAQS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Process",
  description: "How SoftDevSol delivers software: discover, plan and design, build and test, launch, support and improve.",
};

export default function OurProcessPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Our Process"
          words={["How We", "Work"]}
          intro="A simple path from idea to running software, with clear decisions, weekly demos and no surprises."
        />

        <Section>
          <SectionHeading
            eyebrow="Five Steps"
            title="A simple path from idea to running software"
            text="Every project follows the same proven rhythm, scaled to your size and timeline."
          />
          <ProcessSteps detailed />
        </Section>

        <Section>
          <FirstTwoWeeks />
        </Section>

        <Section>
          <SectionHeading eyebrow="Engagement" title="Flexible ways to work together" />
          <EngagementCards />
        </Section>

        <Section>
          <SectionHeading eyebrow="FAQs" title="About working together" action={{ label: "All FAQs", href: "/faqs" }} />
          <Faq items={FAQS.filter((f) => f.category === "Working together" || f.category === "After launch")} />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
