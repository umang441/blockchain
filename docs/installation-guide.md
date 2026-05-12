# Installation Guide

## General Prerequisites

Ensure you have the following installed on your system:

### 1. Node.js & NPM
- Download from: [nodejs.org](https://nodejs.org)
- Verify: `node -v` and `npm -v`

### 2. Python
- Download from: [python.org](https://python.org)
- Verify: `python --version`

### 3. Docker (For Hyperledger Fabric)
- Download from: [docker.com](https://www.docker.com/products/docker-desktop/)
- Ensure Docker Desktop is running.

### 4. Git
- Download from: [git-scm.com](https://git-scm.com)

### 5. Truffle Suite
- Install globally:
  ```bash
  npm install -g truffle
  ```

### 6. Ganache
- Download Ganache GUI: [trufflesuite.com/ganache](https://trufflesuite.com/ganache)
- Or install CLI: `npm install -g ganache-cli`

### 7. MetaMask
- Install the browser extension from [metamask.io](https://metamask.io).

## Repository Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd blockchain-lab-experiments
   ```
2. Install root dependencies:
   ```bash
   npm install
   pip install -r requirements.txt
   ```
