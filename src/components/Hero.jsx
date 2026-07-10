// ─────────────────────────────────────────────────────────────────────────────
// Hero.jsx — Apple-style full-screen hero section
// COLOR: background inherits base (#F6F4E8); CTA button is Dusky Rose (#DC9B9B)
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useRef } from "react";

export default function Hero() {
  const imgRef = useRef(null);

  // Subtle parallax effect — image moves at 0.3× scroll speed
  useEffect(() => {
    const handleScroll = () => {
      if (!imgRef.current) return;
      const y = window.scrollY * 0.3;
      imgRef.current.style.transform = `scale(1.05) translateY(${y}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Background image with parallax ── */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          src="/video/v1.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-center scale-105"
          style={{ position: "absolute", top: 0, left: 0 }}
        />
        {/* Gradient overlay — left side is mostly opaque so text reads clearly */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(246,244,232,0.96) 0%, rgba(246,244,232,0.80) 40%, rgba(246,244,232,0.20) 70%, transparent 100%)",
          }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background: "linear-gradient(to bottom, transparent, #F6F4E8)",
          }}
        />
      </div>

      {/* ── Content ── */}
      {/* Spacing: pt-40 pb-28 — adjust here to add/reduce hero breathing room */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 pt-40 pb-28 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-fadeUp">

          {/* Credential badge — Apple-style tag: small uppercase, wide tracking, pill-shaped mint glass */}
          <div className="badge-mint inline-flex">
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Certified · Martha Tilaar Alumni
          </div>

          {/* Headline — section-title uses clamp(2.5rem, 6vw, 4.5rem) set in index.css */}
          <div>
            <p className="section-label mb-4 tracking-widest">Certified Professional</p>
            <h1 className="section-title leading-[1.05]">
              Artistry That{" "}
              <span className="italic text-gradient-rose">Speaks</span>
              <br />
              Without Words.
            </h1>
          </div>

          {/* Sub-headline — leading-loose for Apple-style airy body text */}
          <p className="text-ink-soft text-lg leading-loose max-w-md font-light">
            Specializing in bridal, graduation &amp; editorial makeup — every look
            crafted with premium products and the refined techniques of{" "}
            <span className="font-medium text-ink">Martha Tilaar Academy.</span>
          </p>

          {/* CTA row */}
          <div className="flex flex-wrap gap-4 items-center">
            <a href="#calendar" className="btn-primary">
              Book a Session
              {/* Arrow icon */}
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </a>
            <a href="#portfolio" className="btn-ghost">
              View Portfolio
            </a>
          </div>

          {/* Stats row — pt-6 spacing adjust here */}
          <div className="flex gap-12 pt-6 border-t border-ink/[0.06]">
            {[
              { value: "200+", label: "Happy Clients" },
              { value: "5★", label: "Avg. Rating" },
              { value: "3+", label: "Years Active" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display font-bold text-3xl text-ink leading-none">
                  {stat.value}
                </p>
                <p className="text-ink-muted text-[11px] mt-1.5 font-medium tracking-widest uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right side — decorative floating card (desktop only) */}
        <div className="hidden md:flex justify-center items-end">
          <div
            className="glass-card p-5 max-w-xs animate-fadeUp"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-rose flex items-center justify-center text-white font-bold">
                Z
              </div>
              <div>
                <p className="font-semibold text-ink text-sm">Zhafira Azzaura Mustari</p>
                <p className="text-ink-muted text-xs">Martha Tilaar Alumni</p>
              </div>
            </div>
            <p className="text-ink-soft text-sm leading-relaxed italic">
              "Every face is a canvas. My goal is to illuminate your
              natural beauty with precision and artistry."
            </p>
            <div className="divider mt-4 mb-3" />
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} className="w-4 h-4 text-amber-300" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
              <span className="text-ink-muted text-xs ml-2 self-center">5.0 from 48 reviews</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-pulseSoft z-10">
        <span className="text-ink-muted text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-rose to-transparent" />
      </div>
    </section>
  );
}
