import { existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function servePlayStatic(): Plugin {
  const createMiddleware = (playIndexPath: string) => (
    req: { url?: string },
    res: { statusCode: number; setHeader: (name: string, value: string) => void; end: () => void },
    next: () => void,
  ) => {
    if (!req.url || !existsSync(playIndexPath)) {
      next()
      return
    }
    const [pathname, search] = req.url.split('?')
    if (pathname === '/play') {
      res.statusCode = 302
      res.setHeader('Location', search ? `/play/?${search}` : '/play/')
      res.end()
      return
    }
    if (pathname === '/play/') {
      req.url = search ? `/play/index.html?${search}` : '/play/index.html'
    }
    next()
  }

  return {
    name: 'serve-play-static',
    configureServer(server) {
      const publicPlayIndex = fileURLToPath(new URL('./public/play/index.html', import.meta.url))
      server.middlewares.use(createMiddleware(publicPlayIndex))
    },
    configurePreviewServer(server) {
      const distPlayIndex = fileURLToPath(new URL('./dist/play/index.html', import.meta.url))
      server.middlewares.use(createMiddleware(distPlayIndex))
    },
  }
}

export default defineConfig({
  plugins: [servePlayStatic(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
