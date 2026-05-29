const fs = require('fs');
const content = fs.readFileSync('js/tab-maker.js', 'utf8');
const lines = content.split('\n');

const start = 366; // line index 366 is line 367 (1-indexed)
let end = 800; // let's find the closing brace of renderSlideHtml

// Let's print from line 367 to 800 to a file so we can view it
const extracted = lines.slice(366, 800).join('\n');
fs.writeFileSync('scratch/render_slide_html.txt', extracted, 'utf8');
console.log("Extracted lines 367 to 800 of tab-maker.js to scratch/render_slide_html.txt");
