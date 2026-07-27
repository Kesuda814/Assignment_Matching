import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // Ensure you have this import

export default defineConfig({
  plugins: [react()],
  base: '/', // This must match your repository name
})