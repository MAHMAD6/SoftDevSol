import type { Metadata } from "next";
import { Clock, Mail, MessageSquare } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { Faq, Section, SectionHeading } from "@/components/Sections";
import { SITE } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell SoftDevSol about your project. We reply within one business day.",
};

const INFO = [
  { icon: Mail, title: "Email", text: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Clock, title: "Response Time", text: "Within one business day" },
  { icon: MessageSquare, title: "Free Consultation", text: "30-minute call to scope your idea" },
];

export default function ContactPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Contact"
          words={["Start A", "Project"]}
          intro="Tell us what you're building. We'll review your brief and come back with next steps, a rough timeline and an estimate."
        />

        <section className="grid gap-16 border-t border-black/10 px-5 py-16 sm:px-8 md:grid-cols-[1fr_2fr] md:gap-20 md:px-12 md:py-24">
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
          <SectionHeading eyebrow="FAQ" title="Before you reach out" />
          <Faq />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
