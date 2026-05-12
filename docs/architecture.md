# Blockchain Lab Architecture

## Ethereum Local Development (Exp 1, 2, 3)

```mermaid
graph LR
    A[Truffle CLI] --> B[Solidity Contracts]
    B --> C[Truffle Compiler]
    C --> D[Truffle Migrations]
    D --> E[Ganache Local Blockchain]
    F[MetaMask] --> E
    G[Web Browser] --> F
```

## Testnet Interaction (Exp 4)

```mermaid
graph TD
    A[Web3.js / Web3.py] --> B[Infura / Alchemy API]
    B --> C[Ethereum Testnet - Sepolia]
    C --> D[Smart Contract]
```

## Hyperledger Fabric Architecture (Exp 6)

```mermaid
graph TD
    A[Client App] --> B[Fabric SDK]
    B --> C[Peer Nodes]
    C --> D[Chaincode]
    C --> E[Ledger/World State]
    F[Orderer Service] --> C
```

## Technology Stack Summary

| Layer | Technology |
|-------|------------|
| **Languages** | Solidity, JavaScript, Python |
| **Frameworks** | Truffle, Web3.js, Web3.py |
| **Blockchain** | Ganache, Sepolia Testnet, Hyperledger Fabric |
| **Tools** | MetaMask, Docker, Remix IDE |
