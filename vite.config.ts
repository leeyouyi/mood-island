/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // 部署到 GitHub Pages 子路徑也能正常載入
  test: {
    globals: true,
    environment: 'node', // 需要 DOM 的測試檔在開頭加 // @vitest-environment jsdom
    setupFiles: ['./src/test/setup.ts'],
  },
});
