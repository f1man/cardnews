const { spawn } = require('child_process');
const http = require('http');

console.log("Launching Chrome...");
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
        // Find the actual browser page target
        const pageTarget = list.find(t => t.type === 'page') || list[0];
        const wsUrl = pageTarget.webSocketDebuggerUrl;
        console.log("Debugger target list:", list.map(t => ({ type: t.type, url: t.url })));
        console.log("Connecting WebSocket to page target:", wsUrl);
        connectWs(wsUrl);
      } catch (e) {
        console.error("JSON parse failed:", e.message);
        chrome.kill();
      }
    });
  }).on('error', (err) => {
    console.error("Chrome remote debugger check failed:", err.message);
    chrome.kill();
  });
}, 2000);

function connectWs(url) {
  const ws = new WebSocket(url);
  
  ws.onopen = () => {
    console.log("WebSocket opened.");
    ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));
    ws.send(JSON.stringify({ id: 2, method: 'Console.enable' }));
    ws.send(JSON.stringify({ id: 3, method: 'Log.enable' }));
    
    setTimeout(() => {
      console.log("Navigating to http://127.0.0.1:3010/ ...");
      ws.send(JSON.stringify({
        id: 4,
        method: 'Page.navigate',
        params: { url: 'http://127.0.0.1:3010/' }
      }));
    }, 500);
  };

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    
    // Log any events
    if (msg.method === 'Runtime.consoleAPICalled') {
      const text = msg.params.args.map(a => a.value !== undefined ? a.value : JSON.stringify(a)).join(' ');
      console.log(`[Browser Console]:`, text);
    } else if (msg.method === 'Runtime.exceptionThrown') {
      console.error(`[Browser Exception]:`, msg.params.exceptionDetails.exception.description);
    } else if (msg.method === 'Log.entryAdded') {
      console.log(`[Browser Log]:`, msg.params.entry.text);
    }

    if (msg.id === 4) {
      console.log("Navigation command response received:", msg);
      
      // Wait for page to fully execute scripts
      setTimeout(() => {
        console.log("Evaluating page properties...");
        ws.send(JSON.stringify({
          id: 10,
          method: 'Runtime.evaluate',
          params: {
            expression: '({ title: document.title, url: window.location.href, zipType: typeof window.downloadAllAsZip, scriptSrcs: Array.from(document.querySelectorAll("script")).map(s => s.src) })',
            returnByValue: true
          }
        }));
      }, 2000);
    }

    if (msg.id === 10) {
      console.log("Evaluation result:", JSON.stringify(msg.result));
      ws.close();
      chrome.kill();
      process.exit(0);
    }
  };

  ws.onerror = (err) => {
    console.error("WS Error:", err);
    chrome.kill();
  };
}
