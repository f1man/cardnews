const fs = require('fs');
const content = fs.readFileSync('js/tab-maker.js', 'utf8');

// Let's find any occurrences of listener registration at the top of the file
const lines = content.split('\n');
console.log("Checking lines close to LOGO_BASE64...");
for (let i = 0; i < 20; i++) {
  // Let's skip line 2 if it's very long
  const line = lines[i];
  if (line.length < 500) {
    console.log(`${i+1}: ${line}`);
  } else {
    console.log(`${i+1}: [very long line, length=${line.length}]`);
  }
}
