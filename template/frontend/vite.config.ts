import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),  
  ],
server: {
    port: 443,
    host: "0.0.0.0",
    hmr: {
        host: 'tg.local',
        port: 443,
    },
    https: {
      key: readFileSync('./.cert/localhost-key.pem'),
      cert: readFileSync('./.cert/localhost.pem'),
    },
  },
})
