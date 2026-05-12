# Troubleshooting Guide

## MetaMask Issues

### 1. "Nonce too high" or "Transaction failed"
- **Fix**: Go to MetaMask Settings -> Advanced -> Clear activity tab data. This resets the local nonce tracker.

### 2. Cannot connect to Ganache
- **Fix**: Check if RPC URL is `http://127.0.0.1:7545`. Ensure Ganache is running and matches the Chain ID (usually 1337 or 5777).

## Truffle Issues

### 1. `truffle compile` errors
- **Fix**: Check Solidity version in `truffle-config.js` and the contract's `pragma` statement. Ensure they match.

### 2. Migration fails
- **Fix**: Ensure the account in `truffle-config.js` has enough ETH. For Ganache, this is usually automatic.

## Hyperledger Fabric Issues

### 1. Docker containers not starting
- **Fix**: Ensure Docker Desktop is running. Run `docker system prune` if needed to clear old images/containers.

### 2. WSL2 Issues (Windows)
- **Fix**: Ensure you are running commands inside the WSL2 terminal (Ubuntu/Debian) and not the standard PowerShell/CMD.

## Web3.py Issues

### 1. Connection failed
- **Fix**: Check the `RPC_URL` in `.env`. Ensure your internet is working for testnets or Ganache is running for local tests.
