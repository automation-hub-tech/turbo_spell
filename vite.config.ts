import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// SPA fallback is Vite's default: /darren, /jasper, and /admin reload
// straight to index.html so bookmarkable routes work in dev and preview.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
});
