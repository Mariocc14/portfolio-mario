import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Tailwind is here for the Liquid Glass components (src/components/liquid-glass), which
  // style themselves with utility classes. The site's own styles stay in CSS modules.
  plugins: [react(), tailwindcss()],
})
