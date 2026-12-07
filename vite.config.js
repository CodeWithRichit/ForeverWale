import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' lets the built "dist" folder work from any location (also when opened from a folder).
export default defineConfig({
  base: './',
  plugins: [react()],
})
