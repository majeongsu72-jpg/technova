import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages는 https://<계정>.github.io/technova/ 처럼
  // 하위 경로에 사이트를 올리므로, 배포할 때만 기준 경로를 바꾼다.
  // (로컬 npm run dev는 그대로 http://localhost:5173 사용)
  base: process.env.DEPLOY_BASE ?? '/',
  plugins: [react(), tailwindcss()],
})
