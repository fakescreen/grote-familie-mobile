import { execSync } from 'child_process'
import { existsSync, mkdirSync, unlinkSync } from 'fs'

// Check if --release flag is present
const isRelease = process.argv.includes('--release')

// Run the build commands
console.log('🔨 Building CSS...')
execSync('tailwindcss -i ./src/css/tailwind.css -o ./src/css/build.css --minify', { stdio: 'inherit' })

console.log('📦 Building with Vite...')
execSync('vite build', { stdio: 'inherit' })

// If release flag is present, create zip
if (isRelease) {
  console.log('📦 Creating release package...')
  
  // Create release directory if it doesn't exist
  if (!existsSync('release')) {
    mkdirSync('release', { recursive: true })
  }

  const zipPath = 'release/webpack_local-latest.zip'
  
  // Remove existing zip file if it exists
  if (existsSync(zipPath)) {
    console.log('🗑️  Removing existing release package...')
    unlinkSync(zipPath)
  }

  // Create zip file
  try {
    execSync('zip -r release/webpack_local-latest.zip dist', { stdio: 'inherit' })
    console.log('✅ Release package created at: release/webpack_local-latest.zip')
  } catch (error) {
    console.error('❌ Failed to create release package:', error.message)
    process.exit(1)
  }
}
