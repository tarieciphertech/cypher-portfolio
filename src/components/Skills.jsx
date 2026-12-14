import { motion, useReducedMotion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const groups = [
  {
    number: "01",
    title: "Frontend Engineering",
    description: "Interfaces, component systems & responsive experiences",
    technologies: [
      ["React", "react", "#61DAFB"],
      ["JavaScript", "javascript", "#F7DF1E"],
      ["TypeScript", "typescript", "#3178C6"],
      ["Tailwind CSS", "tailwindcss", "#06B6D4"],
      ["HTML5", "html5", "#E34F26"],
      ["CSS3", "css3", "#1572B6"],
      ["Vite", "vite", "#646CFF"],
    ],
  },
  {
    number: "02",
    title: "Backend & Data",
    description: "APIs, application logic & reliable data layers",
    technologies: [
      ["Python", "python", "#3776AB"],
      ["FastAPI", "fastapi", "#009688"],
      ["Flask", "flask", "#FFFFFF"],
      ["PostgreSQL", "postgresql", "#4169E1"],
      ["SQLite", "sqlite", "#0F80CC"],
      ["REST APIs", "api", "#67E8F9"],
    ],
  },
  {
    number: "03",
    title: "Cloud & Infrastructure",
    description: "Deployment, containers, hosting & systems",
    technologies: [
      ["Linux", "linux", "#FCC624"],
      ["Docker", "docker", "#2496ED"],
      ["Oracle Cloud", "oracle", "#F80000"],
      ["AWS", "amazonaws", "#FF9900"],
      ["Git", "git", "#F05032"],
      ["GitHub", "github", "#FFFFFF"],
    ],
  },
  {
    number: "04",
    title: "Security & IT Operations",
    description: "Practical security, connectivity & technical support",
    technologies: [
      ["Cybersecurity", "security", "#A78BFA"],
      ["Networking", "network", "#22D3EE"],
      ["IT Support", "support", "#34D399"],
      ["Cloud Infrastructure", "cloud", "#60A5FA"],
    ],
  },
];

function TechMark({ name, slug, color }) {
  if (slug === "api" || slug === "security" || slug === "network" || slug === "support" || slug === "cloud") {
    const marks = { api: "API", security: "SEC", network: "NET", support: "IT", cloud: "☁" };
    return (
      <span
        aria-label={name}
        className="flex h-11 w-11 items-center justify-center rounded-xl border text-[11px] font-black tracking-tight"
        style={{ color, borderColor: color + "45", backgroundColor: color + "12" }}
      >
        {marks[slug]}
      </span>
    );
  }

  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.045]">
      <img
        src={`https://cdn.simpleicons.org/${slug}/${color.replace("#", "")}`}
        alt=""
        loading="lazy"
        className="h-6 w-6 object-contain"
      />
    </span>
  );
}

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="relative overflow-hidden border-y border-white/5 bg-[#080611] px-6 py-28">
      <style>{`\n        @keyframes tech-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }\n        .tech-marquee-track { animation: tech-marquee 30s linear infinite; will-change: transform; }\n        .group\\/marquee:hover .tech-marquee-track { animation-play-state: paused; }\n        @media (prefers-reduced-motion: reduce) { .tech-marquee-track { animation: none !important; } }\n      `}</style>\n      <div className="pointer-events-none absolute -left-40 top-24 h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-500/[0.08] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle label="Technology Stack" title="The tools behind the things I build." />
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          className="mb-12 flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            A hands-on toolkit spanning modern frontend engineering, backend systems,
            databases, cloud infrastructure and practical IT operations.
          </p>
          <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-300/80">
            Build · Integrate · Deploy · Secure
          </span>
        </motion.div>

        <div className="space-y-12">
          {groups.map((group, groupIndex) => (
            <div key={group.number}>
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: groupIndex * 0.04 }}
                className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-cyan-300">{group.number}</span>
                  <h3 className="text-lg font-semibold tracking-tight text-white md:text-xl">{group.title}</h3>
                </div>
                <p className="text-xs text-gray-500">{group.description}</p>
              </motion.div>

              <div className="group/marquee relative -mx-6 overflow-hidden py-2 sm:mx-0">
                <div
                  className={`flex w-max gap-3 px-3 sm:px-0 ${reduceMotion ? "" : "tech-marquee-track"}`}
                  style={reduceMotion ? undefined : { animationDuration: `${Math.max(24, group.technologies.length * 5)}s` }}
                >
                  {[...group.technologies, ...group.technologies].map(([name, slug, color], index) => (
                    <motion.div
                      key={`${name}-${index}`}
                      whileHover={reduceMotion ? undefined : { y: -6, scale: 1.035 }}
                      className="group/card relative flex min-h-[88px] w-[178px] shrink-0 items-center gap-3 overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.035] px-3 py-4 transition-colors duration-300 hover:border-cyan-300/35 hover:bg-white/[0.075] sm:w-[196px] sm:px-4"
                    >
                      <div
                        className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover/card:opacity-20"
                        style={{ backgroundColor: color }}
                      />
                      <TechMark name={name} slug={slug} color={color} />
                      <span className="relative text-xs font-medium leading-tight text-gray-300 transition-colors group-hover/card:text-white sm:text-sm">
                        {name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <span className="text-xs text-gray-500">A practical stack, selected for the problem being solved.</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-600">Cypher Technologies · Engineering</span>
        </div>
      </div>
    </section>
  );
}
