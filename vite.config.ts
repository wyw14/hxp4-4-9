import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  server: {
    port: 5109,
    strictPort: true,
    open: true
  }
});