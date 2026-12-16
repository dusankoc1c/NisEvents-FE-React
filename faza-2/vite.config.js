import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Svaki zahtev koji počinje sa /api prosleđuje se na Railway backend
      '/api': {
        target: 'https://nisevent-backend-production.up.railway.app',
        changeOrigin: true,
        configure: (proxy) => {
          // Brišemo Origin header da ga Spring ne bi tretirao kao CORS zahtev (403)
          proxy.on('proxyReq', (proxyReq) => {
            proxyReq.removeHeader('origin');
          });
        },
      },
    },
  },
});