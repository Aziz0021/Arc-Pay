# Arc DApp – Real‑Time Wallet on Arc Testnet

[![Arc Testnet](https://img.shields.io/badge/Arc-Testnet-5427C8)](https://testnet.arcscan.app/)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

A fully functional, real‑time decentralized application (DApp) built for the **Arc Testnet**. Connect your wallet (MetaMask, OKX, Trust), view live balances of USDC, USDT, and ETH (nonexistent on Arc), send native USDC (gas token), and interact with DeFi, AI, RWA, Social, and Trading features – all powered by ethers.js and Circle’s developer‑controlled wallets.

---

## ✨ Features

| Category | Features |
|----------|----------|
| **Wallet** | Connect MetaMask/OKX/Trust, auto‑switch to Arc Testnet, copy address, disconnect |
| **Balances** | Live USDC (native gas token with 6 decimals), USDT (ERC‑20), ETH (0.0000) |
| **Actions** | Send USDC (real on‑chain transactions), Swap (placeholder for DEX integration) |
| **Tabs** | DeFi (lend/borrow/yield/dashboard), AI (agents), RWA (tokenization), Social (groups/reputation), Trading (limit orders/leverage/FX) |
| **Design** | Dark theme with animated particles, glass‑morphism cards, gradient accents, responsive |
| **Social** | Twitter, Discord, GitHub |

---

## 🛠️ Tech Stack

- **Frontend**: HTML, CSS (vanilla), JavaScript (ES modules)
- **Blockchain Interaction**: [ethers.js](https://ethers.org/) (v6)
- **Wallet Integration**: MetaMask, OKX, Trust via `window.ethereum`
- **Backend (optional)**: Node.js + Express + Circle SDK (for future enhancements)
- **Hosting**: Any static server (Vercel, Netlify, or custom VPS with Nginx)

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher) – only needed if you use the optional backend
- A Web3 wallet (MetaMask, OKX, or Trust)
- Some testnet USDC from the [Circle Faucet](https://faucet.circle.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/arc-dapp.git
cd arc-dapp