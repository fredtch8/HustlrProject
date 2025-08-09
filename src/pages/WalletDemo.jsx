import React, { useEffect, useState } from "react";

const networks = {
  "0x1": "Ethereum Mainnet",
  "0x89": "Polygon Mainnet",
};

function WalletDemo() {
  const [account, setAccount] = useState(null);
  const [network, setNetwork] = useState(null);
  const [txStatus, setTxStatus] = useState(null);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setAccount(accounts[0]);
        const chainId = await window.ethereum.request({
          method: "eth_chainId",
        });
        setNetwork(networks[chainId] || "Unknown Network");
      } catch (error) {
        alert("Connection rejected.");
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setNetwork(null);
    setTxStatus(null);
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
        } else {
          disconnectWallet();
        }
      });

      window.ethereum.on("chainChanged", (chainId) => {
        setNetwork(networks[chainId] || "Unknown Network");
      });
    }
  }, []);

  const startTransaction = () => {
    if (!account) {
      alert("Connect your wallet first");
      return;
    }
    setTxStatus("pending");

    setTimeout(() => {
      setTxStatus("confirm");
    }, 2000);

    setTimeout(() => {
      setTxStatus("success");
    }, 5000);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Blockchain Wallet Demo</h1>

      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p>
            Connected account: <b>{account}</b>
          </p>
          <p>
            Network: <b>{network}</b>
          </p>
          <button onClick={disconnectWallet}>Disconnect Wallet</button>
        </>
      )}

      <hr />

      <button onClick={startTransaction} disabled={!account}>
        Start Transaction
      </button>

      {txStatus === "pending" && (
        <p style={{ color: "orange" }}>Transaction pending...</p>
      )}
      {txStatus === "confirm" && (
        <p style={{ color: "blue" }}>
          Please confirm transaction in your wallet.
        </p>
      )}
      {txStatus === "success" && (
        <p style={{ color: "green" }}>Minted! Transaction successful.</p>
      )}
    </div>
  );
}

export default WalletDemo;
