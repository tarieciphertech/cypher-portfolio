import { motion, useReducedMotion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const reasons = [
  {
    number: "01",
    category: "DIGITAL PRESENCE",
    problem: "A website that doesn't work hard enough",
    problemText: "An outdated, slow or confusing website can make a business look less credible and send potential customers elsewhere.",
    solution: "A digital experience built to convert",
    solutionText: "Cypher creates responsive, modern websites and web applications that communicate your value clearly and make it easy for customers to take action.",
    capabilities: ["Web development", "Responsive design", "E-commerce"],
    accent: "from-cyan-400/25 via-blue-500/10 to-transparent",
    glow: "bg-cyan-400/20",
    mark: "01",
  },
  {
    number: "02",
    category: "BUSINESS OPERATIONS",
    problem: "Too much work happening manually",
    problemText: "Disconnected spreadsheets, repetitive admin and scattered information slow teams down and make it harder to see what's happening.",
    solution: "Systems that bring your operations together",
    solutionText: "Purpose-built business platforms, dashboards and workflow automation help organise information, reduce repetitive work and keep teams aligned.",
    capabilities: ["Business systems", "Dashboards", "Workflow automation"],
    accent: "from-violet-400/25 via-indigo-500/10 to-transparent",
    glow: "bg-violet-400/20",
    mark: "02",
  },
  {
    number: "03",
    category: "SOFTWARE & INTEGRATION",
    problem: "Tools that don't communicate",
    problemText: "When applications, databases and services operate in silos, teams lose time moving data and maintaining fragile workarounds.",
    solution: "Reliable software that connects the pieces",
    solutionText: "Cypher builds backend services, REST APIs and database integrations that let your applications exchange information reliably and grow with your needs.",
    capabilities: ["Python & FastAPI", "REST APIs", "Database integration"],
    accent: "from-blue-400/25 via-sky-500/10 to-transparent",
    glow: "bg-blue-400/20",
    mark: "03",
  },
  {
    number: "04",
    category: "SECURITY & TRUST",
    problem: "Security treated as an afterthought",
    problemText: "Weak configurations, exposed services and poor access practices can put business systems and important information at risk.",
    solution: "Security considered from the start",
    solutionText: "We apply security-minded development, safer authentication practices and practical system hardening to help reduce avoidable risks.",
    capabilities: ["Application security", "System hardening", "Safer access"],
    accent: "from-emerald-400/25 via-teal-500/10 to-transparent",
    glow: "bg-emerald-400/20",
    mark: "04",
  },
  {
    number: "05",
    category: "INFRASTRUCTURE & RELIABILITY",
    problem: "Unreliable infrastructure and deployments",
    problemText: "Poorly managed servers, network issues and inconsistent deployments can interrupt services and make growth difficult.",
    solution: "A dependable foundation for your technology",
    solutionText: "From Linux administration and networking to cloud infrastructure and containerised deployments, Cypher helps keep the technology behind your business running.",
    capabilities: ["Linux & servers", "Cloud infrastructure", "Networking & Docker"],
    accent: "from-sky-400/25 via-cyan-500/10 to-transparent",
    glow: "bg-sky-400/20",
    mark: "05",
  },
  {
    number: "06",
    category: "TECHNICAL SUPPORT",
    problem: "Small technical issues becoming big distractions",
    problemText: "Device faults, software problems and unresolved connectivity issues take attention away from the work that matters.",
    solution: "Practical support when technology gets in the way",
    solutionText: "Cypher provides hands-on IT support, troubleshooting and maintenance to help people and businesses get back to work with confidence.",
    capabilities: ["IT support", "Troubleshooting", "Maintenance"],
    accent: "from-fuchsia-400/25 via-violet-500/10 to-transparent",
    glow: "bg-fuchsia-400/20",
    mark: "06",
  },
];

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="relative overflow-clip px-5 py-24 sm:px-6 md:py-36">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-48 top-1/4 h-[28rem] w-[28rem] rounded-full bg-cyan-500/[0.07] blur-[130px]" />
        <div className="absolute -right-48 bottom-0 h-[30rem] w-[30rem] rounded-full bg-violet-500/[0.08] blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle label="Why choose Cypher" title="Real challenges. Thoughtful technology. Lasting solutions." />
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Technology should solve problems, not create more of them. Here is how Cypher turns everyday business and technical challenges into practical digital solutions.
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-200/70">
            06 challenges / one technology partner
          </span>
        </div>

        <div className="relative isolate">
          {reasons.map((item, index) => (
            <motion.article
              key={item.number}
              initial={reduceMotion ? false : { opacity: 0, y: 56, scale: 0.965 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.72, delay: reduceMotion ? 0 : 0.04, ease: [0.19, 1, 0.22, 1] }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              style={{ zIndex: index + 1, top: `calc(5rem + ${index * 12}px)` }}
              className="group sticky mb-5 min-h-[430px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#090b13]/[0.97] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.58)] backdrop-blur-2xl transition-[border-color,box-shadow] duration-500 hover:border-cyan-200/30 hover:shadow-[0_32px_100px_rgba(0,0,0,0.68),0_0_45px_rgba(34,211,238,0.07)] sm:min-h-[390px] sm:p-9 lg:min-h-[370px] lg:p-12"
            >
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-80 transition-opacity duration-700 group-hover:opacity-100`} />
              <div className={`pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full ${item.glow} opacity-30 blur-[100px] transition-all duration-700 group-hover:scale-125 group-hover:opacity-60`} />
              <div className="pointer-events-none absolute right-8 top-8 hidden h-44 w-44 items-center justify-center rounded-full border border-white/[0.07] lg:flex">
                <div className="absolute inset-4 rounded-full border border-dashed border-white/[0.09] transition-transform duration-[1800ms] ease-out group-hover:rotate-45" />
                <div className="absolute inset-9 rounded-full border border-white/[0.08]" />
                <span className="font-mono text-6xl font-black tracking-tighter text-white/[0.08] transition-all duration-500 group-hover:text-cyan-100/20">{item.mark}</span>
                <span className="absolute right-7 top-7 h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_16px_rgba(103,232,249,.9)]" />
              </div>

              <div className="relative flex h-full flex-col">
                <div className="mb-8 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm tracking-[0.22em] text-cyan-200">{item.number}</span>
                    <span className="h-px w-10 bg-gradient-to-r from-cyan-300/70 to-transparent" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-500 sm:text-[10px]">{item.category}</span>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-gray-500">Cypher / {item.number}</span>
                </div>

                <div className="grid flex-1 gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
                  <div className="relative">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-300/80" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-rose-200/75">The challenge</span>
                    </div>
                    <h3 className="max-w-xl text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.1rem]">{item.problem}</h3>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">{item.problemText}</p>
                  </div>

                  <div className="relative border-t border-white/10 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_12px_rgba(103,232,249,.8)]" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-200/80">The Cypher solution</span>
                    </div>
                    <h4 className="max-w-xl text-xl font-semibold leading-tight tracking-tight text-white sm:text-2xl">{item.solution}</h4>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">{item.solutionText}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.capabilities.map((capability) => (
                        <span key={capability} className="rounded-full border border-cyan-200/15 bg-cyan-200/[0.055] px-3 py-1.5 text-[10px] font-medium tracking-wide text-cyan-100/80 transition-colors duration-300 group-hover:border-cyan-200/30 group-hover:bg-cyan-200/[0.09]">{capability}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">Built around your needs</span>
                  <a href="#contact" className="touch-manipulation inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-cyan-100 transition-all duration-300 hover:gap-3 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
                    Discuss a solution <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="relative z-20 mt-12 flex flex-col items-start gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center md:mt-16">
          <a href="#projects" className="group touch-manipulation inline-flex min-h-12 items-center gap-3 rounded-full border border-cyan-300/40 bg-cyan-300/[0.08] px-6 py-3 text-sm font-semibold text-cyan-100 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:bg-cyan-300/[0.15] hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
            Explore my work <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          <a href="#contact" className="group touch-manipulation inline-flex min-h-12 items-center gap-2 px-2 py-3 text-sm font-semibold text-gray-300 transition-colors hover:text-white focus-visible:text-white">
            Let&apos;s talk <span className="text-cyan-300 transition-transform duration-300 group-hover:translate-x-1">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
