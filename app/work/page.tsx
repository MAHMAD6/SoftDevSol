import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import { Section, WorkGrid } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies from SoftDevSol: web platforms, mobile apps and cloud systems we've built.",
};

export default function WorkPage() {
  return (
    <>
      <SiteNav />
      <main>
        <PageHeader
          eyebrow="Our Work"
          words={["Selected", "Projects"]}
          intro="A look at some of the products we've designed, built and scaled with our clients."
        />
        <Section className="!pt-12 md:!pt-16">
          <WorkGrid />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
