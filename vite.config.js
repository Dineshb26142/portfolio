import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Configured for GitHub Pages at https://dineshb26142.github.io/portfolio/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/portfolio/',
});
