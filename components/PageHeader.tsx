"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { HERO_VIDEO } from "@/lib/site";
import { ACCENT, EASE, fadeUp } from "@/lib/motion";

/**
 * Inner-page hero that mirrors the home hero: mirrored background video,
 * overlay nav, big clip-reveal heading bottom-left and small uppercase intro bottom-right.
 */
export default function PageHeader({
  eyebrow,
  words,
  intro,
  back,
  compact = false,
}: {
  eyebrow: string;
  words: string[];
  intro?: string;
  back?: { href: string; label: string };
  /** Smaller heading for long titles such as article names. */
  compact?: boolean;
}) {
  return (
    <header className="relative flex min-h-[85vh] flex-col overflow-hidden uppercase text-black md:min-h-screen">
      <video
        className="absolute inset-0 h-full w-full -scale-x-100 object-cover"
        src={HERO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <SiteNav overlay />

      {back && (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="relative z-10 px-5 pt-8 sm:px-8 md:px-12"
        >
          <Link
            href={back.href}
            className="inline-flex items-center gap-2 text-xs tracking-widest hover:opacity-60 md:text-sm"
          >
            <ArrowLeft size={16} /> {back.label}
          </Link>
        </motion.div>
      )}

      <div className="relative z-10 flex flex-1 flex-col justify-end gap-6 px-5 pb-8 sm:px-8 md:gap-12 md:px-12 md:pb-12">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="flex items-center gap-2 text-[10px] tracking-widest sm:text-xs md:text-sm"
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ACCENT }} />
          {eyebrow}
        </motion.p>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-4">
          <h1
            style={{
              fontSize: compact ? "clamp(2rem, 5.5vw, 5.5rem)" : "clamp(2.5rem, 9vw, 9rem)",
              lineHeight: compact ? 0.95 : 0.88,
              fontWeight: 600,
            }}
          >
            {words.map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.4 + i * 0.14, duration: 0.7, ease: EASE }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {intro && (
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={7}
              className="max-w-sm text-[10px] leading-relaxed tracking-widest sm:text-xs md:w-[320px] md:shrink-0 md:text-sm"
            >
              {intro}
            </motion.p>
          )}
        </div>
      </div>
    </header>
  );
}
