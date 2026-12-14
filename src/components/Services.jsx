import { motion, useReducedMotion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const capabilities = [
  {
    title: "Web Development",
    description: "Fast, responsive websites and web applications designed to turn ideas into polished digital experiences.",
    detail: "FRONTEND • FULL-STACK • E-COMMERCE",
    accent: "from-cyan-400/20 via-blue-500/10 to-transparent",
  },
  {
    title: "Business Systems",
    description: "Purpose-built platforms, dashboards and management systems that simplify operations and keep teams connected.",
    detail: "DASHBOARDS • WORKFLOWS • AUTOMATION",
    accent: "from-blue-400/20 via-indigo-500/10 to-transparent",
  },
  {
    title: "Python APIs",
    description: "Reliable backend services, REST APIs, database integrations and secure application logic built to scale.",
    detail: "PYTHON • FASTAPI • DATABASES",
    accent: "from-violet-400/20 via-blue-500/10 to-transparent",
  },
  {
    title: "Cybersecurity",
    description: "Security-minded development, safer authentication, system hardening and practical risk reduction.",
    detail: "APPLICATION SECURITY • HARDENING",
    accent: "from-cyan-300/20 via-teal-500/10 to-transparent",
  },
  {
    title: "Linux",
    description: "Server administration, deployment environments, troubleshooting and dependable day-to-day operations.",
    detail: "UBUNTU • SERVER ADMIN • CLI",
    accent: "from-indigo-400/20 via-violet-500/10 to-transparent",
  },
  {
    title: "Cloud",
    description: "Cloud infrastructure, containerised services and production deployments built for reliability.",
    detail: "ORACLE CLOUD • DOCKER • DEPLOYMENT",
    accent: "from-sky-400/20 via-cyan-500/10 to-transparent",
  },
  {
    title: "Networking",
    description: "Practical network setup and troubleshooting across LAN, Wi-Fi, connectivity and infrastructure.",
    detail: "LAN • WI-FI • CONNECTIVITY",
    accent: "from-blue-400/20 via-cyan-500/10 to-transparent",
  },
  {
    title: "IT Support",
    description: "Hands-on technical support, device and software troubleshooting, maintenance and user assistance.",
    detail: "TROUBLESHOOTING • MAINTENANCE",
    accent: "from-purple-400/20 via-fuchsia-500/10 to-transparent",
  },
];

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="relative px-5 sm:px-6 py-24 md:py-36">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-[-12rem] top-1/3 h-96 w-96 rounded-full bg-cyan-500/[0.06] blur-[120px]" />
        <div className="absolute right-[-12rem] bottom-0 h-96 w-96 rounded-full bg-violet-500/[0.07] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle label="Why choose Cypher" title="Technology that moves your ideas forward." />
        <div className="mb-10 flex flex-col gap-3 md:mb-16 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            From the first line of code to the infrastructure behind it, I bring the skills together to build, secure and support useful technology.
          </p>
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300/70">
            08 capabilities / one partner
          </span>
        </div>

        <div className="relative space-y-4 md:space-y-0">
          {capabilities.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 42, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.65, delay: reduceMotion ? 0 : 0.035, ease: [0.19, 1, 0.22, 1] }}
              whileHover={reduceMotion ? undefined : { y: -5, scale: 1.008 }}
              whileTap={reduceMotion ? undefined : { scale: 0.985 }}
              style={{ zIndex: index + 1, top: `calc(6rem + ${index * 7}px)` }}
              className="group relative md:sticky mb-0 md:mb-5 min-h-[225px] sm:min-h-[245px] overflow-hidden rounded-3xl border border-white/10 bg-[#0b0a13]/95 p-6 sm:p-9 md:p-12 shadow-[0_24px_80px_rgba(0,0,0,0.48)] backdrop-blur-xl transition-colors duration-500 hover:border-cyan-300/30 active:border-cyan-300/45 focus-within:border-cyan-300/40"
            >
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent}`} />
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/[0.06]" />
              <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border border-white/[0.06]" />

              <div className="relative flex h-full flex-col justify-between gap-8 md:flex-row md:items-end">
                <div className="max-w-3xl">
                  <div className="mb-6 flex items-center gap-4">
                    <span className="font-mono text-sm tracking-[0.2em] text-cyan-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-12 bg-gradient-to-r from-cyan-400/70 to-transparent" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                      Capability
                    </span>
                  </div>
                  <h3 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                    {item.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-7 text-gray-400 sm:text-base md:leading-8">
                    {item.description}
                  </p>
                </div>
                <div className="flex shrink-0 flex-row items-end justify-between gap-3 md:flex-col md:items-end md:text-right">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-cyan-200/70 sm:tracking-[0.18em]">
                    {item.detail}
                  </span>
                  <span className="text-5xl font-black tracking-tighter text-white/[0.07] sm:text-6xl md:text-7xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 md:mt-16 flex flex-col items-start gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <a href="#projects" className="group touch-manipulation inline-flex min-h-12 items-center gap-3 rounded-full border border-cyan-300/40 bg-cyan-300/[0.08] px-6 py-3 text-sm font-semibold text-cyan-100 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:bg-cyan-300/[0.15] hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] active:scale-95 active:bg-cyan-300/[0.2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
            Explore my work <span className="transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1">→</span>
          </a>
          <a href="#contact" className="group touch-manipulation inline-flex min-h-12 items-center gap-2 px-2 py-3 text-sm font-semibold text-gray-300 transition-colors hover:text-white active:text-cyan-200 focus-visible:text-white">
            Let&apos;s talk <span className="text-cyan-300 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
