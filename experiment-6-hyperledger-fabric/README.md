# Experiment 6: Hyperledger Fabric Chaincode Deployment

## Objective
To set up a permissioned blockchain using Hyperledger Fabric and deploy a smart contract (Chaincode).

## Prerequisites
- Docker and Docker Compose installed
- Go (for Fabric binaries)
- Node.js (for chaincode)
- Linux/MacOS (Windows users should use WSL2)

## Setup Instructions

1. **Install Fabric Samples**:
   ```bash
   curl -sSL https://bit.ly/2ysbOFE | bash -s
   ```
2. **Setup Network**:
   ```bash
   chmod +x setup.sh deploy.sh
   ./setup.sh
   ```
3. **Deploy Chaincode**:
   ```bash
   ./deploy.sh
   ```
4. **Interact with Chaincode**:
   Use `peer chaincode query` and `peer chaincode invoke` commands.

## Chaincode Functions
- `CreateAsset`: Add a new asset to the ledger.
- `ReadAsset`: Retrieve asset details.
- `UpdateAsset`: Modify an existing asset.
- `DeleteAsset`: Remove an asset from the world state.

## Key Concepts
- **Channel**: Private communication path between network members.
- **Peer**: Node that hosts ledger and smart contracts.
- **Orderer**: Node that orders transactions into blocks.
- **World State**: Current value of all assets.
