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
        if (list.length === 0) {
          console.error("No pages found in Chrome!");
          chrome.kill();
          process.exit(1);
        }
        const pageTarget = list.find(t => t.type === 'page') || list[0];
        const wsUrl = pageTarget.webSocketDebuggerUrl;
        console.log("Connecting to Chrome via WebSocket:", wsUrl);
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
    console.log("WebSocket connection established.");
    ws.send(JSON.stringify({ id: 1, method: 'Console.enable' }));
    ws.send(JSON.stringify({ id: 2, method: 'Runtime.enable' }));
    ws.send(JSON.stringify({ id: 3, method: 'Page.enable' }));
    
    setTimeout(() => {
      console.log("Navigating to http://127.0.0.1:3010/ ...");
      ws.send(JSON.stringify({
        id: 4,
        method: 'Page.navigate',
        params: { url: 'http://127.0.0.1:3010/' }
      }));
    }, 500);
  });

  let navigationDone = false;

  ws.addEventListener('message', (event) => {
    const rawData = event.data;
    const msg = JSON.parse(rawData);
    
    if (msg.method === 'Page.frameStoppedLoading' || msg.id === 4) {
      if (!navigationDone) {
        navigationDone = true;
        
        // Wait 4s for app and CDNs to be ready, then test downloadAllAsZip
        setTimeout(() => {
          console.log("Page loaded. Testing window.downloadAllAsZip...");
          ws.send(JSON.stringify({
            id: 100,
            method: 'Runtime.evaluate',
            params: {
              expression: 'window.downloadAllAsZip()',
              awaitPromise: true
            }
          }));
        }, 4000);
      }
    }

    if (msg.id === 100) {
      console.log("window.downloadAllAsZip result:", JSON.stringify(msg.result));
      console.log("Testing window.downloadIntroZip...");
      ws.send(JSON.stringify({
        id: 101,
        method: 'Runtime.evaluate',
        params: {
          expression: 'window.downloadIntroZip()',
          awaitPromise: true
        }
      }));
    }

    if (msg.id === 101) {
      console.log("window.downloadIntroZip result:", JSON.stringify(msg.result));
      console.log("Testing window.downloadShopZip...");
      ws.send(JSON.stringify({
        id: 102,
        method: 'Runtime.evaluate',
        params: {
          expression: 'window.downloadShopZip()',
          awaitPromise: true
        }
      }));
    }

    if (msg.id === 102) {
      console.log("window.downloadShopZip result:", JSON.stringify(msg.result));
      console.log("Testing window.downloadScheduleZip...");
      ws.send(JSON.stringify({
        id: 103,
        method: 'Runtime.evaluate',
        params: {
          expression: 'window.downloadScheduleZip()',
          awaitPromise: true
        }
      }));
    }

    if (msg.id === 103) {
      console.log("window.downloadScheduleZip result:", JSON.stringify(msg.result));
      console.log("All tests triggered. Closing Chrome in 5 seconds...");
      setTimeout(() => {
        ws.close();
        chrome.kill();
        process.exit(0);
      }, 5000);
    }
    
    // Log console API calls
    if (msg.method === 'Runtime.consoleAPICalled') {
      const args = msg.params.args.map(arg => {
        if (arg.value !== undefined) return arg.value;
        return JSON.stringify(arg);
      }).join(' ');
      console.log(`[Browser Console ${msg.params.type}]:`, args);
    }
    
    // Log uncaught exceptions
    if (msg.method === 'Runtime.exceptionThrown') {
      console.error(`[Browser Uncaught Exception]:`, msg.params.exceptionDetails.exception.description);
    }
  });

  ws.addEventListener('error', (err) => {
    console.error("WebSocket error:", err);
    chrome.kill();
  });
}
