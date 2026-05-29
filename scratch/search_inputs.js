const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const lines = content.split('\n');

console.log("Searching for edit-main and edit-sub in index.html...");
lines.forEach((line, idx) => {
  if (line.includes('edit-main') || line.includes('edit-sub')) {
    console.log(`${idx + 1}: ${line.trim()}`);
  }
});
