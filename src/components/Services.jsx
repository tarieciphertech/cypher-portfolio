import SectionTitle from "./SectionTitle";

const services = [
  { name: "Web Development", tone: "from-cyan-400/20 via-blue-500/10" },
  { name: "Business Systems", tone: "from-violet-400/20 via-indigo-500/10" },
  { name: "Python APIs", tone: "from-blue-400/20 via-sky-500/10" },
  { name: "Cybersecurity", tone: "from-emerald-400/20 via-teal-500/10" },
  { name: "Linux", tone: "from-sky-400/20 via-cyan-500/10" },
  { name: "Cloud", tone: "from-indigo-400/20 via-violet-500/10" },
  { name: "Networking", tone: "from-cyan-400/20 via-teal-500/10" },
  { name: "IT Support", tone: "from-fuchsia-400/20 via-violet-500/10" },
];

export default function Services() {
  return (
    <section id="services" className="relative px-5 py-24 sm:px-6 md:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-48 top-1/4 h-[28rem] w-[28rem] rounded-full bg-cyan-500/[0.06] blur-[130px]" />
        <div className="absolute -right-48 bottom-0 h-[30rem] w-[30rem] rounded-full bg-violet-500/[0.06] blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle label="Why choose Cypher" title="Technology that moves you forward." />

        <div className="relative mx-auto mt-14 max-w-5xl pb-10">
          {services.map((service, index) => (
            <article
              key={service.name}
              style={{
                zIndex: index + 1,
                top: `calc(6rem + ${index * 13}px)`,
              }}
              className="group sticky mb-5 flex min-h-[190px] items-center overflow-hidden rounded-3xl border border-white/10 bg-[#090b13]/[0.97] px-7 py-8 shadow-[0_28px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition-[border-color,box-shadow] duration-500 hover:border-cyan-200/30 hover:shadow-[0_30px_90px_rgba(0,0,0,0.65),0_0_38px_rgba(34,211,238,0.08)] sm:min-h-[210px] sm:px-12"
            >
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${service.tone} to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100`} />
              <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-cyan-300/[0.08] blur-[90px] transition-transform duration-700 group-hover:scale-125" />
              <div className="relative flex w-full items-center justify-between gap-6">
                <div className="flex items-center gap-5 sm:gap-8">
                  <span className="font-mono text-sm tracking-[0.2em] text-cyan-200/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {service.name}
                  </h3>
                </div>
                <span className="font-mono text-lg text-cyan-200/70 transition-transform duration-500 group-hover:translate-x-2" aria-hidden="true">
                  ↗
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="relative z-20 mt-8 border-t border-white/10 pt-8">
          <a
            href="#projects"
            className="group inline-flex min-h-12 items-center gap-3 text-sm font-semibold text-cyan-100 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            Explore my work
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
