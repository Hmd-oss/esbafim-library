import type { Config } from 'tailwindcss'

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0056b3",    // Bleu ESBAFIM (Boutons)
          dark: "#004494",    // Bleu sombre (Hover)
          light: "#f8faff",   // Blanc bleuté (Cartes)
          soft: "#e0f2fe",    // BLEU CIEL (Cadre de l'icône)
        }
      },
    },
  },
  plugins: [],
} satisfies Config
