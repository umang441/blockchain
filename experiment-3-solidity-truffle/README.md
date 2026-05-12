# Experiment 3: Solidity Smart Contract + Truffle Deployment

## Objective
To develop multiple Solidity smart contracts and deploy them using the Truffle framework.

## Contracts
1. **Counter.sol**: A contract to increment, decrement, and fetch a counter value.
2. **Storage.sol**: A contract to store and retrieve string data.
3. **Voting.sol**: A basic voting system with candidates and vote tracking.

## Setup & Deployment

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Compile**:
   ```bash
   truffle compile
   ```
3. **Migrate (Deploy)**:
   Ensure Ganache is running on port 7545.
   ```bash
   truffle migrate --network development
   ```
4. **Interact via Script**:
   ```bash
   truffle exec scripts/interact.js --network development
   ```
5. **Run Tests**:
   ```bash
   truffle test
   ```

## Key Concepts
- **State Variables**: Variables stored permanently in contract storage.
- **Mappings**: Key-value pairs (e.g., `voters` to check if an address has voted).
- **Events**: Mechanism to log data to the blockchain.
- **Require**: Used for validation and error handling.
