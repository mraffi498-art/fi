// ─────────────────────────────────────────────────────────────────────────────
// Portfolio.jsx — Interactive filtered portfolio grid
// Apple-style: premium spacing, smooth tab transitions, elegant glassmorphism overlay
// COLOR: tab pills use Dusky Rose (#DC9B9B) when active, Surface (#E5EEE4) when idle
// Hover overlay slides up with 500ms ease-in-out transition (set in index.css)
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from "react";

// ── Portfolio data ────────────────────────────────────────────────────────────
const PORTFOLIO_ITEMS = [
  {
    id: 1,
    category: "wedding",
    image: "/wedding/w1.jpg",
    title: "Romantic Bridal Look",
    description: "Soft pink blush with champagne shimmer lids and dewy skin finish.",
    tag: "Wedding",
  },
  {
    id: 2,
    category: "graduation",
    image: "/graduation/g4.jpg",
    title: "Fresh Graduation Glow",
    description: "Radiant natural look with peach undertones and glossy lips.",
    tag: "Graduation",
  },
  {
    id: 3,
    category: "editorial",
    image: "/editorial/e3.jpg",
    title: "Avant-Garde Editorial",
    description: "Bold mauve tones with graphic liner — fashion magazine-ready artistry.",
    tag: "Editorial",
  },
  {
    id: 4,
    category: "wedding",
    image: "/wedding/w4.jpg",
    title: "Classic Elegance Bridal",
    description: "Timeless smoky eye, perfect contour, and soft nude lip.",
    tag: "Wedding",
  },
  {
    id: 5,
    category: "editorial",
    image: "/editorial/e2.jpg",
    title: "Ethereal Fantasy",
    description: "Dusky rose eyeshadow, pearl highlights, and an ombré blush lip.",
    tag: "Editorial",
  },
  {
    id: 6,
    category: "graduation",
    image: "/graduation/g2.jpg",
    title: "Luminous Day Look",
    description: "Fresh, polished finish perfect for ceremony and celebrations.",
    tag: "Graduation",
  },
];

const CATEGORIES = ["all", "wedding", "graduation", "editorial"];

// ── PortfolioCard ─────────────────────────────────────────────────────────────
function PortfolioCard({ item }) {
  return (
    /*
     * portfolio-card class enables the CSS hover group defined in index.css
     * .portfolio-card:hover .portfolio-overlay { transform: translateY(0) }
     * Transition speed: 0.5s ease-in-out (set in .portfolio-overlay in CSS)
     */
    <div className="portfolio-card relative overflow-hidden rounded-3xl group cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-500">
      {/* Image — scale on hover (duration-700 adjust here) */}
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-80 object-cover object-top
                   transition-transform duration-700 ease-in-out
                   group-hover:scale-105"
      />

      {/* Category badge — top right */}
      <div className="absolute top-4 right-4">
        <span className="badge-mint text-[10px] py-1 px-3">{item.tag}</span>
      </div>

      {/* ── Glassmorphic slide-up overlay ── */}
      <div className="portfolio-overlay">
        <p className="font-display font-semibold text-ink text-base mb-1.5">
          {item.title}
        </p>
        <p className="text-ink-soft text-sm leading-relaxed font-light">
          {item.description}
        </p>
        {/* Arrow button — gap transitions on hover duration-500 */}
        <button className="mt-4 text-rose font-medium text-xs tracking-widest uppercase
                           flex items-center gap-1.5
                           transition-all duration-500 ease-in-out hover:gap-3">
          View Detail
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ── Portfolio Section ─────────────────────────────────────────────────────────
export default function Portfolio() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((i) => i.category === active);

  return (
    /* Spacing: py-32 — adjust here for section breathing room */
    <section id="portfolio" className="py-32 px-8 max-w-7xl mx-auto">

      {/* Section header */}
      <div className="text-center mb-16 space-y-5">
        <p className="section-label tracking-widest">Curated Work</p>
        <h2 className="section-title">
          The <span className="italic text-gradient-rose">Portfolio</span>
        </h2>
        {/* Body text: leading-loose for airy Apple-style paragraph */}
        <p className="text-ink-soft text-base max-w-lg mx-auto leading-loose font-light">
          Each look tells a story — explore a selection of my finest work across
          bridal, graduation, and editorial categories.
        </p>
      </div>

      {/* ── Category tabs — transition-all duration-500 (set in .tab-pill in index.css) ── */}
      <div className="flex flex-wrap justify-center gap-3 mb-14">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            id={`tab-${cat}`}
            onClick={() => setActive(cat)}
            className={`tab-pill capitalize ${active === cat ? "active" : ""}`}
          >
            {cat === "all" ? "All Looks" : cat}
          </button>
        ))}
      </div>

      {/* ── Grid — gap-7 for spacious Apple-style layout ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((item, idx) => (
          <div
            key={item.id}
            className="animate-fadeUp"
            /* Stagger delay: adjust 0.1s multiplier here */
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <PortfolioCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
