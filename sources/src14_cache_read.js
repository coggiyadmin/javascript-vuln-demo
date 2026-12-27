const { execSync } = require('child_process');
const { createClient } = require('redis');
const client = createClient();
async function handle(key) {
  const v = await client.get(key); // SOURCE cache read (second-order)
  execSync('echo ' + v); // SINK
}
module.exports = { handle };
