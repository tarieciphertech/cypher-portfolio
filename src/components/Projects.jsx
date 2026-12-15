import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "../data/profile";
import SectionTitle from "./SectionTitle";

function ProjectPreview({ project }) {
  const [fallback, setFallback] = useState(false);
  const previewUrl = project.previewImage || (project.liveUrl
    ? `https://image.thum.io/get/width/1200/crop/720/maxAge/24/noanimate/${project.liveUrl}`
    : project.image);

  return (
    <div className="relative -mx-6 -mt-6 mb-6 aspect-[16/10] overflow-hidden rounded-t-[1.35rem] bg-[#0b0b12]">
      <img
        src={fallback ? project.image : previewUrl}
        alt={`${project.title} live website preview`}
        loading="lazy"
        onError={() => { if (!fallback) setFallback(true); }}
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045] group-active:scale-[1.025]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080611] via-[#080611]/5 to-black/10" />
      <div className="absolute left-4 top-4 flex items-center gap-2 border-l border-white/35 bg-black/35 py-1 pl-3 pr-2 backdrop-blur-md">
        {project.liveUrl ? (
          <>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/90">Live-site preview</span>
          </>
        ) : (
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75">In development</span>
        )}
      </div>
      <span className="absolute bottom-4 right-4 font-mono text-[10px] tracking-[0.2em] text-white/70">
        {String(project.index).padStart(2, "0")} / 0{projects.length}
      </span>
    </div>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="relative overflow-hidden px-6 py-28">
      <div className="pointer-events-none absolute -left-48 top-1/4 h-96 w-96 rounded-full bg-cyan-500/[0.055] blur-[130px]" />
      <div className="pointer-events-none absolute -right-48 bottom-0 h-96 w-96 rounded-full bg-violet-500/[0.07] blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle label="Selected Work" title="Real products. Live experiences. Built to solve problems." />
        <div className="mb-10 flex flex-col gap-3 border-b border-white/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl text-sm leading-7 text-gray-400">
            Explore working websites and platforms. Live projects use fresh visual captures from their published URLs, so the showcase reflects the actual products rather than generic stock imagery.
          </p>
          <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/80">Selected work · 2024—26</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={reduceMotion ? "" : "project-float"}
              style={{ animationDelay: reduceMotion ? undefined : `${index * 0.65}s` }}
            >
            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 38, scale: 0.975 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.68, delay: index * 0.075, ease: [0.19, 1, 0.22, 1] }}
              whileHover={reduceMotion ? undefined : { y: -8 }}
              whileTap={reduceMotion ? undefined : { scale: 0.985 }}
              className="group glass flex min-h-[510px] flex-col overflow-hidden rounded-[1.6rem] border border-white/[0.09] p-6 transition-colors duration-300 hover:border-cyan-300/35 hover:bg-white/[0.055] active:border-cyan-300/50"
            >
              <ProjectPreview project={{ ...project, index: index + 1 }} />
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.19em] text-cyan-300">{project.category}</span>
                <span className="text-[10px] text-gray-500">{project.status}</span>
              </div>
              <h3 className="mb-3 text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan-200 group-active:text-cyan-200">{project.title}</h3>
              <p className="flex-1 text-sm leading-7 text-gray-400">{project.desc}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.07] pt-4">
                {project.stack.map((item, stackIndex) => (
                  <span key={item} className="inline-flex items-center gap-2 text-[10px] tracking-wide text-gray-400">
                    {stackIndex > 0 && <span className="h-1 w-1 rounded-full bg-cyan-300/50" aria-hidden="true" />}
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 transition-colors hover:text-white active:text-cyan-200">
                    Explore live project <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="text-xs font-medium text-gray-500">Currently in development</span>
                )}
                {project.sourceUrl && (
                  <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="text-xs font-medium text-gray-500 transition-colors hover:text-white">
                    Source code ↗
                  </a>
                )}
              </div>
            </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
