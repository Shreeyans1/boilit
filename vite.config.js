import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // Proxies /purdue-api to bypass browser CORS restrictions when fetching live Purdue HFS menus
      '/purdue-api': {
        target: 'https://api.hfs.purdue.edu',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/purdue-api/, ''),
      },
    },
  },
});
