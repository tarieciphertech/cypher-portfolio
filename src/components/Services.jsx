import SectionTitle from "./SectionTitle";

const capabilities = [
  "Web Development",
  "Business Systems",
  "Python APIs",
  "Cybersecurity",
  "Linux",
  "Cloud",
  "Networking",
  "IT Support",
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

        <div className="mt-12 grid grid-cols-1 gap-x-16 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability, index) => (
            <div
              key={capability}
              className="group flex items-center gap-4 border-b border-white/10 py-5 transition-colors duration-300 hover:border-cyan-300/40"
            >
              <span className="font-mono text-xs text-cyan-300/60">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-lg font-medium tracking-tight text-gray-200 transition-colors duration-300 group-hover:text-cyan-100 sm:text-xl">
                {capability}
              </span>
              <span className="ml-auto text-cyan-300 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true">
                ↗
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10">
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
