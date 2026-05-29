const fs = require('fs');
const path = require('path');

const jsDir = 'js';
const files = fs.readdirSync(jsDir);

files.forEach(file => {
  if (file.endsWith('.js')) {
    const content = fs.readFileSync(path.join(jsDir, file), 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, idx) => {
      if (line.includes('slideMeta') || (line.includes('slides') && (line.includes('let ') || line.includes('var ') || line.includes('const ')))) {
        // limit print to declaration or modification lines
        if (line.includes('let ') || line.includes('var ') || line.includes('const ') || line.includes(' = ')) {
          console.log(`${file}:${idx + 1}: ${line.trim()}`);
        }
      }
    });
  }
});
