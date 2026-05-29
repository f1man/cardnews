const fs = require('fs');

const fileContent = fs.readFileSync('js/tab-maker.js', 'utf8');
const lines = fileContent.split('\n');

console.log("Searching for slide list, rendering, or delete functions...");
lines.forEach((line, idx) => {
  const lineNum = idx + 1;
  // Look for function declarations or key rendering blocks
  if (line.includes('function ') || line.includes('const ') || line.includes('let ')) {
    if (line.includes('render') || line.includes('slide') || line.includes('List') || line.includes('Delete') || line.includes('remove') || line.includes('create') || line.includes('font')) {
      console.log(`${lineNum}: ${line.trim()}`);
    }
  }
});
