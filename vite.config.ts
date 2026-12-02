import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [tailwindcss(), react()],
  base: '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  build: {
    target: 'es2020',
    cssMinify: 'lightningcss',
    ...(isSsrBuild
      ? {}
      : {
          rollupOptions: {
            output: {
              manualChunks(id) {
                if (id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) {
                  return 'react-vendor'
                }
                if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) {
                  return 'motion-vendor'
                }
              }
            }
          }
        })
  }
}))
