import { defineConfig } from 'vite'
import { cpSync } from 'fs'

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  publicDir: false,
  plugins: [
    {
      name: 'copy-static-assets',
      writeBundle() {
        // Copy static asset folders as-is
        const folders = ['fonts', 'html', 'images', 'js', 'locales']
        folders.forEach(folder => {
          cpSync(`src/${folder}`, `dist/${folder}`, { recursive: true })
        })
      }
    }
  ]
})