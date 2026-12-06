import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Deployed at the domain root on Vercel, so the default base ('/') is correct.
export default defineConfig({
  plugins: [react()],
})
