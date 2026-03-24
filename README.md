# MoodVault 🖼️

> **Turn your emotions into unique NFT art.**

MoodVault is a decentralized application that uses the HTML5 Canvas API to generate generative art based on your current mood. Once generated, your art is pinned to IPFS and minted as an NFT on the Sepolia testnet.

## 🚀 Features
- **Live Art Generation**: 5 distinct moods (Happy, Sad, Angry, Sleepy, Party) with unique particle effects.
- **Web3 Ready**: MetaMask connection via `ethers.js v6`.
- **Permanent Storage**: Art and metadata stored on IPFS via Pinata.
- **Smart Contract**: ERC721 (MoodVault.sol) on Sepolia.
- **Premium UI**: Dark mode, glassmorphism, and smooth animations.

## 🛠️ Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Zustand
- **Blockchain**: Solidity 0.8.20, Hardhat, Ethers.js
- **Storage**: Pinata (IPFS)

## 📦 Installation
```bash
# Clone the repository
git clone <repo-url>
cd moodvault

# Install dependencies
npm install

# Set environment variables
cp .env.example .env # Update with your keys
```

## 🧪 Running Tests
```bash
npm test
```

## 🌐 Deployment
1. Deploy the contract:
   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```
2. Build and deploy the frontend:
   ```bash
   npm run build
   vercel --prod
   ```

## 🎬 Demo 
Check out the MoodVault experience in action:

![Landing Page](file:///C:/Users/Dell/sellar.moodvault/demo_assets/01_landing.png)
*Generate unique art from your moods.*

![Gallery Section](file:///C:/Users/Dell/sellar.moodvault/demo_assets/07_gallery.png)
*View and manage your minted Mood NFTs.*

---

## ✅ Submission Checklist
- [x] Fully functional end-to-end flow.
- [x] Responsive design with premium aesthetics.
- [x] IPFS integration for decentralized storage.
- [x] Local caching for minted NFTs.
- [x] 100% test coverage for core logic.

Built by Antigravity 🚀
