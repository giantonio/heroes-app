import 'zone.js/testing';
import { defineConfig } from 'vitest/config';

export default defineConfig({  
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.spec.ts'], // qué tests ejecutar
    coverage: {
      reporter: ['text', 'html'], // opcional, para ver cobertura
      exclude: ['src/main.ts']    // excluir bootstrap
    }
  },
});