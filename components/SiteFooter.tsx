import Link from "next/link";
import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import { ButtonLink } from "@/components/Sections";
import { COMPANY_LINKS, LEGAL_LINKS, SERVICES, SITE } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-black/10 px-5 pb-8 pt-20 uppercase sm:px-8 md:px-12 md:pb-12 md:pt-32">
      <Reveal>
        <p className="text-[10px] tracking-widest text-black/60 sm:text-xs md:text-sm">Have a project in mind?</p>
        <h2 className="mt-4 leading-[0.9]" style={{ fontSize: "clamp(2.25rem, 8vw, 7rem)" }}>
          Let&apos;s Talk.
        </h2>
        <p className="mt-6 max-w-xl text-base normal-case leading-relaxed tracking-normal text-black/60 md:text-lg">
          Tell us what you are building or the problem you need to solve. We will reply within 1 business day with
          next steps.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/contact-us">Book a Free Consultation</ButtonLink>
          <ButtonLink href="/contact-us#requirements" variant="outline">
            Send Us Your Requirements
          </ButtonLink>
        </div>
      </Reveal>

      <div className="mt-20 grid grid-cols-2 gap-10 text-xs tracking-widest md:mt-28 md:grid-cols-4 md:text-sm">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label="SoftDevSol home">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs normal-case tracking-normal text-black/60">
            Practical software, global delivery. Senior-led, transparent and secure by default.
          </p>
        </div>
        <div>
          <p className="text-black/40">Services</p>
          <ul className="mt-4 flex flex-col gap-3">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:opacity-60">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/medical-billing-rcm" className="hover:opacity-60">
                Medical Billing
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-black/40">Company</p>
          <ul className="mt-4 flex flex-col gap-3">
            {[...COMPANY_LINKS, { label: "Industries", href: "/industries" }, { label: "Portfolio", href: "/portfolio" }, { label: "FAQs", href: "/faqs" }].map(
              (l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:opacity-60">
                    {l.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
        <div>
          <p className="text-black/40">Get in touch</p>
          <ul className="mt-4 flex flex-col gap-3 normal-case tracking-normal">
            <li>
              <span className="block text-[10px] uppercase tracking-widest text-black/40">General</span>
              <a href={`mailto:${SITE.email}`} className="hover:opacity-60">
                {SITE.email}
              </a>
            </li>
            <li>
              <span className="block text-[10px] uppercase tracking-widest text-black/40">Medical billing</span>
              <a href={`mailto:${SITE.billingEmail}`} className="hover:opacity-60">
                {SITE.billingEmail}
              </a>
            </li>
            <li className="text-black/60">Remote · Worldwide</li>
          </ul>
        </div>
      </div>

      <div className="mt-16 flex flex-col justify-between gap-4 border-t border-black/10 pt-6 text-[10px] tracking-widest text-black/50 sm:flex-row sm:text-xs">
        <p>© {new Date().getFullYear()} SoftDevSol. All rights reserved.</p>
        <div className="flex flex-wrap gap-6">
          {LEGAL_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-black">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
