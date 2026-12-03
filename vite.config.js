import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

function portfolioAssetsPlugin() {
  const virtualModuleId = 'virtual:portfolio-assets'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  const listImages = (dirPath, publicPrefix) => {
    if (!fs.existsSync(dirPath)) return []
    const allowed = new Set(['.webp', '.png', '.jpg', '.jpeg'])
    return fs
      .readdirSync(dirPath)
      .filter((file) => allowed.has(path.extname(file).toLowerCase()))
      .sort()
      .map((file) => ({
        name: path.basename(file, path.extname(file)),
        src: `${publicPrefix}/${file}`,
      }))
  }

  return {
    name: 'portfolio-assets-plugin',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId
      }
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const publicDir = path.resolve(process.cwd(), 'public')
        const hasProfileWebp = fs.existsSync(path.join(publicDir, 'profile.webp'))
        const hasProfileJpg = fs.existsSync(path.join(publicDir, 'profile.jpg'))
        const hasResume = fs.existsSync(path.join(publicDir, 'resume.pdf'))
        const hasDemoVideo = fs.existsSync(path.join(publicDir, 'portfolio', 'demo.mp4'))

        const placementiqScreenshots = listImages(
          path.join(publicDir, 'portfolio', 'placementiq'),
          '/portfolio/placementiq'
        )
        const detectorScreenshots = listImages(
          path.join(publicDir, 'portfolio', 'image-detector'),
          '/portfolio/image-detector'
        )

        const payload = {
          profileSrc: hasProfileWebp ? '/profile.webp' : hasProfileJpg ? '/profile.jpg' : null,
          hasResume,
          hasDemoVideo,
          placementiqScreenshots,
          detectorScreenshots,
        }
        return `export default ${JSON.stringify(payload)};`
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), portfolioAssetsPlugin()],
  resolve: {
    preserveSymlinks: true,
  },
  server: {
    port: 3000,
    open: false,
  },
})
