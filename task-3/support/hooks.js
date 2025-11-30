/**
 * Cucumber Hooks
 * Setup and teardown for test scenarios
 */
const { Before, After, BeforeAll, AfterAll, setDefaultTimeout } = require('@cucumber/cucumber');

// Set default timeout to 30 seconds for all steps
setDefaultTimeout(30 * 1000);

// Create a shared world instance
let world;

BeforeAll(async function() {
  // Global setup if needed
  console.log('Starting test suite...');
});

Before(async function() {
  // Create new world instance for each scenario
  const World = require('./world');
  world = new World();
  await world.init();
  
  // Attach world to scenario context
  this.world = world;
  this.loginPage = world.loginPage;
  this.inventoryPage = world.inventoryPage;
  this.page = world.page;
});

After(async function() {
  // Cleanup after each scenario
  if (world) {
    await world.cleanup();
  }
});

AfterAll(async function() {
  // Global teardown if needed
  console.log('Test suite completed.');
});

