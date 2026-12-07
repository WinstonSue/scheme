import { defineConfig } from 'vite'
import path from 'node:path'
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        sandbox: path.resolve(__dirname, 'sandbox.tsx'),
      },
      output: { entryFileNames: 'assets/[name].js' },
    },
  },
})
