const Counter = artifacts.require("Counter");

module.exports = async function(callback) {
  try {
    const counter = await Counter.deployed();
    
    console.log("Initial count:", (await counter.getCount()).toString());
    
    console.log("Incrementing...");
    await counter.increment();
    
    console.log("New count:", (await counter.getCount()).toString());
    
    callback();
  } catch (error) {
    console.error(error);
    callback(error);
  }
}
