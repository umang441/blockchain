#!/bin/bash
# Deploy Chaincode to Test Network

echo "Deploying Javascript Chaincode..."

cd fabric-samples/test-network

./network.sh deployCC -ccn basic -ccp ../../chaincode-javascript/ -ccl javascript
