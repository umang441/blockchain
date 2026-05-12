const Storage = artifacts.require("Storage");

contract("Storage", (accounts) => {
  it("should store a value", async () => {
    const storageInstance = await Storage.deployed();

    // Set value to 89
    await storageInstance.store(89, { from: accounts[0] });

    // Get stored value
    const storedData = await storageInstance.retrieve();

    assert.equal(storedData, 89, "The value 89 was not stored.");
  });
});
