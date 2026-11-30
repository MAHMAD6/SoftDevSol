import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import { Faq, Section, SectionHeading } from "@/components/Sections";
import { FAQS } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about working with SoftDevSol: cost, timelines, ownership, technology and support.",
};

const CATEGORIES = Array.from(new Set(FAQS.map((f) => f.category)));

export default function FaqsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <main>
        <PageHeader
          eyebrow="FAQs"
          words={["Questions", "Answered"]}
          intro="Everything you might want to know before starting a project with us. Can't find your answer? Just ask."
        />
        {CATEGORIES.map((cat, i) => (
          <Section key={cat} className={i > 0 ? "!pt-0 !border-t-0" : ""}>
            <SectionHeading eyebrow={String(i + 1).padStart(2, "0")} title={cat} />
            <Faq items={FAQS.filter((f) => f.category === cat)} />
          </Section>
        ))}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </main>
      <SiteFooter />
    </>
  );
}
