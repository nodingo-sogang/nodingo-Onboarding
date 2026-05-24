import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // 🌟 이 부분을 추가하여 모든 외부 우회 터널링 도메인 주소 허용
    allowedHosts: true, 
  }
})