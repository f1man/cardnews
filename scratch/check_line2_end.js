const fs = require('fs');
const content = fs.readFileSync('js/tab-maker.js', 'utf8');
const lines = content.split('\n');

const line2 = lines[1];
console.log("Length of line 2:", line2.length);
console.log("Last 500 characters of line 2:");
console.log(line2.substring(line2.length - 500));
