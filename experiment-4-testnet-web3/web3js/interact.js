require('dotenv').config();
const { Web3 } = require('web3');

// Provider URL from .env
const RPC_URL = process.env.RPC_URL || "http://127.0.0.1:7545";
const web3 = new Web3(RPC_URL);

const contractABI = [
	{
		"inputs": [],
		"name": "getValue",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_value",
				"type": "uint256"
			}
		],
		"name": "setValue",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	}
];
const contractAddress = process.env.CONTRACT_ADDRESS;

async function main() {
    const accounts = await web3.eth.getAccounts();
    console.log("Using account:", accounts[0]);

    const balance = await web3.eth.getBalance(accounts[0]);
    console.log("Balance:", web3.utils.fromWei(balance, 'ether'), "ETH");

    if (contractAddress) {
        const contract = new web3.eth.Contract(contractABI, contractAddress);
        const val = await contract.methods.getValue().call();
        console.log("Current Contract Value:", val.toString());
    } else {
        console.log("CONTRACT_ADDRESS not set in .env. Skipping contract interaction.");
    }
}

main().catch(console.error);
