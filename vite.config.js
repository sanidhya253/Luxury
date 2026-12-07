import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
    fs: {
      // Allow serving files from the project root so /main/ and /work/ are reachable
      allow: ['.'],
    },
    // Don't watch the skills/ folder (it contains unrelated HTML that breaks dep scanning)
    watch: {
      ignored: ['**/skills/**', '**/node_modules/**'],
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  // Only treat our own index.html as the entry — prevents Vite from scanning
  // skills/skill-creator/*.html which would break dep optimisation.
  optimizeDeps: {
    entries: ['index.html'],
  },
})
