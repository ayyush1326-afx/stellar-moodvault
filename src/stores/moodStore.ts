import { create } from 'zustand';

export type Mood = 'happy' | 'sad' | 'angry' | 'sleepy' | 'party';

interface MoodNFT {
  id: string;
  mood: Mood;
  image: string;
  timestamp: number;
}

interface MoodState {
  mood: Mood | null;
  artUrl: string | null;
  walletAddress: string | null;
  isConnecting: boolean;
  isGenerating: boolean;
  isPinning: boolean;
  isMinting: boolean;
  mintedNFTs: MoodNFT[];
  
  setMood: (mood: Mood) => void;
  setArtUrl: (url: string | null) => void;
  setWalletAddress: (address: string | null) => void;
  setLoading: (key: 'isConnecting' | 'isGenerating' | 'isPinning' | 'isMinting', value: boolean) => void;
  addMintedNFT: (nft: MoodNFT) => void;
  loadMintedNFTs: () => void;
}

export const useMoodStore = create<MoodState>((set) => ({
  mood: null,
  artUrl: null,
  walletAddress: null,
  isConnecting: false,
  isGenerating: false,
  isPinning: false,
  isMinting: false,
  mintedNFTs: [],

  setMood: (mood) => set({ mood }),
  setArtUrl: (artUrl) => set({ artUrl }),
  setWalletAddress: (walletAddress) => set({ walletAddress }),
  setLoading: (key, value) => set({ [key]: value }),
  addMintedNFT: (nft) => set((state) => {
    const newNFTs = [nft, ...state.mintedNFTs];
    localStorage.setItem('moodvault_nfts', JSON.stringify(newNFTs));
    return { mintedNFTs: newNFTs };
  }),
  loadMintedNFTs: () => {
    const cached = localStorage.getItem('moodvault_nfts');
    if (cached) {
      set({ mintedNFTs: JSON.parse(cached) });
    }
  },
}));
