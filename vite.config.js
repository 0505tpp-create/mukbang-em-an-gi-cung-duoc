import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/mukbang-em-an-gi-cung-duoc/',
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
    manifest: {
      name: 'Mukbang Em ăn gì cũng được',
      short_name: 'Mukbang',
      description: 'Thực đơn Mukbang Em ăn gì cũng được',
      lang: 'vi',
      start_url: './',
      scope: './',
      display: 'standalone',
      background_color: '#fbfaf7',
      theme_color: '#243b32',
      icons: [{ src: './pwa-192.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any' }, { src: './pwa-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any' }]
    },
    workbox: {
      navigateFallback: 'index.html',
      globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
      runtimeCaching: []
    }
  })]
})
