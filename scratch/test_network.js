const { spawn } = require('child_process');
const http = require('http');

console.log("Starting Chrome in headless mode...");
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless',
  '--remote-debugging-port=9222',
  '--disable-gpu',
  '--no-sandbox',
  '--disable-setuid-sandbox'
]);

setTimeout(() => {
  http.get('http://127.0.0.1:9222/json/list', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      try {
        const list = JSON.parse(data);
        const wsUrl = list[0].webSocketDebuggerUrl;
        connectWs(wsUrl);
      } catch (e) {
        console.error("Failed to parse JSON list:", e.message);
        chrome.kill();
      }
    });
  }).on('error', (err) => {
    console.error("Failed to fetch page list from Chrome:", err.message);
    chrome.kill();
  });
}, 2000);

function connectWs(url) {
  const ws = new WebSocket(url);
  
  ws.addEventListener('open', () => {
    ws.send(JSON.stringify({ id: 1, method: 'Network.enable' }));
    ws.send(JSON.stringify({ id: 2, method: 'Page.enable' }));
    ws.send(JSON.stringify({ id: 3, method: 'Console.enable' }));
    ws.send(JSON.stringify({ id: 4, method: 'Runtime.enable' }));
    
    setTimeout(() => {
      ws.send(JSON.stringify({
        id: 10,
        method: 'Page.navigate',
        params: { url: 'http://127.0.0.1:3010/' }
      }));
    }, 500);
  });

  ws.addEventListener('message', (event) => {
    const rawData = event.data;
    const msg = JSON.parse(rawData);
    
    if (msg.method === 'Network.requestWillBeSent') {
      console.log(`[Network Request]: ${msg.params.request.url}`);
    }
    if (msg.method === 'Network.responseReceived') {
      console.log(`[Network Response]: ${msg.params.response.url} - Status ${msg.params.response.status}`);
    }
    if (msg.method === 'Runtime.consoleAPICalled') {
      const args = msg.params.args.map(arg => arg.value || JSON.stringify(arg)).join(' ');
      console.log(`[Browser Console]: ${args}`);
    }
    if (msg.method === 'Runtime.exceptionThrown') {
      console.error(`[Browser Exception]:`, msg.params.exceptionDetails.exception.description);
    }
  });

  setTimeout(() => {
    console.log("Closing after 8 seconds...");
    ws.close();
    chrome.kill();
    process.exit(0);
  }, 8000);
}
