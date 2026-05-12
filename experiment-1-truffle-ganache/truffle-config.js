module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",     // Localhost (default: none)
      port: 7545,            // Standard Ganache GUI port
      network_id: "*",       // Any network (default: none)
    },
  },

  // Set default mocha options here, use special reporters, etc.
  mocha: {
    // timeout: 100000
  },

  // Configure your compilers
  compilers: {
    solc: {
      version: "0.8.19",      // Downgraded from 0.8.20 to avoid PUSH0 opcode issues on Ganache
      settings: {
        optimizer: {
          enabled: false,
          runs: 200
        },
        evmVersion: "paris"   // Explicitly set EVM version to avoid Shanghai/PUSH0
      }
    }
  },
};
