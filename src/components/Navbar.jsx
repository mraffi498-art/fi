// ─────────────────────────────────────────────────────────────────────────────
// Navbar.jsx — Sticky glassmorphism navigation bar
// COLOR: glass-nav uses base (#F6F4E8) at 72% opacity with backdrop-blur-lg
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Hairdo",   href: "#hairdo"    },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Book", href: "#calendar" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Add elevated shadow once user scrolls past 60px
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      id="navbar"
      className={`
        glass-nav
        fixed top-0 left-0 right-0 z-50
        /* Transition speed: duration-500 — adjust here */
        transition-all duration-500 ease-in-out
        ${scrolled ? "shadow-xl shadow-black/[0.04]" : ""}
      `}
    >
      {/* ── Padding: py-4 on compact, py-5 on scrolled-up — adjust here */}
      <div className={`max-w-7xl mx-auto px-8 flex items-center justify-between transition-all duration-500 ${scrolled ? 'py-4' : 'py-5'}`}>

        {/* ── Logo ── */}
        <a
          href="#hero"
          className="font-display font-semibold text-base text-ink tracking-tight
                     transition-all duration-500 hover:opacity-60"
        >
          Zhafirah Azzaura Mustari<span className="text-gradient-rose">.</span>
        </a>

        {/* ── Desktop nav links ── */}
        <ul className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-ink-muted text-[13px] font-medium tracking-wider
                           transition-all duration-500 ease-in-out
                           hover:text-ink relative group"
              >
                {link.label}
                {/* animated underline on hover — duration-500 */}
                <span
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-rose
                             transition-all duration-500 ease-in-out group-hover:w-full"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* ── Book CTA (desktop) ── */}
        <a
          href="#calendar"
          className="hidden md:inline-flex btn-primary text-xs py-2.5 px-5"
        >
          Book Now
        </a>

        {/* ── Hamburger (mobile) ── */}
        <button
          id="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 transition-all duration-300"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px bg-ink transition-all duration-300 ease-in-out
                           ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-px bg-ink transition-all duration-300 ease-in-out
                           ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`block w-6 h-px bg-ink transition-all duration-300 ease-in-out
                           ${menuOpen ? "-rotate-45 -translate-y-2.5" : ""}`} />
        </button>
      </div>

      {/* ── Mobile dropdown ── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out
                    ${menuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="px-6 pb-5 space-y-4">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-ink-soft text-sm font-medium block
                           transition-colors duration-300 hover:text-rose"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#calendar" onClick={() => setMenuOpen(false)} className="btn-primary text-xs py-2.5 px-5 w-full justify-center">
              Book Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
