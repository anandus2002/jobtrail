import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'API_')
  const apiPort = env.API_PORT || 4000

  return {
    root: 'client',
    plugins: [react()],
    server: {
      port: 5173,
      proxy: { '/jobs': 'http://127.0.0.1:' + apiPort },
    },
  }
})
