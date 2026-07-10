// ─────────────────────────────────────────────────────────────────────────────
// Hairdo.jsx — Premium Hairdo / Hairstyling Showcase Section
// Apple-style: spacious layout, glassmorphism cards, smooth micro-interactions
// COLOR: Dusky Rose (#DC9B9B) accent, Mint (#C0E1D2) badges, Surface (#E5EEE4) bg
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from "react";

// ── Hairdo Service Data ───────────────────────────────────────────────────────
// Ganti image path dengan foto hairdo kamu yang disimpan di folder /public
const HAIRDO_SERVICES = [
  {
    id: 1,
    category: "wedding",
    title: "Bridal Updo",
    description: "Elegant pinned updo adorned with soft curls and floral accents, designed to last all day and night.",
    tag: "Wedding",
    duration: "90 min",
    price: "Rp 350.000",
    image: "/hairdo/hairdo1.jpg", // Ganti dengan foto hairdo kamu
    features: ["Long-lasting hold", "Custom accessories", "Veil fitting"],
  },
  {
    id: 2,
    category: "wedding",
    title: "Romantic Half-Up",
    description: "Softly styled half-up half-down with cascading curls — perfect for intimate ceremonies.",
    tag: "Wedding",
    duration: "60 min",
    price: "Rp 250.000",
    image: "/hairdo/hairdo2.jpg",
    features: ["Loose waves", "Pearl pins available", "Touch-up kit"],
  },
  {
    id: 3,
    category: "graduation",
    title: "Sleek Graduation Look",
    description: "Polished and camera-ready styles tailored for your graduation day — from classic chignons to modern braids.",
    tag: "Graduation",
    duration: "45 min",
    price: "Rp 200.000",
    image: "/hairdo/hairdo3.jpg",
    features: ["Smooth finish", "Hat-friendly styles", "Long-lasting spray"],
  },
  {
    id: 4,
    category: "editorial",
    title: "Editorial Avant-Garde",
    description: "Bold, artistic hairstyles crafted for photoshoots and fashion editorials. Make a statement.",
    tag: "Editorial",
    duration: "120 min",
    price: "Rp 500.000",
    image: "/hairdo/hairdo4.jpg",
    features: ["Sculpted styles", "Creative braids", "On-set touch-ups"],
  },
  {
    id: 5,
    category: "graduation",
    title: "Fresh Curls Look",
    description: "Bouncy, defined curls with a natural finish — bright and joyful for your special day.",
    tag: "Graduation",
    duration: "50 min",
    price: "Rp 220.000",
    image: "/hairdo/hairdo5.jpg",
    features: ["Heat-styled curls", "Anti-frizz serum", "Natural hold"],
  },
  {
    id: 6,
    category: "editorial",
    title: "Minimalist Sleek",
    description: "Ultra-smooth, high-shine straight styles for a clean, modern editorial aesthetic.",
    tag: "Editorial",
    duration: "60 min",
    price: "Rp 300.000",
    image: "/hairdo/hairdo6.jpg",
    features: ["Silk finish", "Straightened", "High-shine gloss"],
  },
];

const CATEGORIES = ["all", "wedding", "graduation", "editorial"];

// ── HairdoCard ────────────────────────────────────────────────────────────────
function HairdoCard({ item }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group relative rounded-3xl overflow-hidden bg-white/60 backdrop-blur-lg
                 border border-white/50 shadow-sm
                 /* Card hover transition — duration-500 (adjust here) */
                 transition-all duration-500 ease-in-out hover:shadow-2xl hover:-translate-y-1"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-64">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover object-top
                     /* Image zoom on hover — duration-700 (adjust here) */
                     transition-transform duration-700 ease-in-out group-hover:scale-105"
        />
        {/* Gradient overlay at bottom of image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Category badge — top left */}
        <div className="absolute top-4 left-4">
          <span className="badge-mint text-[10px] py-1 px-3">{item.tag}</span>
        </div>

        {/* Duration badge — top right */}
        <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-md text-white text-[10px] font-medium px-3 py-1 rounded-full uppercase tracking-wider">
          {item.duration}
        </div>
      </div>

      {/* Card content */}
      <div className="p-6">
        <h3 className="font-display font-semibold text-lg text-ink mb-2 leading-tight">
          {item.title}
        </h3>
        <p className="text-ink-muted text-sm leading-relaxed font-light mb-4">
          {item.description}
        </p>

        {/* Features chips */}
        <div className="flex flex-wrap gap-2 mb-5">
          {item.features.map((f) => (
            <span
              key={f}
              className="text-[10px] text-ink-soft bg-surface/70 border border-mint/30 px-3 py-1 rounded-full font-medium uppercase tracking-wide"
            >
              {f}
            </span>
          ))}
        </div>

        {/* Price + CTA row */}
        <div className="flex items-center justify-between pt-4 border-t border-ink/[0.05]">
          <div>
            <p className="text-[10px] text-ink-muted uppercase tracking-widest font-medium">Starting from</p>
            <p className="font-display font-bold text-xl text-ink">{item.price}</p>
          </div>
          <a
            href="#calendar"
            className="btn-primary text-[11px] py-2.5 px-5"
          >
            Book
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Hairdo Section ────────────────────────────────────────────────────────────
export default function Hairdo() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? HAIRDO_SERVICES
      : HAIRDO_SERVICES.filter((i) => i.category === active);

  return (
    /* Spacing: py-32 — adjust here for section breathing room */
    <section id="hairdo" className="py-32 relative overflow-hidden">

      {/* Decorative blur blobs in background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-mint/20 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-rose/10 rounded-full blur-[100px] -z-10 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-8">

        {/* ── Section Header ── */}
        <div className="text-center mb-16 space-y-5">
          <p className="section-label tracking-widest">Hairstyling Services</p>
          <h2 className="section-title">
            The Art of{" "}
            <span className="italic text-gradient-rose">Hairdo</span>
          </h2>
          {/* Body text: leading-loose for Apple-style airy paragraph */}
          <p className="text-ink-muted text-base max-w-lg mx-auto leading-loose font-light">
            From romantic bridal updos to bold editorial styles — every strand
            is shaped with precision, creativity, and care.
          </p>
        </div>

        {/* ── Highlight stat bar — Apple-style metrics strip ── */}
        <div className="flex flex-wrap justify-center gap-12 mb-16 py-8 border-y border-ink/[0.05]">
          {[
            { value: "150+", label: "Hairstyles Done" },
            { value: "3", label: "Style Categories" },
            { value: "100%", label: "Client Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display font-bold text-4xl text-ink leading-none">{stat.value}</p>
              <p className="text-ink-muted text-[11px] uppercase tracking-widest font-medium mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* ── Category filter tabs — transition-all duration-500 (set in .tab-pill CSS) ── */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              id={`hairdo-tab-${cat}`}
              onClick={() => setActive(cat)}
              className={`tab-pill capitalize ${active === cat ? "active" : ""}`}
            >
              {cat === "all" ? "All Styles" : cat}
            </button>
          ))}
        </div>

        {/* ── Service Cards Grid — gap-7 for airy Apple layout ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className="animate-fadeUp"
              /* Stagger delay: adjust 0.08s multiplier here */
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <HairdoCard item={item} />
            </div>
          ))}
        </div>

        {/* ── Bottom CTA strip ── */}
        <div className="mt-20 text-center">
          <div className="glass-card inline-block px-10 py-8 max-w-xl mx-auto">
            <p className="section-label tracking-widest mb-3">Ready to transform?</p>
            <h3 className="font-display font-bold text-2xl text-ink mb-4">
              Book Your Hairdo Session
            </h3>
            <p className="text-ink-muted text-sm leading-loose font-light mb-6">
              Slots are limited — secure your date now and let's create something beautiful together.
            </p>
            <a href="#calendar" className="btn-primary">
              Check Availability
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
