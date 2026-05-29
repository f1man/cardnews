const fs = require('fs');
const fileContent = fs.readFileSync('js/tab-maker.js', 'utf8');
const lines = fileContent.split('\n');

console.log("Searching for adjustPreviewScale...");
lines.forEach((line, idx) => {
  if (line.includes('adjustPreviewScale')) {
    console.log(`${idx + 1}: ${line.trim()}`);
  }
});
