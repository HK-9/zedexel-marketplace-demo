import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  esbuild: {
    // allow JSX inside .ts files
    loader: 'tsx',
    include: /src\/.*\.[tj]sx?$/, // handle .ts, .tsx, .js, .jsx
    exclude: [],
  },
});
