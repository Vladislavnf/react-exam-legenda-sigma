import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    // 1. Обов'язково вмикаємо підтримку глобальних методів (на кшталт vi.fn())
    globals: true,
    
    // 2. Вказуємо імітацію браузера, щоб з'явилися 'document' та 'window'
    environment: 'jsdom',
    
    // 3. Прописуємо точний шлях до створеного файлу налаштувань
  },
});