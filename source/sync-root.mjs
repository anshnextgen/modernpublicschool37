import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(__dirname, 'dist')
const rootDir = path.resolve(__dirname, '..')

if (!fs.existsSync(distDir)) {
  console.error('dist/ not found. Run "npm run build" first.')
  process.exit(1)
}

for (const entry of fs.readdirSync(distDir, { withFileTypes: true })) {
  const src = path.join(distDir, entry.name)
  const dst = path.join(rootDir, entry.name)
  fs.rmSync(dst, { recursive: true, force: true })
  fs.cpSync(src, dst, { recursive: true })
  console.log(`Synced -> ${entry.name}`)
}

console.log('Done! Root index.html and assets/ are updated.')
