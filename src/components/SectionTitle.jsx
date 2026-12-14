import { motion, useReducedMotion } from "framer-motion";

export default function SectionTitle({ label, title }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mb-14 max-w-3xl"
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
    >
      <div className="flex items-center gap-3 mb-4">
        <motion.span
          className="h-px w-10 bg-cyan-400 origin-left"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        />
        <p className="text-cyan-300 font-mono text-xs uppercase tracking-[0.28em]">{label}</p>
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white">{title}</h2>
    </motion.div>
  );
}
