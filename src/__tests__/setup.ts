import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';


afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});


const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

global.localStorage = localStorageMock as any;


Object.defineProperty(global, 'crypto', {
  value: {
    subtle: {
      digest: vi.fn(),
    },
    randomUUID: vi.fn(() => 'test-uuid-123'),
  },
});