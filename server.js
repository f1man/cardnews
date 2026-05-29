const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3010;

http.createServer((req, res) => {
  // Parse URL to ignore query strings and hash parameters
  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = parsedUrl.pathname;
  let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 
        'Content-Type': 'text/plain',
        'Access-Control-Allow-Origin': '*'
      });
      res.end('Not Found');
    } else {
      let ext = path.extname(filePath).toLowerCase();
      let contentType = 'text/html';
      let isBinary = false;
      if (ext === '.js') contentType = 'text/javascript';
      else if (ext === '.css') contentType = 'text/css';
      else if (ext === '.png') { contentType = 'image/png'; isBinary = true; }
      else if (ext === '.jpg' || ext === '.jpeg') { contentType = 'image/jpeg'; isBinary = true; }
      else if (ext === '.gif') { contentType = 'image/gif'; isBinary = true; }
      else if (ext === '.svg') contentType = 'image/svg+xml';
      else if (ext === '.webp') { contentType = 'image/webp'; isBinary = true; }
      
      const headers = {
        'Content-Type': isBinary ? contentType : `${contentType}; charset=utf-8`,
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': '*'
      };
      
      res.writeHead(200, headers);
      res.end(content);
    }
  });
}).listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
