const fs = require('fs');
const content = fs.readFileSync('js/tab-maker.js', 'utf8');
const lines = content.split('\n');

console.log("Checking first and last lines of tab-maker.js wrapper...");
for (let i = 0; i < 30; i++) {
  console.log(`${i+1}: ${lines[i]}`);
}
console.log("...");
for (let i = lines.length - 20; i < lines.length; i++) {
  console.log(`${i+1}: ${lines[i]}`);
}
