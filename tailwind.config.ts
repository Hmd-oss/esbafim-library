import type { Config } from "tailwindcss"
import animate from "tailwindcss-animate" // 1. Remplace le require par cet import

const config = {
  darkMode: ["class"],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}', // Simplifié pour couvrir tout ton dossier src
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        brand: {
          blue: "#0056b3",
          light: "#f0f7ff",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [animate], // 2. Utilise la variable 'animate' ici
} satisfies Config

export default config
