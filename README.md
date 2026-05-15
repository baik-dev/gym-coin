# 🏋️ Gym Credit Token System — Gym Coin (GC)

A decentralized gym credit ecosystem built on Ethereum using ERC-20 tokens, Solidity smart contracts, and a modern React dashboard.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start — Local Development](#quick-start--local-development)
- [Deploy to Sepolia Testnet](#deploy-to-sepolia-testnet)
- [Testing Smart Contracts](#testing-smart-contracts)
- [Frontend Features](#frontend-features)
- [Smart Contract Reference](#smart-contract-reference)
- [Environment Variables](#environment-variables)
- [Troubleshooting](#troubleshooting)

---

## Overview

**Gym Coin (GC)** is an ERC-20 token used as the credit currency for a gym network. Users can:

- 🔐 **Connect** their MetaMask wallet
- 📝 **Register** a gym profile (stored on-chain)
- 💰 **Buy** GC tokens using ETH
- 💱 **Sell** GC tokens back for ETH
- ↗️ **Transfer** GC tokens to other users
- 📊 **View** real-time balances and exchange rates

---

## Tech Stack

| Layer       | Technology                                      |
|-------------|------------------------------------------------|
| Blockchain  | Solidity ^0.8.20, OpenZeppelin ERC-20          |
| Dev Tools   | Hardhat, ethers.js                             |
| Network     | Sepolia Testnet                                |
| Frontend    | React 18, Vite, Tailwind CSS, Framer Motion    |
| Wallet      | MetaMask (via ethers.js BrowserProvider)       |

---

## Project Structure

```
gym-coin/
├── contracts/
│   ├── UserProfile.sol     # User registration contract
│   └── GymCoin.sol         # ERC-20 token contract
├── scripts/
│   └── deploy.js           # Deployment script
├── test/
│   └── GymCoin.test.js     # Contract unit tests
├── hardhat.config.js
├── package.json
├── .env.example
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── index.css
    │   ├── hooks/
    │   │   └── useWallet.js        # Wallet state hook
    │   ├── services/
    │   │   └── web3.js             # Contract interaction layer
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── StatCard.jsx
    │   │   └── LoadingSpinner.jsx
    │   └── pages/
    │       ├── LandingPage.jsx
    │       ├── RegisterPage.jsx
    │       ├── Dashboard.jsx
    │       ├── ProfileSection.jsx
    │       ├── BuySellSection.jsx
    │       └── TransferSection.jsx
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## Quick Start — Local Development

### Prerequisites

- [Node.js](https://nodejs.org) v18+
- [MetaMask](https://metamask.io) browser extension
- Git

---

### Step 1: Clone & Install (Contracts)

```bash
# From the gym-coin/ root directory
npm install
```

### Step 2: Start Local Hardhat Node

Open a **new terminal** and run:

```bash
npx hardhat node
```

This starts a local Ethereum node at `http://127.0.0.1:8545`.  
Copy one of the printed private keys — you'll need it for MetaMask.

### Step 3: Deploy Contracts Locally

In a second terminal (keep the node running):

```bash
npm run deploy:local
```

You'll see output like:
```
✅ UserProfile deployed to: 0xabc...
✅ GymCoin deployed to:     0xdef...
📁 Contract addresses saved to frontend/src/contracts/addresses.json
```

### Step 4: Configure MetaMask for Local Network

1. Open MetaMask → **Add Network** → **Add a network manually**
2. Fill in:
   - **Network name**: Hardhat Local
   - **RPC URL**: `http://127.0.0.1:8545`
   - **Chain ID**: `31337`
   - **Currency**: ETH
3. **Import Account**: Use one of the private keys printed by `npx hardhat node`

### Step 5: Configure Frontend

```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env` and paste the deployed addresses:

```env
VITE_USER_PROFILE_ADDRESS=0xYourUserProfileAddress
VITE_GYM_COIN_ADDRESS=0xYourGymCoinAddress
VITE_CHAIN_ID=31337
VITE_NETWORK_NAME=localhost
```

> **Note**: If the deploy script auto-generated `frontend/src/contracts/addresses.json`,
> the app can also read from there. Still set `.env` for reliability.

### Step 6: Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

---

## Deploy to Sepolia Testnet

### Step 1: Get Sepolia ETH

Visit any Sepolia faucet:
- https://sepoliafaucet.com
- https://faucet.sepolia.dev
- https://www.alchemy.com/faucets/ethereum-sepolia

### Step 2: Get an RPC URL

Sign up at [Alchemy](https://dashboard.alchemy.com) or [Infura](https://infura.io) and create a Sepolia project.  
Copy the HTTPS endpoint.

### Step 3: Configure Environment

In `gym-coin/.env` (copy from `.env.example`):

```env
PRIVATE_KEY=your_wallet_private_key_without_0x
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY
ETHERSCAN_API_KEY=optional_for_verification
```

> ⚠️ **Never commit your private key.** `.env` is in `.gitignore`.

### Step 4: Deploy

```bash
npm run deploy:sepolia
```

Output will show your contract addresses. The script also writes them to:
- `frontend/src/contracts/addresses.json`

### Step 5: Update Frontend .env

```env
VITE_USER_PROFILE_ADDRESS=0xYourSepoliaUserProfileAddress
VITE_GYM_COIN_ADDRESS=0xYourSepoliaGymCoinAddress
VITE_CHAIN_ID=11155111
VITE_NETWORK_NAME=sepolia
```

### Step 6: (Optional) Verify on Etherscan

```bash
npx hardhat verify --network sepolia 0xYourGymCoinAddress \
  1000000 \
  1000000000000000 \
  800000000000000
```

---

## Testing Smart Contracts

Run the full test suite:

```bash
npm test
```

Tests cover:
- ✅ User registration (success, duplicate wallet, duplicate username, empty fields)
- ✅ GymCoin buy (success, wrong ETH amount, owner out of tokens)
- ✅ GymCoin sell (success, insufficient balance, contract out of ETH)
- ✅ Token transfer between users
- ✅ Rate updates (owner only)

---

## Frontend Features

| Feature              | Description                                      |
|----------------------|--------------------------------------------------|
| 🔌 Connect Wallet    | MetaMask integration with auto-session restore   |
| 📝 Register          | On-chain profile with username + email           |
| 📊 Dashboard         | Live GC balance, ETH balance, exchange rates     |
| 💰 Buy GC            | Buy tokens with real-time cost calculator        |
| 💱 Sell GC           | Sell tokens back for ETH                         |
| ↗️ Transfer GC       | Send to any address with address validation      |
| 🔄 Refresh           | Manual balance refresh button                    |
| ❌ Disconnect        | Disconnect wallet and clear session              |

---

## Smart Contract Reference

### UserProfile

| Function | Description |
|----------|-------------|
| `registerUser(username, email)` | Register wallet with profile |
| `getUser(address)` | Get profile for any address |
| `isUserRegistered(address)` | Check registration status |
| `isUsernameAvailable(username)` | Check if username is taken |

### GymCoin (ERC-20)

| Function | Description |
|----------|-------------|
| `buy(gcAmount)` payable | Buy GC tokens with ETH |
| `sell(gcAmount)` | Sell GC tokens for ETH |
| `transfer(to, amount)` | Transfer GC to another address |
| `setRates(sellRate, buyRate)` | Update rates (owner only) |
| `withdrawETH(amount)` | Withdraw ETH reserves (owner only) |
| `balanceOf(address)` | Get GC balance |
| `sellRate()` | Current buy price (ETH/GC) |
| `buyRate()` | Current sell price (ETH/GC) |

**Default rates:**
- Buy rate: **0.001 ETH** per GC (user pays)
- Sell rate: **0.0008 ETH** per GC (user receives)

---

## Environment Variables

### Contracts (`gym-coin/.env`)

| Variable | Description |
|----------|-------------|
| `PRIVATE_KEY` | Deployer wallet private key |
| `SEPOLIA_RPC_URL` | Alchemy/Infura Sepolia endpoint |
| `ETHERSCAN_API_KEY` | For contract verification (optional) |

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_GYM_COIN_ADDRESS` | Deployed GymCoin contract address |
| `VITE_USER_PROFILE_ADDRESS` | Deployed UserProfile contract address |
| `VITE_CHAIN_ID` | `31337` (local) or `11155111` (Sepolia) |
| `VITE_NETWORK_NAME` | `localhost` or `sepolia` |

---

## Troubleshooting

**"MetaMask not installed"**  
→ Install MetaMask from https://metamask.io

**"Incorrect ETH amount sent"**  
→ The ETH value doesn't match `gcAmount × sellRate`. This is auto-calculated by the frontend.

**"Contract address not configured"**  
→ You haven't added contract addresses to `frontend/.env`. Run the deploy script first.

**"Nonce too high" on Hardhat local**  
→ MetaMask has stale nonces. Go to MetaMask → Settings → Advanced → Reset Account.

**Transaction pending forever**  
→ Increase gas limit in MetaMask, or check the network RPC is working.

---

## 📜 License

MIT — Free for educational and commercial use.

---

*Built for university demonstration. Uses Sepolia testnet — no real ETH involved.*
