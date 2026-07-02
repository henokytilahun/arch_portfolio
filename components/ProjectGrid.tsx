"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type Project = {
  title: string;
  location: string;
  year: string;
  image: string;
  /* asymmetry controls */
  span: string;
  aspect: string;
  offset?: string;
};

const projects: Project[] = [
  {
    title: "Casa Lumen",
    location: "Kyoto, Japan",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1600&q=80&auto=format&fit=crop",
    span: "md:col-span-7",
    aspect: "aspect-[4/5]",
  },
  {
    title: "The Monolith Archive",
    location: "Copenhagen, Denmark",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1493397212122-2b85dda8106b?w=1600&q=80&auto=format&fit=crop",
    span: "md:col-span-5",
    aspect: "aspect-[3/4]",
    offset: "md:mt-40",
  },
  {
    title: "Halcyon Pavilion",
    location: "Lisbon, Portugal",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1600&q=80&auto=format&fit=crop",
    span: "md:col-span-5",
    aspect: "aspect-square",
    offset: "md:-mt-24",
  },
  {
    title: "Strata House",
    location: "Marrakech, Morocco",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80&auto=format&fit=crop",
    span: "md:col-span-7",
    aspect: "aspect-[16/10]",
    offset: "md:mt-24",
  },
  {
    title: "Veil Gallery",
    location: "Seoul, South Korea",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=1600&q=80&auto=format&fit=crop",
    span: "md:col-span-6",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Terra Firma Chapel",
    location: "Oaxaca, Mexico",
    year: "2022",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80&auto=format&fit=crop",
    span: "md:col-span-6",
    aspect: "aspect-[4/5]",
    offset: "md:mt-48",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.2, ease }}
      className={`group ${project.span} ${project.offset ?? ""}`}
    >
      <a href="#work" className="block" aria-label={`${project.title}, ${project.location}, ${project.year}`}>
        <div className={`relative overflow-hidden bg-plaster ${project.aspect}`}>
          <Image
            src={project.image}
            alt={`${project.title} — ${project.location}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-all duration-[1.2s] ease-out group-hover:scale-[1.03] group-hover:brightness-[0.55]"
          />
          {/* Hover reveal */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
            <p className="text-[10px] uppercase tracking-[0.28em] text-alabaster/70">
              {project.location} &mdash; {project.year}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-light text-alabaster md:text-4xl">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Static editorial caption */}
        <figcaption className="mt-4 flex items-baseline justify-between border-t border-concrete pt-3">
          <span className="text-[10px] tracking-[0.28em] text-stone">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-serif text-lg font-normal italic text-charcoal">
            {project.title}
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] text-stone">
            {project.year}
          </span>
        </figcaption>
      </a>
    </motion.figure>
  );
}

export default function ProjectGrid() {
  return (
    <section id="work" className="px-6 py-32 md:px-16 md:py-48">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
        className="mb-20 flex items-baseline justify-between border-t border-concrete pt-6 md:mb-32"
      >
        <span className="text-[11px] uppercase tracking-[0.28em] text-stone">
          01 &mdash; Selected Works
        </span>
        <h2 className="font-serif text-4xl font-light text-ink md:text-6xl">
          Built <span className="italic">&amp;</span> Imagined
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-x-10 gap-y-24 md:grid-cols-12 md:gap-y-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
