require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY,
  entitySecret: process.env.ENTITY_SECRET,
});

let walletSetId = null;

// Create Wallet
app.post('/api/create-wallet', async (req, res) => {
  try {
    if (!walletSetId) {
      const walletSetRes = await client.createWalletSet({
        name: `arc-dapp-set-${Date.now()}`,
      });
      walletSetId = walletSetRes.data.walletSet.id;
      console.log('✅ Wallet Set Created:', walletSetId);
    }
    const walletRes = await client.createWallets({
      walletSetId,
      blockchains: ['ARC-TESTNET'],
      count: 1,
      accountType: 'EOA',
    });
    const wallet = walletRes.data.wallets[0];
    res.json({ success: true, walletId: wallet.id, address: wallet.address });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Check Balance
app.post('/api/check-balance', async (req, res) => {
  try {
    const { walletId } = req.body;
    const balanceRes = await client.getWalletBalance({ walletId });
    const tokenBalances = balanceRes.data.tokenBalances || [];
    const usdcBalance = tokenBalances.find(t => t.token === 'USDC');
    res.json({
      success: true,
      balances: { usdc: usdcBalance ? usdcBalance.amount : '0' },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Withdraw
app.post('/api/withdraw', async (req, res) => {
  try {
    const { walletId, destinationAddress } = req.body;
    const balanceRes = await client.getWalletBalance({ walletId });
    const usdcBalance = balanceRes.data.tokenBalances?.find(t => t.token === 'USDC');
    if (!usdcBalance || parseFloat(usdcBalance.amount) === 0) {
      return res.json({ success: false, error: 'No USDC balance' });
    }
    const transferRes = await client.createTransfer({
      walletId,
      destinationAddress,
      tokenId: 'USDC',
      amount: usdcBalance.amount,
    });
    res.json({
      success: true,
      transactionId: transferRes.data.transactionId,
      amount: usdcBalance.amount,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log(`🔗 Arc Testnet | Explorer: https://testnet.arcscan.app/`);
});