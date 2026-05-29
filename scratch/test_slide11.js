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
        const pageTarget = list.find(t => t.type === 'page') || list[0];
        const wsUrl = pageTarget.webSocketDebuggerUrl;
        console.log("Connecting WebSocket:", wsUrl);
        connectWs(wsUrl);
      } catch (e) {
        console.error("JSON parse failed:", e.message);
        chrome.kill();
      }
    });
  }).on('error', (err) => {
    console.error("Debugger check failed:", err.message);
    chrome.kill();
  });
}, 2000);

function connectWs(url) {
  const ws = new WebSocket(url);
  
  ws.onopen = () => {
    ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));
    ws.send(JSON.stringify({ id: 2, method: 'Console.enable' }));
    ws.send(JSON.stringify({ id: 3, method: 'Log.enable' }));
    ws.send(JSON.stringify({ id: 4, method: 'Network.enable' }));
    
    setTimeout(() => {
      console.log("Navigating to http://127.0.0.1:3010/ ...");
      ws.send(JSON.stringify({
        id: 5,
        method: 'Page.navigate',
        params: { url: 'http://127.0.0.1:3010/' }
      }));
    }, 500);
  };

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    
    if (msg.method === 'Runtime.consoleAPICalled') {
      const text = msg.params.args.map(a => a.value !== undefined ? a.value : JSON.stringify(a)).join(' ');
      console.log(`[Browser Console]:`, text);
    } else if (msg.method === 'Runtime.exceptionThrown') {
      console.error(`[Browser Exception]:`, msg.params.exceptionDetails.exception.description);
    } else if (msg.method === 'Log.entryAdded') {
      console.log(`[Browser Log]:`, msg.params.entry.text);
    } else if (msg.method === 'Network.responseReceived') {
      const status = msg.params.response.status;
      if (status >= 400) {
        console.error(`[Network Error]: Response received ${status} for ${msg.params.response.url}`);
      }
    } else if (msg.method === 'Network.loadingFailed') {
      console.error(`[Network Error]: Loading failed for request ${msg.params.requestId}: ${msg.params.errorText}`);
    }

    if (msg.id === 5) {
      setTimeout(() => {
        console.log("Selecting slide 10 (11th slide) and triggering downloadActiveSlide...");
        ws.send(JSON.stringify({
          id: 11,
          method: 'Runtime.evaluate',
          params: {
            expression: '(async () => { window.selectSlide(10); await new Promise(r => setTimeout(r, 1000)); return window.downloadActiveSlide(); })()',
            awaitPromise: true
          }
        }));
      }, 3000);
    }

    if (msg.id === 11) {
      console.log("Download slide 11 execution result:", JSON.stringify(msg.result));
      setTimeout(() => {
        ws.close();
        chrome.kill();
        process.exit(0);
      }, 2000);
    }
  };

  ws.onerror = (err) => {
    console.error("WS Error:", err);
    chrome.kill();
  };
}
