# VoxChain - Blockchain Voting System

A premium, secure, and transparent full-stack voting platform powered by Polygon (Blockchain), AI (Face Recognition), and Zero-Knowledge concepts.

## 🚀 Features
- **Blockchain Security**: Immutable vote storage using Solidity smart contracts.
- **AI Verification**: Real-time face matching to prevent proxy voting.
- **Web3 Integration**: MetaMask connection for secure wallet-based identity.
- **ZK Simulation**: Educational layer explaining anonymous voting concepts.
- **Real-time Analytics**: Live result dashboard with interactive charts.
- **Admin Panel**: Complete election lifecycle management.

## 🛠️ Tech Stack
- **Frontend**: React.js, Tailwind CSS, Framer Motion, Recharts
- **Backend**: Node.js, Express.js, MongoDB, JWT
- **Blockchain**: Solidity, Hardhat, Ethers.js
- **Identity**: Face-API.js, MetaMask

## 📦 Installation

### 1. Clone the repository
```bash
git clone <repo-url>
cd Blockchain-Voting-System
```

### 2. Smart Contract Setup
```bash
cd blockchain
npm install
# Start local node
npx hardhat node
# Deploy contract (in a new terminal)
npx hardhat run scripts/deploy.js --network localhost
```

### 3. Backend Setup
```bash
cd server
npm install
# Create .env file
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/blockchain-voting
# JWT_SECRET=your_jwt_secret
npm start
```

### 4. Frontend Setup
```bash
cd client
npm install
# Download face-api.js models to public/models/
# https://github.com/justadudewhohacks/face-api.js/tree/master/weights
npm run dev
```

## 🔐 Security Features
- **One Voter, One Vote**: Enforced by smart contract logic and wallet mapping.
- **Aadhaar/ID Verification**: Prevents duplicate account creation.
- **Session Monitoring**: Blocks multiple faces in the frame during voting.
- **Immutable Ledger**: Every vote is public and verifiable on the blockchain explorer.

## 📜 License
MIT
