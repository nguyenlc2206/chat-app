import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.ts', // File setup tùy chỉnh (sẽ tạo ở bước sau)
  },
  resolve: {
    alias: {
      '@chat-app/src': path.resolve(__dirname, './src'),
    },
  },
});
