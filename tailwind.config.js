/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ─────────────────────────────────────────────
      // BRAND COLOR PALETTE — swap hex values here to
      // experiment with different color schemes.
      // ─────────────────────────────────────────────
      colors: {
        // Main page background — warm off-white cream
        base:        "#F6F4E8",

        // Card / secondary surface — light grayish mint
        surface:     "#E5EEE4",

        // Primary accent — dusky rose for CTAs & highlights
        rose:        "#DC9B9B",
        "rose-dark": "#c47c7c",   // slightly deeper for hover states
        "rose-light":"#f0bfbf",   // lighter tint for badges / borders

        // Secondary accent — mint / sage green for soft highlights
        mint:        "#C0E1D2",
        "mint-dark": "#96ccb6",

        // Text hierarchy — deep charcoal
        ink:         "#1F1F1F",   // headings
        "ink-soft":  "#4A4A4A",   // body
        "ink-muted": "#8A8A8A",   // captions / metadata
      },

      // ─────────────────────────────────────────────
      // TYPOGRAPHY — Google Fonts loaded in index.html
      // ─────────────────────────────────────────────
      fontFamily: {
        sans:    ["'Inter'", "system-ui", "sans-serif"],
        display: ["'Playfair Display'", "Georgia", "serif"],
      },

      // ─────────────────────────────────────────────
      // BACKDROP BLUR — glassmorphism levels
      // ─────────────────────────────────────────────
      backdropBlur: {
        xs: "2px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "40px",
      },

      // ─────────────────────────────────────────────
      // ANIMATION — custom keyframes for micro-UX
      // ─────────────────────────────────────────────
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%":   { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulse_soft: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.7" },
        },
      },
      animation: {
        fadeUp:     "fadeUp 0.7s ease-out both",
        slideUp:    "slideUp 0.4s ease-out both",
        shimmer:    "shimmer 2s infinite linear",
        pulseSoft:  "pulse_soft 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
