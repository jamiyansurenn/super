import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages: user site = /, project site = /repo-name/
// https://<user>.github.io/super/ → base must be "/super/"
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/super/' : '/',
  plugins: [react()],
}))
