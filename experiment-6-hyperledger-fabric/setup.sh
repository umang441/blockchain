#!/bin/bash
# Hyperledger Fabric Test Network Setup

echo "Starting Hyperledger Fabric Test Network..."

# Download Fabric samples, binaries and docker images
# curl -sSL https://bit.ly/2ysbOFE | bash -s

cd fabric-samples/test-network

# Bring down any existing network
./network.sh down

# Bring up the network with a channel
./network.sh up createChannel -c mychannel -ca
