const Counter = artifacts.require("Counter");
const Storage = artifacts.require("Storage");
const Voting = artifacts.require("Voting");

module.exports = function (deployer) {
  deployer.deploy(Counter);
  deployer.deploy(Storage);
  deployer.deploy(Voting);
};
