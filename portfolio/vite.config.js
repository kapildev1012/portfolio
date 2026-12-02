import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // Target modern browsers for smaller bundle
    target: 'es2020',
    // Enable CSS code splitting
    cssCodeSplit: true,
    // Increase chunk warning limit
    chunkSizeWarningLimit: 2200, // Spline runtime/physics are big but load async
    rollupOptions: {
      output: {
        // Smart chunk splitting — heavy libs get their own chunks
        manualChunks: {
          // Core React
          'vendor-react': ['react', 'react-dom'],
          // Animation libraries
          'vendor-motion': ['framer-motion', 'motion'],
          // GSAP
          'vendor-gsap': ['gsap'],
          // Spline 3D is NOT listed here on purpose: it's lazy-imported by the
          // hero, so Rollup gives it its own async chunk. Forcing it into a
          // manual chunk made index.html preload ~2 MB before first paint.
          // UI libraries
          'vendor-ui': ['lucide-react'],
        },
      },
    },
    // Enable minification
    minify: 'esbuild',
  },
})
