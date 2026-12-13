import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [
    {
      name: 'legacy-jsx-source',
      enforce: 'pre',
      async transform(code, id) {
        if (!id.includes('/src/') || !id.endsWith('.js')) return null;
        return transformWithOxc(code, id, { lang: 'jsx', jsx: { runtime: 'classic' } });
      },
    },
    react({ jsxRuntime: 'classic' }),
  ],
  optimizeDeps: { rolldownOptions: { moduleTypes: { '.js': 'jsx' } } },
  build: { outDir: 'build', emptyOutDir: true },
  server: { host: '127.0.0.1',
    proxy: { '/api': 'http://localhost:5000' },
  },
  test: {
    environment: 'jsdom',
    globals: true,

  },
});
