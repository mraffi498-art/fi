// ─────────────────────────────────────────────────────────────────────────────
// Calendar.jsx — Interactive availability calendar
// Features glassmorphism structure, custom hover/active states for dates.
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// Mocking a single month for the UI demonstration
const DATES = Array.from({ length: 31 }, (_, i) => i + 1);

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState(15);
  const [hoveredDate, setHoveredDate] = useState(null);

  return (
    /* Spacing: py-32 — adjust here for section breathing room */
    <section id="calendar" className="py-32 px-8 relative">
      {/* Decorative background blur blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-mint/20 rounded-full blur-[80px] -z-10" />

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left side text */}
        <div className="space-y-7">
          <p className="section-label tracking-widest">Availability</p>
          <h2 className="section-title">
            Reserve Your <span className="italic text-gradient-rose">Session</span>
          </h2>
          {/* Body text: leading-loose for Apple-style airy paragraph */}
          <p className="text-ink-soft text-base leading-loose max-w-md font-light">
            My calendar is open for the upcoming season. Select a date to view available time slots for bridal, graduation, or editorial makeup services.
          </p>
          {/* Legend — mt-10 for breathing room (adjust here) */}
          <div className="flex gap-8 mt-10">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose block" />
              <span className="text-[11px] text-ink-muted uppercase tracking-widest font-semibold">Selected</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-surface block border border-mint" />
              <span className="text-[11px] text-ink-muted uppercase tracking-widest font-semibold">Available</span>
            </div>
          </div>
        </div>

        {/* Right side — Interactive Calendar UI */}
        <div className="glass-card p-8 md:p-10 relative overflow-hidden">
          {/* Subtle gradient shimmer overlay on the card */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />

          {/* Month Header */}
          <div className="flex justify-between items-center mb-8">
            <button className="p-2 text-ink-muted hover:text-rose transition-colors duration-300">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h3 className="font-display font-semibold text-xl text-ink">
              October 2026
            </h3>
            <button className="p-2 text-ink-muted hover:text-rose transition-colors duration-300">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Days row */}
          <div className="grid grid-cols-7 gap-2 mb-4 text-center">
            {DAYS.map((day) => (
              <span key={day} className="text-xs font-semibold text-ink-muted uppercase tracking-widest">
                {day}
              </span>
            ))}
          </div>

          {/* Dates Grid */}
          <div className="grid grid-cols-7 gap-2 md:gap-3 text-center">
            {/* Offset for start of month (e.g., 4 empty slots) */}
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            
            {DATES.map((date) => {
              const isSelected = selectedDate === date;
              
              return (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  onMouseEnter={() => setHoveredDate(date)}
                  onMouseLeave={() => setHoveredDate(null)}
                  className={`
                    relative w-10 h-10 mx-auto rounded-full flex items-center justify-center
                    text-sm font-medium
                    /* Smooth date selection transition — duration-500 adjust here */
                    transition-all duration-500 ease-out
                    ${isSelected 
                        ? "bg-rose text-white shadow-lg shadow-rose/30 scale-110" 
                        : "text-ink-soft hover:bg-white hover:text-ink hover:shadow-sm hover:-translate-y-0.5"
                    }
                  `}
                >
                  <span className="relative z-10">{date}</span>
                  {/* Ripple ping when selected — opacity and size adjust here */}
                  {isSelected && (
                    <span className="absolute inset-0 rounded-full bg-rose animate-ping opacity-[0.15]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-center border-t border-rose/10 pt-6">
            <p className="text-sm text-ink mb-4 font-medium">
              You selected: <span className="font-bold text-rose">October {selectedDate}, 2026</span>
            </p>
            <button className="btn-primary w-full justify-center">
              Confirm Date & Continue
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
