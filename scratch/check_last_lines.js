const fs = require('fs');
const content = fs.readFileSync('js/tab-maker.js', 'utf8');
const lines = content.split('\n');

console.log("Last 15 lines of tab-maker.js:");
for (let i = lines.length - 15; i < lines.length; i++) {
  console.log(`${i+1}: ${lines[i]}`);
}
