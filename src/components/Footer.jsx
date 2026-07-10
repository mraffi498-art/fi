// ─────────────────────────────────────────────────────────────────────────────
// Footer.jsx — Clean, minimalist footer
// ─────────────────────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    /* Spacing: pt-24 pb-12 — adjust here for footer breathing room */
    <footer className="bg-white/60 backdrop-blur-xl border-t border-white/40 pt-24 pb-10 px-8 text-center">
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        {/* Brand — text-3xl for more prominence */}
        <a href="#hero" className="font-display font-bold text-3xl text-ink mb-8 inline-block tracking-tight hover:opacity-60 transition-opacity duration-500">
          Zhafirah Azzaura Mustari<span className="text-gradient-rose">.</span>
        </a>

        {/* Links — gap-10 for airy Apple-style nav (adjust here) */}
        <div className="flex flex-wrap justify-center gap-10 mb-14">
          {['Portfolio', 'Services', 'About', 'Contact'].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-[12px] font-medium text-ink-muted hover:text-ink transition-colors duration-500 uppercase tracking-widest"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Socials — mb-14 for airy spacing (adjust here) */}
        <div className="flex gap-5 mb-14 justify-center">
          {/* Instagram */}
          <a href="https://www.instagram.com/zhafirahmua?igsh=OWo5NDB2eW83MzU=
" className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center text-ink-soft hover:text-rose hover:border-rose transition-all duration-300">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          {/* TikTok */}
          <a href="#" className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center text-ink-soft hover:text-rose hover:border-rose transition-all duration-300">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.28 6.28 0 005.4 15.52a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.44-.52z" />
            </svg>
          </a>
          {/* WhatsApp */}
          <a href="https://wa.me/+6281808843000" className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center text-ink-soft hover:text-rose hover:border-rose transition-all duration-300">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
          </a>
        </div>

        <div className="w-full border-t border-ink/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-ink-muted text-xs">
            © {new Date().getFullYear()} Zhafira Azzaura Mustari MUA. All rights reserved.
          </p>
          <p className="text-ink-muted text-xs">
            Designed for <span className="font-semibold text-ink-soft">Martha Tilaar Alumni</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
