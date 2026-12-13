import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  envPrefix: ['VITE_'],
  // Matches the GitHub Pages repository path (same pattern as Year 1)
  base: '/happy-second-anniversary/',
});
