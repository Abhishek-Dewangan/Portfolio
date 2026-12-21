import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Keep the CRA-style `build` output folder so existing deploy settings still work.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build',
    emptyOutDir: true,
  },
});
