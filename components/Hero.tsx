"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative flex h-svh flex-col justify-between px-6 py-8 md:px-16 md:py-10">
      {/* Top bar */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease }}
        className="flex items-baseline justify-between text-[11px] uppercase tracking-[0.28em] text-stone"
      >
        <span className="text-charcoal">SF — Studio</span>
        <nav className="hidden gap-10 sm:flex">
          <a href="#work" className="transition-colors hover:text-charcoal">
            Work
          </a>
          <a href="#about" className="transition-colors hover:text-charcoal">
            About
          </a>
          <a href="#contact" className="transition-colors hover:text-charcoal">
            Contact
          </a>
        </nav>
        <span>Portfolio, 2026</span>
      </motion.header>

      {/* Name + title */}
      <div className="flex flex-col items-start">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.5, ease }}
          className="mb-6 text-[11px] uppercase tracking-[0.28em] text-stone"
        >
          Architect &amp; Spatial Designer
        </motion.p>

        <h1 className="font-serif text-[15vw] leading-[0.9] font-light text-ink sm:text-[12vw] md:text-[10vw]">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.15, ease }}
            className="block"
          >
            Sterling
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.35, ease }}
            className="block italic"
          >
            Fitzgerald
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.9, ease }}
          className="mt-10 max-w-md text-sm leading-relaxed text-stone"
        >
          Buildings as quiet instruments — shaping light, silence, and the
          slow passage of time. Selected works, 2022&ndash;2025.
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.4, ease }}
        className="group flex items-center gap-4 self-start text-[11px] uppercase tracking-[0.28em] text-stone transition-colors hover:text-charcoal"
        aria-label="Scroll to selected works"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="flex"
        >
          <ArrowDown size={14} strokeWidth={1.25} />
        </motion.span>
        Scroll
        <span className="block h-px w-16 bg-concrete-dark transition-all duration-700 group-hover:w-24 group-hover:bg-charcoal" />
      </motion.a>
    </section>
  );
}
