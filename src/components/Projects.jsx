import { motion, useReducedMotion } from "framer-motion";
import { projects } from "../data/profile";
import SectionTitle from "./SectionTitle";

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle label="Selected Work" title="Projects built to solve real problems." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 34, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.07, ease: [0.19, 1, 0.22, 1] }}
              whileHover={reduceMotion ? undefined : { y: -9, scale: 1.012 }}
              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              className="group glass rounded-3xl p-7 flex flex-col min-h-[390px] border-white/10 hover:border-cyan-400/30 transition-colors"
              key={project.title}
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="text-xs uppercase tracking-[0.2em] text-cyan-300">{project.category}</span>
                <span className="text-xs text-gray-500">{project.status}</span>
              </div>
              <div className="relative -mx-7 -mt-7 mb-7 h-48 overflow-hidden rounded-t-[2rem] bg-white/5">
                <img src={project.image} alt={`${project.title} project preview`} loading="lazy" className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-transparent to-transparent" />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-300 transition">{project.title}</h3>
              <p className="text-gray-400 leading-7 flex-1">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mt-6">
                {project.stack.map((item) => (
                  <span key={item} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">{item}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-7 pt-5 border-t border-white/10 text-sm font-semibold">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-cyan-300 hover:text-white transition">
                    Live preview ↗
                  </a>
                )}
                {project.sourceUrl && (
                  <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition">
                    Source code ↗
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
