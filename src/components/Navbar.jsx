import { useState } from "react";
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/65 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-3.5 flex items-center justify-between">
        <a href="#" onClick={closeMenu} className="text-xl font-black gradient-text">
          {profile.brand}
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm text-gray-300">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="rounded-md py-2 transition-colors hover:text-cyan-300 focus-visible:text-cyan-300 active:text-cyan-200">
              {label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-cyan-300/40 hover:text-cyan-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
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

      <div
        id="mobile-navigation"
        className={`md:hidden grid overflow-hidden border-t border-white/10 bg-[#080611]/95 transition-[grid-template-rows,opacity] duration-300 ease-out ${menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div className="min-h-0">
          <div className="mx-auto flex max-w-7xl flex-col px-5 py-2">
            {links.map(([label, href], index) => (
              <a
                key={href}
                href={href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={closeMenu}
                style={{ transitionDelay: menuOpen ? `${index * 35}ms` : "0ms" }}
                className="border-b border-white/[0.06] py-3.5 text-sm font-medium text-gray-300 transition-all duration-200 hover:pl-2 hover:text-cyan-300 focus-visible:pl-2 focus-visible:text-cyan-300 active:text-cyan-200"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
