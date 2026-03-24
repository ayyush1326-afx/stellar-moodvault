import { describe, it, expect, beforeEach } from 'vitest';
import { useMoodStore } from '../stores/moodStore';

describe('MoodStore', () => {
  beforeEach(() => {
    useMoodStore.setState({
      mood: null,
      artUrl: null,
      walletAddress: null,
      mintedNFTs: []
    });
  });

  it('updates mood correctly', () => {
    const { setMood } = useMoodStore.getState();
    setMood('happy');
    expect(useMoodStore.getState().mood).toBe('happy');
  });

  it('adds minted NFT and saves to localStorage', () => {
    const { addMintedNFT } = useMoodStore.getState();
    const nft = { id: '1', mood: 'happy' as any, image: 'test', timestamp: Date.now() };
    
    addMintedNFT(nft);
    
    expect(useMoodStore.getState().mintedNFTs).toHaveLength(1);
    expect(localStorage.getItem('moodvault_nfts')).toContain('happy');
  });
});
