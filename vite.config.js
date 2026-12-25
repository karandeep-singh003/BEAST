import { defineConfig } from 'vite'
export default defineConfig({
  base: './', publicDir: false,
  build: {cssMinify:false, target:'es2022',assetsInlineLimit:0,chunkSizeWarningLimit:1100},
})
