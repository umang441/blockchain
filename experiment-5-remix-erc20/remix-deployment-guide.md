# Experiment 5: Remix + ERC20 Cryptocurrency

## Objective
To create and deploy a custom ERC20 token named **LabCoin (LBC)** using Remix IDE and MetaMask.

## Contract Features
- **Name**: LabCoin
- **Symbol**: LBC
- **Total Supply**: 1,000,000 (Initial)
- **Standard**: ERC20 (OpenZeppelin)
- **Extra Features**: Mintable (Owner only) and Burnable.

## Deployment Steps via Remix

1. **Open Remix**: Go to [remix.ethereum.org](https://remix.ethereum.org).
2. **Create File**: Create a new file `LabCoin.sol` and paste the code from `contracts/LabCoin.sol`.
3. **Compile**: 
   - Go to "Solidity Compiler" tab.
   - Select version `0.8.20`.
   - Click "Compile LabCoin.sol".
4. **Deploy**:
   - Go to "Deploy & Run Transactions" tab.
   - **Environment**: Select "Injected Provider - MetaMask" (Ensure MetaMask is on Sepolia or Ganache).
   - **Contract**: Select `LabCoin`.
   - Click "Deploy".
5. **Interact**: 
   - Once deployed, expand the contract under "Deployed Contracts".
   - Test functions: `totalSupply`, `balanceOf`, `transfer`.

## Token Verification
- Copy the contract address from Remix.
- In MetaMask, click "Import Tokens".
- Paste the address. LBC should appear automatically.
