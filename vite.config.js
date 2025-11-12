import { defineConfig } from 'vite'
import { copyFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { glob } from 'glob'

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir: true
  },
  publicDir: '../public',
  plugins: [
    {
      name: 'copy-js-files',
      writeBundle() {
        // Copy JS files from src/js to dist/js
        const jsFiles = glob.sync('js/**/*.js', { cwd: 'src' })
        jsFiles.forEach(file => {
          const srcPath = join('src', file)
          const destPath = join('dist', file)
          const destDir = dirname(destPath)
          
          if (!existsSync(destDir)) {
            mkdirSync(destDir, { recursive: true })
          }
          copyFileSync(srcPath, destPath)
        })
      }
    }
  ]
})