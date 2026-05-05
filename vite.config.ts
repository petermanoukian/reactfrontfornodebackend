import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ['react', 'react-dom'],  // ← add this
    alias: {
      '@config': path.resolve(__dirname, 'src/config'),
      '@api': path.resolve(__dirname, 'src/api'),
      '@resource': path.resolve(__dirname, 'src/resource'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@views': path.resolve(__dirname, 'src/resource/views'),
      '@routes': path.resolve(__dirname, 'src/routes'),
      '@public': path.resolve(__dirname, 'public'),
      '@css': path.resolve(__dirname, 'public/css'),
      '@store': path.resolve(__dirname, 'src/store'),
      '@Middleware': path.resolve(__dirname, 'src/Middleware'),
      '@services': path.resolve(__dirname, 'src/services'),
      '@hooks': path.resolve(__dirname, 'src/hooks'),
      '@Requests': path.resolve(__dirname, 'src/Requests'),

    },
  },
})