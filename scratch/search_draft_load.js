const fs = require('fs');
const path = require('path');

const jsDir = 'js';
const files = fs.readdirSync(jsDir);

files.forEach(file => {
  if (file.endsWith('.js')) {
    const content = fs.readFileSync(path.join(jsDir, file), 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, idx) => {
      if (line.includes('kj_current_story_draft')) {
        console.log(`${file}:${idx + 1}: ${line.trim()}`);
      }
    });
  }
});
