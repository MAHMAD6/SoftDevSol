"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { HERO_VIDEO, STATS } from "@/lib/site";
import { ACCENT, EASE, fadeUp } from "@/lib/motion";

const HEADING = ["Practical", "Software", "Worldwide"];

export default function Hero() {
  return (
    <div
      className="relative flex min-h-screen flex-col overflow-hidden uppercase text-black"
      style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif", fontWeight: 600 }}
    >
      {/* Background video (mirrored so the shape sits on the right) */}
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

      {/* Stats */}
      <div className="relative z-10 flex flex-1 flex-col justify-center gap-6 px-5 py-8 sm:px-8 md:px-12 md:py-0">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="flex items-center gap-2 text-[10px] tracking-widest sm:text-xs md:text-sm"
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ACCENT }} />
          Software Partner · Worldwide
        </motion.p>
        <div className="flex gap-5 sm:gap-8 md:gap-10">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={i + 2}
              className="text-left"
            >
              <div className="leading-none" style={{ fontSize: "clamp(1.5rem, 5vw, 3.5rem)", fontWeight: 600 }}>
                <span className="text-black">{stat.value}</span>
                <span style={{ color: ACCENT, fontSize: "0.5em", verticalAlign: "top" }}>{stat.suffix}</span>
              </div>
              <p className="mt-1 whitespace-pre-line text-[10px] font-semibold uppercase leading-tight tracking-widest text-black sm:text-xs md:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom content */}
      <div className="relative z-10 flex flex-col gap-6 px-5 pb-8 sm:px-8 md:gap-12 md:px-12 md:pb-12">
        {/* Row A: tagline + CTA */}
        <div className="flex items-center justify-start gap-6 sm:gap-10 md:gap-16">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
            className="max-w-[130px] text-left text-[10px] font-semibold uppercase tracking-widest text-black sm:max-w-[160px] sm:text-xs md:max-w-xs md:text-sm"
          >
            Senior-Led Delivery
            <br />
            Transparent Engagement
            <br />
            Secure By Default
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={6}>
            <Link
              href="/contact-us"
              className="group flex items-center gap-1 whitespace-nowrap text-base uppercase tracking-wide sm:text-xl md:text-2xl"
              style={{ color: ACCENT, fontWeight: 600 }}
            >
              Free Consultation
              <ArrowUpRight className="h-[18px] w-[18px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[22px] sm:w-[22px]" />
            </Link>
          </motion.div>
        </div>

        {/* Row B: heading + description */}
        <div className="flex flex-row-reverse items-end justify-between gap-3 sm:gap-4">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={7}
            className="w-[120px] shrink-0 sm:w-[180px] md:w-[280px]"
          >
            <p className="text-right text-[9px] font-semibold uppercase tracking-widest text-black sm:text-xs md:text-left md:text-sm">
              Custom Software, Web And Mobile Apps, Integrations And AI Automation For Teams Around The World
            </p>
          </motion.div>

          <h1
            className="text-left uppercase text-black"
            style={{ fontSize: "clamp(2rem, 9vw, 9rem)", lineHeight: 0.88, fontWeight: 600 }}
          >
            <span className="sr-only">SoftDevSol: </span>
            {HEADING.map((word, i) => (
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
        </div>
      </div>
    </div>
  );
}
