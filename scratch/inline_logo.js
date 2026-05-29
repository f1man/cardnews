const fs = require('fs');
const path = require('path');

const logoPath = path.join(__dirname, '..', 'logo.png');
const makerJsPath = path.join(__dirname, '..', 'js', 'tab-maker.js');

console.log("Reading logo.png...");
const logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
console.log("Base64 length:", logoBase64.length);

console.log("Reading js/tab-maker.js...");
let makerContent = fs.readFileSync(makerJsPath, 'utf8');

// Insert LOGO_BASE64 at the beginning of the file
const logoVarDeclaration = `// Inlined logo.png Base64 to prevent CORS and local file:// protocol loading failures during export\nconst LOGO_BASE64 = "${logoBase64}";\n\n`;

// Check if already inlined
if (makerContent.includes('const LOGO_BASE64 =')) {
  console.log("LOGO_BASE64 is already declared. Overwriting its value...");
  makerContent = makerContent.replace(/const LOGO_BASE64 = "[^"]+";/, `const LOGO_BASE64 = "${logoBase64}";`);
} else {
  makerContent = logoVarDeclaration + makerContent;
}

// Replace src="logo.png" with src="${LOGO_BASE64}"
makerContent = makerContent.replace(/src="logo.png"/g, 'src="${LOGO_BASE64}"');

console.log("Writing modified js/tab-maker.js...");
fs.writeFileSync(makerJsPath, makerContent, 'utf8');
console.log("Completed successfully!");
