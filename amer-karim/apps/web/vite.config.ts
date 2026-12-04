import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// SINGLE=1 produces one self-contained index.html, which is what the static
// host can accept without rewriting asset paths. The default build keeps the
// normal split output for any host that serves a directory.
const single = process.env.SINGLE === '1';

const version = process.env.APP_VERSION ?? '0.2.0-dev';

export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(version) },
  plugins: [react(), ...(single ? [viteSingleFile()] : [])],
  base: process.env.VITE_BASE_PATH ?? './',
  build: {
    outDir: single ? 'dist-single' : 'dist',
    sourcemap: false,
    assetsInlineLimit: single ? 100000000 : 4096,
    rollupOptions: single
      ? undefined
      : {
          output: {
            manualChunks: {
              three: ['three', '@react-three/fiber', '@react-three/drei'],
            },
          },
        },
  },
});
