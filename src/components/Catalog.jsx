"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";

function Reel({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: index * 0.05 }}
      className="group grid grid-cols-[60px_90px_1fr_160px] items-start gap-7 border-t border-static py-9 last:border-b max-md:grid-cols-[36px_60px_1fr]"
    >
      <div className="pt-1 font-mono text-sm text-bone-dim">
        {project.num}
      </div>

      <div
        className="relative flex h-[120px] w-[90px] items-center justify-center overflow-hidden border border-static text-center transition-[filter] duration-300 group-hover:contrast-125 group-hover:saturate-150 max-md:h-[84px] max-md:w-[60px]"
        style={{
          background:
            "linear-gradient(160deg, rgba(122,31,43,.35), rgba(43,95,95,.25)), repeating-linear-gradient(45deg, rgba(232,226,214,.04) 0 2px, transparent 2px 6px)",
        }}
      >
        <span className="font-mono text-[0.55em] tracking-wider text-bone-dim opacity-60">
          SIN
          <br />
          IMAGEN
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="font-display text-2xl text-bone transition-colors group-hover:text-blood-glow">
          {project.title}
        </div>
        <p className="max-w-[52ch] text-sm leading-relaxed text-bone-dim">
          {project.synopsis}
        </p>
        <div className="mt-1 flex flex-wrap gap-2.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-neon px-2 py-0.5 font-mono text-[0.65rem] tracking-wide text-neon-glow uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-end gap-2 text-right font-mono text-[0.7rem] tracking-wide text-bone-dim max-md:hidden">
        <span>
          {project.year} · {project.status}
        </span>
        <span className="text-blood-glow opacity-0 transition-opacity group-hover:opacity-100">
          ▶ ver ficha
        </span>
      </div>
    </motion.div>
  );
}

export default function Catalog() {
  return (
    <section className="px-[6vw] py-[8vw]">
      <div className="mb-10 flex items-center gap-4 font-mono text-xs tracking-[0.3em] text-bone-dim uppercase">
        cartelera — {projects.length} en exhibición
        <span className="h-px flex-1 bg-static" />
      </div>

      <div>
        {projects.map((project, i) => (
          <Reel key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
