import { defineConfig } from 'vite';

export default defineConfig({
  // 这里告诉 Vite 你的入口文件在哪里
  // 因为你的 index.html 在 pages 文件夹里
  build: {
    rollupOptions: {
      input: '/pages/index.html' // 关键点：指向你的页面入口
    }
  }
});