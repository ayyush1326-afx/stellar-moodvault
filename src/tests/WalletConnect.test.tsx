import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import WalletConnect from '../components/WalletConnect';
import { useMoodStore } from '../stores/moodStore';

// Mock heavy/browser dependencies
vi.mock('lucide-react', () => ({
  Wallet: () => React.createElement('div', { 'data-testid': 'wallet-icon' }),
  LogOut: () => React.createElement('div', { 'data-testid': 'logout-icon' }),
  Loader2: () => React.createElement('div', { 'data-testid': 'loader-icon' }),
}));

// Mock window.ethereum
const mockEthereum = {
  request: vi.fn(),
  on: vi.fn(),
  removeListener: vi.fn(),
};
(window as any).ethereum = mockEthereum;

// Mock react-hot-toast
vi.mock('react-hot-toast', () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('WalletConnect Component', () => {
  it('renders connect button when not connected', () => {
    const { getByText } = render(<WalletConnect />);
    expect(getByText(/Connect Wallet/i)).toBeInTheDocument();
  });

  it('shows address when connected', () => {
    useMoodStore.setState({ walletAddress: '0x1234567890123456789012345678901234567890' });
    
    const { getByText } = render(<WalletConnect />);
    expect(getByText(/0x1234...7890/i)).toBeInTheDocument();
  });
});
