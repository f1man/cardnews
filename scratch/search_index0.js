const fs = require('fs');
const files = ['js/app.js', 'js/tab-maker.js'];

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    if (line.includes('slides[0]') || line.includes('activeIndex === 0') || line.includes('index === 0') || line.includes('index == 0')) {
      console.log(`${file}:${idx + 1}: ${line.trim()}`);
    }
  });
});
