import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel / зурвас: "/" | GitHub Pages: env GITHUB_PAGES=true → "/super/"
export default defineConfig(({ command }) => {
  const prod = command === 'build'
  const base =
    prod && process.env.GITHUB_PAGES === 'true' ? '/super/' : prod ? '/' : '/'

  return {
    base,
    plugins: [react()],
  }
})
