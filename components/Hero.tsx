"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { STATS } from "@/lib/site";
import { ACCENT, EASE, fadeUp } from "@/lib/motion";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4";

const HEADING = ["Software", "Built To", "Scale"];

export default function Hero() {
  return (
    <div
      className="relative flex min-h-screen flex-col overflow-hidden uppercase text-black"
      style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif", fontWeight: 600 }}
    >
      {/* Background video (mirrored so the shape sits on the right) */}
      <video
        className="absolute inset-0 h-full w-full -scale-x-100 object-cover"
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <SiteNav overlay />

      {/* Stats */}
      <div className="relative z-10 flex flex-1 items-center justify-start px-5 py-8 sm:px-8 md:px-12 md:py-0">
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
                <span style={{ color: ACCENT, fontSize: "0.5em", verticalAlign: "top" }}>+</span>
                <span className="text-black">{stat.value}</span>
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
            Engineering Bold
            <br />
            Products For
            <br />
            Ambitious Teams
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={6}>
            <Link
              href="/contact"
              className="group flex items-center gap-1 whitespace-nowrap text-base uppercase tracking-wide sm:text-xl md:text-2xl"
              style={{ color: ACCENT, fontWeight: 600 }}
            >
              Work With Us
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
              SoftDevSol Designs, Builds And Scales Web, Mobile And Cloud Software
            </p>
          </motion.div>

          <h1
            className="text-left uppercase text-black"
            style={{ fontSize: "clamp(2rem, 9vw, 9rem)", lineHeight: 0.88, fontWeight: 600 }}
          >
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
