import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (!id.includes('node_modules')) return undefined
              if (id.includes('framer-motion')) return 'vendor-motion'
              if (id.includes('react-router')) return 'vendor-router'
              if (id.includes('lucide-react')) return 'vendor-icons'
              if (id.includes('react-dom') || id.includes(`${'/'}react${'/'}`) || id.includes('\\react\\')) {
                return 'vendor-react'
              }
              return undefined
            },
          },
        },
      },
}))
