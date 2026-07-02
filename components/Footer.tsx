"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Footer() {
  return (
    <footer id="contact" className="px-6 pb-10 md:px-16">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
      >
        {/* Closing statement */}
        <div className="border-t border-concrete py-24 md:py-32">
          <p className="text-[11px] uppercase tracking-[0.28em] text-stone">
            03 &mdash; Contact
          </p>
          <a
            href="mailto:studio@sterlingfitzgerald.com"
            className="group mt-8 inline-flex items-baseline gap-3 font-serif text-4xl font-light text-ink transition-colors hover:text-stone md:text-6xl"
          >
            Let&rsquo;s build something <span className="italic">quiet.</span>
            <ArrowUpRight
              size={28}
              strokeWidth={1}
              className="self-center transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-6 border-t border-concrete pt-8 text-[11px] uppercase tracking-[0.28em] text-stone sm:flex-row sm:items-center sm:justify-between">
          <a
            href="mailto:studio@sterlingfitzgerald.com"
            className="inline-flex items-center gap-3 transition-colors hover:text-charcoal"
          >
            <Mail size={13} strokeWidth={1.25} />
            studio@sterlingfitzgerald.com
          </a>

          <a
            href="https://www.linkedin.com/in/sterlingfitzgerald"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 transition-colors hover:text-charcoal"
          >
            LinkedIn
            <ArrowUpRight size={13} strokeWidth={1.25} />
          </a>

          <span className="inline-flex items-center gap-3">
            <MapPin size={13} strokeWidth={1.25} />
            Syracuse, New York
          </span>

          <span className="normal-case tracking-normal text-concrete-dark">
            &copy; 2026 Sterling Fitzgerald
          </span>
        </div>
      </motion.div>
    </footer>
  );
}
