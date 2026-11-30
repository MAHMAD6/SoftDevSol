"use client";

import { motion } from "framer-motion";
import { ACCENT, EASE, fadeUp } from "@/lib/motion";

export default function PageHeader({
  eyebrow,
  words,
  intro,
}: {
  eyebrow: string;
  words: string[];
  intro?: string;
}) {
  return (
    <header className="px-5 pb-16 pt-12 uppercase sm:px-8 md:px-12 md:pb-24 md:pt-20">
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0}
        className="flex items-center gap-2 text-[10px] tracking-widest sm:text-xs md:text-sm"
      >
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ACCENT }} />
        {eyebrow}
      </motion.p>

      <h1 className="mt-6" style={{ fontSize: "clamp(2.5rem, 10vw, 8rem)", lineHeight: 0.88, fontWeight: 600 }}>
        {words.map((word, i) => (
          <span key={word} className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.15 + i * 0.14, duration: 0.7, ease: EASE }}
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
          custom={4}
          className="mt-10 max-w-2xl text-base normal-case leading-relaxed tracking-normal text-black/70 md:text-lg"
        >
          {intro}
        </motion.p>
      )}
    </header>
  );
}
