# ETH Wallet Interface

A simple Web3.js-based wallet interface for sending and receiving ETH, integrated into the existing React application.

## Quick Access

🚀 **Start the app and go to:** `http://localhost:3000/wallet`

Or use the "Wallet" link in the navigation menu after starting the server with `npm start`.

## Features

- **Connect MetaMask**: Connect your MetaMask wallet to the application
- **View Balance**: Display your current ETH balance
- **Send ETH**: Send ETH to any Ethereum address
- **Transaction History**: View transaction hashes and links to Etherscan
- **Real-time Updates**: Balance updates automatically every 10 seconds

## Prerequisites

1. **MetaMask Extension**: Install MetaMask browser extension
2. **Test Network**: Switch to a test network (Goerli, Sepolia) for testing
3. **Test ETH**: Get test ETH from a faucet for testing transactions

## How to Use

### 1. Access the Wallet

There are two ways to access the wallet interface:

**Method 1: Direct URL Navigation**
- Start your development server: `npm start`
- Open your browser and navigate to: `http://localhost:3000/wallet`

**Method 2: Navigation Menu**
- Start your development server: `npm start`
- Open your browser and go to: `http://localhost:3000`
- Click the "Wallet" link in the top navigation menu

**Quick Start Guide:**
```bash
# 1. Install dependencies (if not already done)
npm install

# 2. Start the development server
npm start

# 3. Open browser to http://localhost:3000/wallet
# OR click "Wallet" in the navigation menu
```

### 2. Connect Your Wallet
- Click "Connect MetaMask" button
- Approve the connection request in MetaMask
- Your account address and balance will be displayed

### 3. Send ETH
- Enter the recipient's Ethereum address
- Enter the amount of ETH to send
- Click "Send ETH" and confirm the transaction in MetaMask
- Transaction hash will be displayed upon success

### 4. View Transactions
- Click the Etherscan link to view transaction details
- Balance will update automatically after successful transactions

## Security Notes

- **Test Networks Only**: Use test networks for development and testing
- **Never Share Private Keys**: The wallet interface only uses MetaMask, never exposing private keys
- **Verify Addresses**: Always double-check recipient addresses before sending
- **Gas Fees**: Transactions require gas fees (included automatically)

## Technical Details

- **Web3.js Version**: Latest version installed via npm
- **Network Support**: Works with any Ethereum-compatible network
- **Gas Limit**: Fixed at 21,000 for standard ETH transfers
- **Error Handling**: Comprehensive error messages for failed transactions

## Troubleshooting

### Common Issues

1. **MetaMask Not Detected**
   - Install MetaMask browser extension
   - Refresh the page after installation

2. **Connection Failed**
   - Check if MetaMask is unlocked
   - Ensure you're on a supported network

3. **Transaction Failed**
   - Check if you have sufficient balance (including gas fees)
   - Verify the recipient address is valid
   - Ensure you're connected to the correct network

4. **Balance Not Updating**
   - Wait for network confirmation (can take 15-30 seconds)
   - Refresh the page if needed

## Development

### Project Structure
The wallet interface consists of:
- `src/components/wallet/Wallet.js` - Main wallet component
- `src/components/wallet/Wallet.css` - Wallet styling  
- `src/pages/wallet/index.js` - Wallet page wrapper
- `src/App.js` - Updated with `/wallet` route
- `src/components/header/index.js` - Updated with "Wallet" navigation link

### Integration Details
The wallet has been fully integrated into your existing React application:
1. **Route added** to `src/App.js` for `/wallet` path
2. **Navigation link** added to the header component
3. **Responsive design** that matches your app's styling
4. **Professional UI** with dark theme and black borders

## Future Enhancements

- Transaction history display
- Multiple token support (ERC-20)
- Address book functionality
- QR code scanning for addresses
- Network switching within the interface