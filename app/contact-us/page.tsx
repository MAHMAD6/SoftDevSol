import type { Metadata } from "next";
import { Clock, FileText, Mail, Stethoscope } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { Faq, FirstTwoWeeks, Section, SectionHeading } from "@/components/Sections";
import { FAQS, SITE } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Book a free consultation or send your requirements to SoftDevSol. We reply within 1 business day.",
};

const INFO = [
  { icon: Mail, title: "General enquiries", text: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Stethoscope, title: "Medical billing", text: SITE.billingEmail, href: `mailto:${SITE.billingEmail}` },
  { icon: Clock, title: "Response time", text: "Within 1 business day" },
  { icon: FileText, title: "NDA", text: "Available on request before you share details" },
];

export default function ContactPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Contact Us"
          words={["Let's", "Talk"]}
          intro="Book a free consultation or send us your requirements. We will reply within 1 business day with next steps."
        />

        <section
          id="requirements"
          className="grid scroll-mt-8 gap-16 px-5 py-16 sm:px-8 md:grid-cols-[1fr_2fr] md:gap-20 md:px-12 md:py-24"
        >
          <Reveal className="flex flex-col gap-8">
            {INFO.map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${ACCENT}14`, color: ACCENT }}
                  >
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block text-[10px] uppercase tracking-widest text-black/50 sm:text-xs">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-base">{item.text}</span>
                  </span>
                </>
              );
              return item.href ? (
                <a key={item.title} href={item.href} className="flex items-center gap-4 hover:opacity-70">
                  {content}
                </a>
              ) : (
                <div key={item.title} className="flex items-center gap-4">
                  {content}
                </div>
              );
            })}
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </section>

        <Section>
          <FirstTwoWeeks />
        </Section>

        <Section>
          <SectionHeading eyebrow="FAQs" title="Before you reach out" action={{ label: "All FAQs", href: "/faqs" }} />
          <Faq items={FAQS.filter((f) => f.category === "Getting started" || f.category === "Cost and timeline")} />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
