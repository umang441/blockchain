# Experiment 1: Introduction to Truffle and Local Blockchain

## Objective
To initialize a Truffle project and deploy a simple smart contract on a local blockchain (Ganache).

## Prerequisites
- Node.js installed
- Truffle installed (`npm install -g truffle`)
- Ganache GUI or Ganache-CLI installed

## Setup Instructions

1. **Start Ganache**: Open Ganache and ensure it's running on `http://127.0.0.1:7545`.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Compile Smart Contracts**:
   ```bash
   truffle compile
   ```
4. **Deploy to Ganache**:
   ```bash
   truffle migrate --network development
   ```
5. **Run Tests**:
   ```bash
   truffle test
   ```

## Contract Details
- **Storage.sol**: A simple contract with `store()` and `retrieve()` functions to handle a single unsigned integer.

## Commands used
- `truffle init`: Initializes a new truffle project.
- `truffle compile`: Compiles Solidity contracts.
- `truffle migrate`: Deploys contracts to the specified network.
- `truffle console`: Opens an interactive console to interact with contracts.
