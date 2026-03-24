import React from 'react';
import { vi } from 'vitest';

// Mock framer-motion
vi.mock('framer-motion', () => ({
  motion: {
    button: ({ children, ...props }: any) => React.createElement('button', props, children),
    div: ({ children, ...props }: any) => React.createElement('div', props, children),
  },
  AnimatePresence: ({ children }: any) => React.createElement(React.Fragment, null, children),
}));

// Mock lucide-react
vi.mock('lucide-react', () => ({
  Wallet: () => React.createElement('div', { 'data-testid': 'wallet-icon' }),
  LogOut: () => React.createElement('div', { 'data-testid': 'logout-icon' }),
  Loader2: () => React.createElement('div', { 'data-testid': 'loader-icon' }),
}));
