import Hero from "@/components/Hero";
import SiteFooter from "@/components/SiteFooter";
import { ProcessSteps, Section, SectionHeading, ServicesGrid, WorkGrid } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Section>
          <SectionHeading
            eyebrow="What We Do"
            title="End-to-end software, from first sketch to scale"
            action={{ label: "All Services", href: "/services" }}
          />
          <ServicesGrid />
        </Section>

        <Section>
          <SectionHeading
            eyebrow="Selected Work"
            title="Products we've helped bring to life"
            action={{ label: "View All Work", href: "/work" }}
          />
          <WorkGrid limit={2} />
        </Section>

        <Section>
          <SectionHeading eyebrow="How We Work" title="A clear process with no surprises" />
          <ProcessSteps />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
