import { defineConfig } from 'vite';

// The build is one classic script so game/index.html also works when opened straight from disk.
export default defineConfig({
  root: 'src',
  base: './',
  build: {
    outDir: '../game', emptyOutDir: true, target: 'es2022', modulePreload: false, chunkSizeWarningLimit: 1500,
    rollupOptions: { output: { format: 'iife', entryFileNames: 'game.js', assetFileNames: 'game[extname]' } },
  },
  plugins: [{
    name: 'classic-script', enforce: 'post',
    transformIndexHtml: (html) => html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/ crossorigin/g, ''),
  }],
});
