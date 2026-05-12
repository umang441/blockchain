import os
from web3 import Web3
from dotenv import load_dotenv

load_dotenv()

# Configuration
rpc_url = os.getenv("RPC_URL", "http://127.0.0.1:7545")
contract_address = os.getenv("CONTRACT_ADDRESS")
private_key = os.getenv("PRIVATE_KEY")

w3 = Web3(Web3.HTTPProvider(rpc_url))

# Check connection
if w3.is_connected():
    print(f"Connected to blockchain at {rpc_url}")
else:
    print("Failed to connect")
    exit()

def get_balance(address):
    balance_wei = w3.eth.get_balance(address)
    balance_eth = w3.from_wei(balance_wei, 'ether')
    return balance_eth

def main():
    # Example: Get block number
    print(f"Current Block Number: {w3.eth.block_number}")

    if contract_address:
        # Simplified ABI for getValue
        abi = [{"inputs": [], "name": "getValue", "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}], "stateMutability": "view", "type": "function"}]
        contract = w3.eth.contract(address=contract_address, abi=abi)
        val = contract.functions.getValue().call()
        print(f"Contract Value: {val}")
    else:
        print("CONTRACT_ADDRESS not set in .env")

if __name__ == "__main__":
    main()
