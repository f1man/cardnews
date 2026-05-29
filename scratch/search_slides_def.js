const fs = require('fs');
const content = fs.readFileSync('js/tab-maker.js', 'utf8');
const lines = content.split('\n');

console.log("Searching for slides and slideMeta definitions...");
lines.forEach((line, idx) => {
  if (line.includes('const slides =') || line.includes('let slides =') || line.includes('const slideMeta =') || line.includes('let slideMeta =')) {
    console.log(`${idx + 1}: ${line.trim()}`);
  }
});
