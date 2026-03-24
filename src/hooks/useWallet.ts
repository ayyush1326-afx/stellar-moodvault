import { useEffect, useCallback } from 'react';
import { useMoodStore } from '../stores/moodStore';
import { ethers } from 'ethers';
import toast from 'react-hot-toast';

export const useWallet = () => {
  const { walletAddress, setWalletAddress, setLoading } = useMoodStore();

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      toast.success('Demo Mode: Mock Wallet Connected');
      setWalletAddress('0x42069DemoWalletAddress1234567890123');
      return;
    }

    try {
      setLoading('isConnecting', true);
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send('eth_requestAccounts', []);
      setWalletAddress(accounts[0]);
    } catch (error) {
      console.error(error);
      toast.error('Failed to connect wallet');
    } finally {
      setLoading('isConnecting', false);
    }
  }, [setLoading, setWalletAddress]);

  const disconnectWallet = useCallback(() => {
    setWalletAddress(null);
    toast.success('Disconnected');
  }, [setWalletAddress]);

  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        setWalletAddress(accounts.length > 0 ? accounts[0] : null);
      };
      
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      };
    }
  }, [setWalletAddress]);

  return { walletAddress, connectWallet, disconnectWallet };
};
