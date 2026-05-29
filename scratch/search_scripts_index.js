const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const lines = content.split('\n');

console.log("Searching for script tags in index.html...");
lines.forEach((line, idx) => {
  if (line.includes('<script') || line.includes('src=')) {
    console.log(`${idx + 1}: ${line.trim()}`);
  }
});
