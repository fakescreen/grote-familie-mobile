import { defineConfig } from 'vite'
import { copyFileSync, mkdirSync, existsSync, readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { glob } from 'glob'

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          // Don't hash manifest.json
          if (assetInfo.name === 'manifest.json') {
            return 'manifest.json'
          }
          return 'assets/[name]-[hash][extname]'
        }
      }
    }
  },
  publicDir: '../public',
  plugins: [
    {
      name: 'copy-static-assets',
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

        // Copy and update manifest with version from package.json
        const packageJson = JSON.parse(readFileSync('package.json', 'utf-8'))
        const manifest = JSON.parse(readFileSync('src/manifest.json', 'utf-8'))
        manifest.version = packageJson.version
        
        writeFileSync('dist/manifest.json', JSON.stringify(manifest, null, 2))
      }
    }
  ]
})