// ─────────────────────────────────────────────────────────────────────────────
// Quality.jsx — Premium Quality Feature Section
// Details high-end product usage and professional techniques learned at Martha Tilaar
// ─────────────────────────────────────────────────────────────────────────────

export default function Quality() {
  const features = [
    {
      title: "Luxury Cosmetics",
      description: "Using only top-tier global brands including Dior, Charlotte Tilbury, and Chanel to ensure long-lasting, flawless finishes that look stunning both in person and on camera.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
        </svg>
      )
    },
    {
      title: "Martha Tilaar Technique",
      description: "Trained rigorously in the prestigious Martha Tilaar Academy, combining international standards with a deep understanding of Asian skin tones and facial structures.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
        </svg>
      )
    },
    {
      title: "Sterile Hygiene",
      description: "Strict adherence to clinical-grade hygiene protocols. Brushes and tools are meticulously sanitized between clients to ensure your skin's health and safety.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      )
    }
  ];

  return (
    /* Spacing: py-32 — adjust here for section breathing room */
    <section id="quality" className="py-32 px-8 bg-surface relative overflow-hidden">
      {/* Subtle top/bottom borders mimicking a glass inner border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left: Imagery or abstract aesthetic */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-mint/40 to-rose/30 rounded-3xl blur-2xl transform group-hover:scale-105 transition-transform duration-700 ease-in-out -z-10" />
            <div className="glass-card rounded-3xl p-2 relative">
              <img 
                src="/hero.png" // Reusing hero for aesthetic cohesion, could be a product shot
                alt="Premium Makeup Products" 
                className="rounded-[1.25rem] w-full h-[500px] object-cover object-center filter sepia-[0.1] saturate-[1.1] transition-all duration-700 group-hover:sepia-0"
                style={{ objectPosition: '50% 30%' }}
              />
              <div className="absolute top-6 left-6 badge-mint shadow-xl">
                Premium Grade
              </div>
            </div>
          </div>

          {/* Right: Feature List — space-y-14 for airy Apple-like spacing */}
          <div className="space-y-14">
            <div>
              <p className="section-label mb-4 tracking-widest">The Standard</p>
              <h2 className="section-title">
                Artistry Meets <br />
                <span className="italic text-gradient-rose">Excellence</span>
              </h2>
            </div>

            {/* Feature items — space-y-10 for airy spacing (adjust here) */}
            <div className="space-y-10">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex gap-6 group"
                >
                  {/* Icon circle — hover scale transition-duration-500 (adjust here) */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/80 flex items-center justify-center text-rose shadow-sm transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:shadow-md group-hover:bg-white">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-base text-ink mb-2 tracking-tight">
                      {feature.title}
                    </h4>
                    {/* Body text: leading-loose for Apple-style airy paragraph */}
                    <p className="text-ink-muted text-sm leading-loose font-light">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
