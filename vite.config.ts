import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// This is a GitHub user site (rohan-hulage.github.io), so it is served from "/".
export default defineConfig({
  base: '/',
  plugins: [react()],
})
