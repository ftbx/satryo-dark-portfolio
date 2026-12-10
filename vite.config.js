import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this repository under /satryo-dark-portfolio/.
// Local development and preview keep the root path.
const base = process.env.GITHUB_ACTIONS === 'true'
  ? '/satryo-dark-portfolio/'
  : '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
