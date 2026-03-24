import WalletConnect from './components/WalletConnect';
import MoodSelector from './components/MoodSelector';
import ArtGenerator from './components/ArtGenerator';
import NftPreview from './components/NftPreview';
import MintButton from './components/MintButton';
import NftGallery from './components/NftGallery';
import { useMoodStore } from './stores/moodStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, History, Palette } from 'lucide-react';

function App() {
  const { mood } = useMoodStore();

  return (
    <div className="min-h-screen bg-[#0d0d12] text-gray-100 selection:bg-indigo-500/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d12]/80 backdrop-blur-xl border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-default">
            <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/20 group-hover:rotate-12 transition-transform">
              <Palette size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
              MoodVault
            </h1>
          </div>
          <WalletConnect />
        </div>
      </header>

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-6 text-sm font-bold tracking-widest uppercase"
          >
            <Sparkles size={16} />
            Experimental NFT Lab
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-tight">
            Turn your emotions into <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Generative NFT Art
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Express yourself. Choose your mood, witness the algorithm generate unique visuals, and mint your feelings forever on the blockchain.
          </p>
        </div>

        {/* Core App Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <section className="space-y-8">
            <div className="bg-gray-800/20 border border-gray-800 p-8 rounded-[2.5rem] backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-6 text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-200">1</span>
                    Choose Your Vibe
                </h3>
                <MoodSelector />
            </div>
            
            <AnimatePresence mode="wait">
              {mood && (
                <motion.div
                  key="preview-section"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-gray-800/20 border border-gray-800 p-8 rounded-[2.5rem] backdrop-blur-sm"
                >
                    <h3 className="text-xl font-bold mb-6 text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-200">2</span>
                        Live Art Preview
                    </h3>
                    <ArtGenerator />
                    <NftPreview />
                    <MintButton />
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          <section>
            <div className="sticky top-32">
                 <div className="bg-gradient-to-br from-gray-800/20 to-indigo-900/10 border border-gray-800 p-8 rounded-[2.5rem] backdrop-blur-sm">
                    <h3 className="text-xl font-bold mb-6 text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-200">
                          <History size={16} />
                        </span>
                        Activity Feed
                    </h3>
                    <div className="space-y-4">
                        <p className="text-gray-500 text-center py-12 italic">
                            Your recent activity will appear here...
                        </p>
                    </div>
                 </div>
            </div>
          </section>
        </div>

        {/* Gallery Section */}
        <NftGallery />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 py-12 text-center text-gray-500 text-sm">
        <p>© 2026 MoodVault Protocol. Built for the future of digital expression.</p>
      </footer>
    </div>
  )
}

export default App
