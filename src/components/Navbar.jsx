import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/profile";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Services", "#services"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const menuVariants = {
    closed: { opacity: 0, y: -12, scale: 0.985, transformOrigin: "top right" },
    open: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: reduceMotion
        ? { duration: 0 }
        : { duration: 0.28, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.055, delayChildren: 0.04 },
    },
    exit: { opacity: 0, y: -8, scale: 0.99, transition: { duration: reduceMotion ? 0 : 0.16 } },
  };

  const linkVariants = {
    closed: { opacity: 0, x: -10 },
    open: { opacity: 1, x: 0, transition: { duration: reduceMotion ? 0 : 0.22, ease: "easeOut" } },
  };

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/65 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-6">
        <a href="#" onClick={closeMenu} className="gradient-text text-xl font-black">
          {profile.brand}
        </a>

        <div className="hidden items-center gap-7 text-sm text-gray-300 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="group relative rounded-md py-2 transition-colors hover:text-cyan-300 focus-visible:text-cyan-300">
              {label}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-cyan-300 to-violet-400 transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
            </a>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-all duration-300 hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="relative block h-4 w-5">
            <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-5 rounded bg-current transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[14px] h-0.5 w-5 rounded bg-current transition-transform duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="exit"
            className="absolute left-4 right-4 top-full overflow-hidden rounded-b-2xl border border-t-0 border-white/10 bg-[#090713]/95 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl md:hidden"
          >
            <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="relative px-4 pb-3 pt-2">
              <div className="mb-2 flex items-center justify-between px-2 py-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-cyan-300/70">Navigate</span>
                <span className="font-mono text-[9px] text-white/30">MENU / 0{links.length}</span>
              </div>
              <div className="space-y-1">
                {links.map(([label, href], index) => (
                  <motion.a
                    key={href}
                    href={href}
                    variants={linkVariants}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={closeMenu}
                    className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-3.5 text-[15px] font-medium text-gray-300 transition-colors duration-200 hover:border-cyan-300/15 hover:bg-white/[0.045] hover:text-white focus-visible:border-cyan-300/30 focus-visible:outline-none"
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-[10px] text-cyan-300/50 transition-colors group-hover:text-cyan-200">0{index + 1}</span>
                      {label}
                    </span>
                    <span className="translate-x-[-4px] text-cyan-300 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">↗</span>
                  </motion.a>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] px-2 pt-3">
                <span className="text-[10px] tracking-wide text-gray-500">Cypher Technologies</span>
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#00f2ea]" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
