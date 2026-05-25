const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://bugbank.netlify.app/",
    experimentalStudio: true,
    defaultCommandTimeout: 10000,
    responseTimeout: 30000,
    requestTimeout: 30000,
    setupNodeEvents(on, config) {},
  },
  env: {
    snapshotOnly: true
  }
});