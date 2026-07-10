import React, { useState } from 'react';

// Daftar foto Before & After. Kamu bisa mengganti link gambar di bawah ini 
// dengan gambar kamu sendiri. Simpan gambar di folder public, 
// lalu panggil namanya misalnya: "/before1.jpg"
const photoPairs = [
  {
    id: 1,
    title: "Wedding Look",
    before: "https://placehold.co/800x1000/e2e8f0/64748b?text=Foto+Before+Wedding",
    after: "/portfolio_wedding1.png",
  },
  {
    id: 2,
    title: "Editorial Look",
    before: "https://placehold.co/800x1000/e2e8f0/64748b?text=Foto+Before+Editorial",
    after: "/portfolio_editorial1.png",
  },
  {
    id: 3,
    title: "Graduation Look",
    before: "https://placehold.co/800x1000/e2e8f0/64748b?text=Foto+Before+Graduation",
    after: "/portfolio_grad1.png",
  }
];

export default function BeforeAfterGallery() {
  const [activeId, setActiveId] = useState(photoPairs[0].id);
  const activePair = photoPairs.find(p => p.id === activeId);

  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    /* Spacing: py-32 — adjust here for section breathing room */
    <section id="before-after" className="py-32 bg-surface">
      <div className="container mx-auto px-8 max-w-5xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-label tracking-widest mb-4">Transformation</p>
          <h2 className="section-title mb-5">
            The <span className="italic text-gradient-rose">Before &amp; After</span>
          </h2>
          {/* Body text: leading-loose for Apple-style airy paragraph */}
          <p className="text-ink-muted max-w-lg mx-auto leading-loose font-light text-base">
            Geser garis pada foto di bawah ini untuk melihat keajaiban dari hasil makeup &#8220;Before&#8221; dan &#8220;After&#8221;.
          </p>
        </div>

        {/* Gallery Selector — Apple-style pill tabs (duration-500 in .tab-pill CSS) */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {photoPairs.map(pair => (
            <button
              key={pair.id}
              onClick={() => {
                setActiveId(pair.id);
                setSliderPosition(50);
              }}
              className={`tab-pill ${activeId === pair.id ? 'active' : ''}`}
            >
              {pair.title}
            </button>
          ))}
        </div>

        {/* Slider Container */}
        <div className="relative w-full max-w-2xl mx-auto aspect-[3/4] md:aspect-square bg-ink/5 rounded-3xl overflow-hidden shadow-2xl">

          {/* AFTER Image (Gambar Latar) */}
          <img
            src={activePair.after}
            alt="After Makeup"
            className="absolute top-0 left-0 w-full h-full object-cover select-none pointer-events-none"
          />

          {/* BEFORE Image (Gambar di atasnya yang terpotong oleh clip-path) */}
          <img
            src={activePair.before}
            alt="Before Makeup"
            className="absolute top-0 left-0 w-full h-full object-cover select-none pointer-events-none"
            style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
          />

          {/* Label Before & After */}
          <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full pointer-events-none shadow-sm z-10">
            Before
          </div>
          <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full pointer-events-none shadow-sm z-10">
            After
          </div>

          {/* Tulisan "Drag!" yang muncul di tengah atas */}
          {sliderPosition > 40 && sliderPosition < 60 && (
            <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-rose/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full pointer-events-none animate-bounce shadow-lg z-10">
              Drag!
            </div>
          )}

          {/* Garis putih pemisah */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white z-10 pointer-events-none shadow-[0_0_10px_rgba(0,0,0,0.5)]"
            style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
          >
            {/* Tombol bulat (Handle) di tengah garis */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.4)] text-rose">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 9l-4 3 4 3" />
                <path d="M16 9l4 3-4 3" />
              </svg>
            </div>
          </div>

          {/* Input range (Invisible/Transparan) yang ditarik oleh user */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(e) => setSliderPosition(e.target.value)}
            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            aria-label="Image comparison slider"
          />
        </div>
      </div>
    </section>
  );
}
