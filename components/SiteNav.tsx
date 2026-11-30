"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Logo from "@/components/Logo";
import { COMPANY_LINKS, NAV_LINKS } from "@/lib/site";
import { ACCENT, EASE, fadeDown } from "@/lib/motion";

export default function SiteNav({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll and close on Escape while the menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav
        className={`z-40 flex items-center justify-between px-5 pt-5 uppercase sm:px-8 md:px-12 md:pt-6 ${
          overlay ? "relative" : "sticky top-0 bg-white/85 pb-5 backdrop-blur-md md:pb-6"
        }`}
      >
        <motion.div variants={fadeDown} initial="hidden" animate="visible" custom={0}>
          <Link href="/" aria-label="SoftDevSol home">
            <Logo />
          </Link>
        </motion.div>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link, i) => (
            <motion.li key={link.href} variants={fadeDown} initial="hidden" animate="visible" custom={i + 1}>
              <Link
                href={link.href}
                className="text-sm font-semibold uppercase tracking-widest text-black transition-opacity hover:opacity-60"
                style={isActive(link.href) ? { color: ACCENT } : undefined}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>

        <motion.button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          variants={fadeDown}
          initial="hidden"
          animate="visible"
          custom={5}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-full bg-black"
        >
          <span className="h-0.5 w-4 bg-white" />
          <span className="h-0.5 w-4 bg-white" />
          <span className="h-0.5 w-4 bg-white" />
        </motion.button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white px-5 pb-8 pt-5 uppercase sm:px-8 md:px-12 md:pb-12 md:pt-6"
          >
            <div className="flex items-center justify-between">
              <Link href="/" aria-label="SoftDevSol home" onClick={() => setOpen(false)}>
                <Logo />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white"
              >
                <X size={18} />
              </button>
            </div>

            <ul className="mt-12 flex flex-col gap-6 md:mt-16 md:gap-8">
              {[{ label: "Home", href: "/" }, ...NAV_LINKS].map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: EASE }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-2xl font-semibold uppercase tracking-widest text-black sm:text-3xl"
                    style={pathname === link.href ? { color: ACCENT } : undefined}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-sm uppercase tracking-widest text-black/60 hover:text-black"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/contact-us"
              onClick={() => setOpen(false)}
              className="mt-auto flex items-center gap-1 pt-10 text-lg uppercase tracking-wide sm:text-xl"
              style={{ color: ACCENT, fontWeight: 600 }}
            >
              Book a Free Consultation
              <ArrowUpRight size={22} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
