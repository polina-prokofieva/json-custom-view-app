import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import sassDts from 'vite-plugin-sass-dts';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), sassDts()],
  base: `/json-custom-view-app`,
  css: {
    preprocessorOptions: {
      // Explicit so vite-plugin-sass-dts uses the modern Sass API instead of the deprecated legacy one
      scss: { api: 'modern-compiler' },
    },
  },
  define: {
    PROJECT_NAME: JSON.stringify(process.env.npm_package_name),
  },
});
