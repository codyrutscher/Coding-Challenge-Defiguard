import React, { useState, useEffect } from "react";
import Web3 from "web3";
import "./Wallet.css";

const Wallet = () => {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState("0");
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [transactionHash, setTransactionHash] = useState("");
  const [error, setError] = useState("");
  const [networkInfo, setNetworkInfo] = useState({ name: "", chainId: "" });
  const [gasPrice, setGasPrice] = useState("0");
  const [estimatedFee, setEstimatedFee] = useState("0");
  const [isValidAddress, setIsValidAddress] = useState(true);

  // Get network information
  const getNetworkInfo = async (web3Instance) => {
    try {
      const chainId = await web3Instance.eth.getChainId();
      const networkNames = {
        1: "Ethereum Mainnet",
        5: "Goerli Testnet",
        11155111: "Sepolia Testnet",
        137: "Polygon Mainnet",
        80001: "Polygon Mumbai",
      };

      setNetworkInfo({
        name: networkNames[chainId] || `Network ${chainId}`,
        chainId: chainId.toString(),
      });
    } catch (error) {
      console.error("Failed to get network info:", error);
    }
  };

  // Update gas price and fee estimation
  const updateGasInfo = async (web3Instance) => {
    try {
      const gasPrice = await web3Instance.eth.getGasPrice();
      const gasPriceGwei = web3Instance.utils.fromWei(gasPrice, "gwei");

      // Calculate estimated fee using Web3.js BN
      const gasPriceBN = web3Instance.utils.toBN(gasPrice);
      const gasLimitBN = web3Instance.utils.toBN(21000);
      const estimatedFeeBN = gasPriceBN.mul(gasLimitBN);
      const estimatedFee = web3Instance.utils.fromWei(estimatedFeeBN, "ether");

      setGasPrice(parseFloat(gasPriceGwei).toFixed(2));
      setEstimatedFee(parseFloat(estimatedFee).toFixed(6));
    } catch (error) {
      console.error("Failed to get gas info:", error);
    }
  };

  // Validate Ethereum address
  const validateAddress = (address) => {
    if (!address) return true;
    const isValid = web3 ? web3.utils.isAddress(address) : false;
    setIsValidAddress(isValid);
    return isValid;
  };

  // Connect to MetaMask
  const connectWallet = async () => {
    try {
      if (window.ethereum) {
        const web3Instance = new Web3(window.ethereum);
        await window.ethereum.request({ method: "eth_requestAccounts" });

        const accounts = await web3Instance.eth.getAccounts();
        const balance = await web3Instance.eth.getBalance(accounts[0]);

        setWeb3(web3Instance);
        setAccount(accounts[0]);
        setBalance(web3Instance.utils.fromWei(balance, "ether"));
        setIsConnected(true);
        setError("");

        // Get additional network information
        await getNetworkInfo(web3Instance);
        await updateGasInfo(web3Instance);
      } else {
        setError("MetaMask not detected. Please install MetaMask.");
      }
    } catch (error) {
      setError("Failed to connect wallet: " + error.message);
    }
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    setWeb3(null);
    setAccount("");
    setBalance("0");
    setIsConnected(false);
    setTransactionHash("");
    setError("");
    setNetworkInfo({ name: "", chainId: "" });
    setGasPrice("0");
    setEstimatedFee("0");
    setRecipient("");
    setAmount("");
  };

  // Format address for display
  const formatAddress = (address) => {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  // Copy to clipboard
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      // Could add a toast notification here
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  // Send ETH
  const sendTransaction = async () => {
    if (!web3 || !account || !recipient || !amount) {
      setError("Please fill in all fields");
      return;
    }

    if (!validateAddress(recipient)) {
      setError("Please enter a valid Ethereum address");
      return;
    }

    // Check if amount exceeds balance using Web3.js BN
    const amountBN = web3.utils.toBN(web3.utils.toWei(amount, "ether"));
    const balanceBN = web3.utils.toBN(web3.utils.toWei(balance, "ether"));

    if (amountBN.gt(balanceBN)) {
      setError("Insufficient balance");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const gasPrice = await web3.eth.getGasPrice();
      const transaction = {
        from: account,
        to: recipient,
        value: web3.utils.toWei(amount, "ether"),
        gas: 21000,
        gasPrice: gasPrice,
      };

      const result = await web3.eth.sendTransaction(transaction);
      setTransactionHash(result.transactionHash);

      // Update balance and gas info after transaction
      const newBalance = await web3.eth.getBalance(account);
      setBalance(web3.utils.fromWei(newBalance, "ether"));
      await updateGasInfo(web3);

      // Clear form
      setRecipient("");
      setAmount("");
    } catch (error) {
      setError("Transaction failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Update balance and gas info periodically
  useEffect(() => {
    if (web3 && account) {
      const interval = setInterval(async () => {
        try {
          const balance = await web3.eth.getBalance(account);
          setBalance(web3.utils.fromWei(balance, "ether"));
          await updateGasInfo(web3);
        } catch (error) {
          console.error("Failed to update wallet info:", error);
        }
      }, 15000); // Update every 15 seconds

      return () => clearInterval(interval);
    }
  }, [web3, account]);

  return (
    <div className="wallet-container">
      <div className="wallet-card">
        <div className="wallet-header">
          <h1>Ethereum Wallet</h1>
          <p className="wallet-subtitle">
            Secure ETH transactions powered by Web3
          </p>
        </div>

        {!isConnected ? (
          <div className="connect-section">
            <div className="connect-icon">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2L2 7L12 12L22 7L12 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 17L12 22L22 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 12L12 17L22 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Connect Your Wallet</h3>
            <p className="white-text">
              Connect with MetaMask to access your Ethereum wallet and start
              managing your ETH.
            </p>
            <button onClick={connectWallet} className="connect-btn">
              <span className="btn-icon">🦊</span>
              Connect MetaMask
            </button>
          </div>
        ) : (
          <div className="wallet-content">
            {/* Network & Account Info */}
            <div className="info-grid">
              <div className="info-card">
                <div className="info-header">
                  <h3>Account</h3>
                  <button
                    onClick={disconnectWallet}
                    className="disconnect-btn"
                    title="Disconnect wallet"
                  >
                    ✕
                  </button>
                </div>
                <div className="account-details">
                  <div className="address-section">
                    <span className="label">Address</span>
                    <div className="address-display">
                      <span className="address-short">
                        {formatAddress(account)}
                      </span>
                      <button
                        onClick={() => copyToClipboard(account)}
                        className="copy-btn"
                        title="Copy full address"
                      >
                        📋
                      </button>
                    </div>
                  </div>
                  <div className="balance-section">
                    <span className="label">Balance</span>
                    <span className="balance-amount">
                      {parseFloat(balance).toFixed(6)} ETH
                    </span>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <h3>Network</h3>
                <div className="network-details">
                  <div className="network-info">
                    <span className="label">Network</span>
                    <span className="network-name">{networkInfo.name}</span>
                  </div>
                  <div className="gas-info">
                    <span className="label">Gas Price</span>
                    <span className="gas-price">{gasPrice} Gwei</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Send Transaction */}
            <div className="transaction-section">
              <h3>Send Transaction</h3>
              <div className="form-container">
                <div className="form-group">
                  <label htmlFor="recipient">Recipient Address</label>
                  <input
                    id="recipient"
                    type="text"
                    value={recipient}
                    onChange={(e) => {
                      setRecipient(e.target.value);
                      validateAddress(e.target.value);
                    }}
                    placeholder="0x742d35Cc6634C0532925a3b8D4C9db96590c6C87"
                    className={`form-input ${!isValidAddress ? "invalid" : ""}`}
                  />
                  {!isValidAddress && (
                    <span className="validation-error">
                      Invalid Ethereum address
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="amount">Amount (ETH)</label>
                  <div className="amount-input-container">
                    <input
                      id="amount"
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.0"
                      step="0.000001"
                      min="0"
                      max={balance}
                      className="form-input"
                    />
                    <button
                      onClick={() => {
                        const maxAmount = Math.max(
                          0,
                          parseFloat(balance) - parseFloat(estimatedFee)
                        );
                        setAmount(maxAmount.toFixed(6));
                      }}
                      className="max-btn"
                      type="button"
                      disabled={parseFloat(balance) <= parseFloat(estimatedFee)}
                    >
                      MAX
                    </button>
                  </div>
                </div>

                {amount && estimatedFee && (
                  <div className="transaction-summary">
                    <div className="summary-row">
                      <span>Amount:</span>
                      <span>{amount} ETH</span>
                    </div>
                    <div className="summary-row">
                      <span>Estimated Fee:</span>
                      <span>{estimatedFee} ETH</span>
                    </div>
                    <div className="summary-row total">
                      <span>Total:</span>
                      <span>
                        {(
                          parseFloat(amount) + parseFloat(estimatedFee)
                        ).toFixed(6)}{" "}
                        ETH
                      </span>
                    </div>
                  </div>
                )}

                <button
                  onClick={sendTransaction}
                  disabled={loading || !recipient || !amount || !isValidAddress}
                  className="send-btn"
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <span className="btn-icon">⚡</span>
                      Send Transaction
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Transaction Result */}
            {transactionHash && (
              <div className="transaction-result">
                <div className="success-icon">✅</div>
                <h3>Transaction Successful</h3>
                <div className="tx-details">
                  <div className="tx-hash-container">
                    <span className="label">Transaction Hash</span>
                    <div className="tx-hash-display">
                      <span className="tx-hash">
                        {formatAddress(transactionHash)}
                      </span>
                      <button
                        onClick={() => copyToClipboard(transactionHash)}
                        className="copy-btn"
                        title="Copy transaction hash"
                      >
                        📋
                      </button>
                    </div>
                  </div>
                  <a
                    href={`https://etherscan.io/tx/${transactionHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="etherscan-link"
                  >
                    View on Etherscan →
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wallet;
