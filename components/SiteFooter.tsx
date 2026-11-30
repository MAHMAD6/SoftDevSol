import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import { LEGAL_LINKS, NAV_LINKS, SECONDARY_LINKS, SERVICES, SITE } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

export default function SiteFooter() {
  return (
    <footer className="border-t border-black/10 px-5 pb-8 pt-20 uppercase sm:px-8 md:px-12 md:pb-12 md:pt-32">
      <Reveal>
        <p className="text-[10px] tracking-widest text-black/60 sm:text-xs md:text-sm">Have a project in mind?</p>
        <Link
          href="/contact"
          className="group mt-4 inline-flex items-end gap-2 leading-[0.9]"
          style={{ fontSize: "clamp(2.25rem, 8vw, 7rem)", color: ACCENT }}
        >
          Let&apos;s Build It
          <ArrowUpRight
            className="mb-[0.1em] h-[0.6em] w-[0.6em] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            strokeWidth={2.5}
          />
        </Link>
      </Reveal>

      <div className="mt-16 grid grid-cols-2 gap-10 text-xs tracking-widest md:mt-24 md:grid-cols-4 md:text-sm">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs normal-case tracking-normal text-black/60">{SITE.description}</p>
        </div>
        <div>
          <p className="text-black/40">Company</p>
          <ul className="mt-4 flex flex-col gap-3">
            {[...NAV_LINKS, ...SECONDARY_LINKS].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:opacity-60">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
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
          </ul>
        </div>
        <div>
          <p className="text-black/40">Contact</p>
          <a href={`mailto:${SITE.email}`} className="mt-4 block normal-case hover:opacity-60">
            {SITE.email}
          </a>
        </div>
      </div>

      <div className="mt-16 flex flex-col justify-between gap-2 border-t border-black/10 pt-6 text-[10px] tracking-widest text-black/50 sm:flex-row sm:text-xs">
        <p>© {new Date().getFullYear()} SoftDevSol. All rights reserved.</p>
        <div className="flex gap-6">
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
