import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // относительные пути, чтобы сборка открывалась прямо из папки
  base: './',
  build: { modulePreload: false },
  plugins: [
    react(),
    {
      // браузер блокирует type="module" и crossorigin при открытии файла с диска
      name: 'open-from-disk',
      apply: 'build',
      enforce: 'post',
      transformIndexHtml: (html) =>
        html.replace('type="module" crossorigin', 'defer').replace(/ crossorigin/g, ''),
    },
  ],
})
