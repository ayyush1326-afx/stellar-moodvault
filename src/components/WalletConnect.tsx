import React from 'react';
import { useWallet } from '../hooks/useWallet';
import { useMoodStore } from '../stores/moodStore';
import { Wallet, LogOut, Loader2 } from 'lucide-react';

const WalletConnect: React.FC = () => {
  const { walletAddress, connectWallet, disconnectWallet } = useWallet();
  const { isConnecting } = useMoodStore();

  return (
    <div className="flex items-center gap-4">
      {walletAddress ? (
        <div className="flex items-center gap-3 bg-gray-800/50 backdrop-blur-md px-4 py-2 rounded-full border border-gray-700">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium text-gray-200">
            {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
          </span>
          <button
            onClick={disconnectWallet}
            className="p-1 hover:text-red-400 transition-colors"
            title="Disconnect"
          >
            <LogOut size={16} />
          </button>
        </div>
      ) : (
        <button
          onClick={connectWallet}
          disabled={isConnecting}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800/50 px-6 py-2.5 rounded-full text-white font-semibold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
        >
          {isConnecting ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Wallet size={18} />
          )}
          {isConnecting ? 'Connecting...' : 'Connect Wallet'}
        </button>
      )}
    </div>
  );
};

export default WalletConnect;
