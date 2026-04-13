import path from "path" // Import indispensable pour gérer les chemins
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Cette ligne dit à Vite : quand tu vois "@", cherche dans le dossier "src"
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
