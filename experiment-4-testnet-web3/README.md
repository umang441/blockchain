# Experiment 4: Ethereum Testnets + Web3.js + Web3.py

## Objective
To interact with Ethereum testnets (Sepolia/Mumbai) using Web3.js (JavaScript) and Web3.py (Python).

## Setup Instructions

1. **Configure Environment**:
   - Copy `.env.example` to `.env`.
   - Add your Infura/Alchemy API Key and Private Key.
2. **Install Dependencies**:
   ```bash
   # For JS
   npm install
   # For Python
   pip install -r ../requirements.txt
   ```
3. **Run Web3.js Script**:
   ```bash
   node web3js/interact.js
   ```
4. **Run Web3.py Script**:
   ```bash
   python web3py/interact.py
   ```

## Key Tasks
- **Connect to RPC**: Establishing connection via Infura/Alchemy.
- **Check Balance**: Fetching ETH balance of an address.
- **Read Contract**: Calling `view` functions of a deployed contract.
- **Sign Transactions**: (Requires Private Key) Sending data to change state.

## Comparison Table

| Feature | Web3.js | Web3.py |
|---------|---------|---------|
| Language | JavaScript/TypeScript | Python |
| Best For | Frontend/Node.js backend | Data Science/Scripting/Backend |
| Async Support | Native Promises/Async-Await | Supported via AsyncWeb3 |
| Ecosystem | Large (NPM) | Robust (PyPI) |
