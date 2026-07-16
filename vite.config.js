import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/ed-math/',
  plugins: [
    tailwindcss(),
  ],
})