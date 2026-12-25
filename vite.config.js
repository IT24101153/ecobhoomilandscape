import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // admin.html is served at /admin
    rolldownOptions: { input: ['index.html', 'admin.html'] },
  },
})
