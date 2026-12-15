const { defineConfig } = require('cypress');
const { readdirSync } = require('node:fs');

module.exports = defineConfig({
  numTestsKeptInMemory: 0,
  trashAssetsBeforeRuns: false,
  expose: {
    chartDemoPages: readdirSync('demo').filter(name => name.endsWith('.html') && name !== 'index.html').sort(),
    compatibilityPages: readdirSync('test/fixtures/reference-pages').filter(name => name.endsWith('.html')).sort()
  },
  e2e: { baseUrl: 'http://localhost:4200', specPattern: 'test/cypress/e2e/*.cy.js', supportFile: 'test/cypress/support/e2e.js' }
});