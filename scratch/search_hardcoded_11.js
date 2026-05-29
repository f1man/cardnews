const fs = require('fs');
const files = ['js/app.js', 'js/tab-maker.js'];

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    // Search for hardcoded loop limits, conditions like === 11, < 11, etc.
    if (line.includes('11') || line.includes('10')) {
      if (line.includes('<') || line.includes('>') || line.includes('=') || line.includes('for') || line.includes('length')) {
        console.log(`${file}:${idx + 1}: ${line.trim()}`);
      }
    }
  });
});
