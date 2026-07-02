"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const proficiencies = [
  { tool: "Rhinoceros 3D", discipline: "Form-finding & parametric massing" },
  { tool: "Revit", discipline: "BIM & construction documentation" },
  { tool: "AutoCAD", discipline: "Technical drawing & detailing" },
  { tool: "Grasshopper", discipline: "Computational design" },
  { tool: "V-Ray / Enscape", discipline: "Visualisation & light studies" },
  { tool: "Adobe Suite", discipline: "Editorial & presentation" },
];

export default function About() {
  return (
    <section id="about" className="px-6 py-32 md:px-16 md:py-48">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
        className="mb-20 border-t border-concrete pt-6 md:mb-32"
      >
        <span className="text-[11px] uppercase tracking-[0.28em] text-stone">
          02 &mdash; About
        </span>
      </motion.div>

      <div className="grid grid-cols-1 gap-20 md:grid-cols-2 md:gap-24">
        {/* Manifesto */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease }}
        >
          <h2 className="font-serif text-4xl font-light leading-[1.15] text-ink md:text-5xl">
            Architecture begins where the noise ends &mdash; in the
            <span className="italic"> pause </span>
            between wall and light.
          </h2>
          <div className="mt-10 max-w-md space-y-6 text-sm leading-[1.9] text-stone">
            <p>
              I practice a quiet architecture: buildings that defer to their
              landscape, materials left honest, and rooms proportioned to the
              rituals they hold. Ornament is replaced by shadow; spectacle by
              permanence.
            </p>
            <p>
              Each project starts from the ground it stands on &mdash; climate,
              memory, and craft &mdash; and is refined until nothing further can
              be removed. What remains should feel inevitable.
            </p>
          </div>
        </motion.div>

        {/* Proficiencies + CV */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, delay: 0.15, ease }}
          className="flex flex-col justify-between"
        >
          <div>
            <h3 className="mb-8 text-[11px] uppercase tracking-[0.28em] text-stone">
              Technical Proficiencies
            </h3>
            <ul>
              {proficiencies.map(({ tool, discipline }) => (
                <li
                  key={tool}
                  className="flex items-baseline justify-between gap-6 border-t border-concrete py-4 last:border-b"
                >
                  <span className="font-serif text-xl font-normal text-charcoal">
                    {tool}
                  </span>
                  <span className="text-right text-[11px] uppercase tracking-[0.18em] text-stone">
                    {discipline}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="/cv.pdf"
            download
            className="group mt-16 inline-flex w-fit items-center gap-4 border border-charcoal px-8 py-4 text-[11px] uppercase tracking-[0.28em] text-charcoal transition-colors duration-500 hover:bg-charcoal hover:text-alabaster"
          >
            Download CV
            <Download
              size={14}
              strokeWidth={1.25}
              className="transition-transform duration-500 group-hover:translate-y-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
