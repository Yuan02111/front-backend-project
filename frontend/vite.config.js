// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // 匹配/api开头的请求，代理到后端
      '/api': {
        target: 'http://localhost:8080', // 后端地址
        changeOrigin: true, // 开启跨域
        // rewrite: (path) => path.replace(/^\/api/, '') // 若后端接口无/api前缀，添加此项
      }
    }
  }
});