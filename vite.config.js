import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// For GitHub Pages:
// - Set base to './' for relative asset paths, or '/<your-repo-name>/' for project pages.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
});
