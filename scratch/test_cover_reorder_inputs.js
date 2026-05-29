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
    ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));
    
    setTimeout(() => {
      ws.send(JSON.stringify({
        id: 4,
        method: 'Page.navigate',
        params: { url: 'http://127.0.0.1:3010/' }
      }));
    }, 500);
  };

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    
    if (msg.id === 4) {
      setTimeout(() => {
        console.log("Simulating Cover drag to index 2 and updating global name field...");
        ws.send(JSON.stringify({
          id: 10,
          method: 'Runtime.evaluate',
          params: {
            expression: `
              // 1. Drag Cover (index 0) to index 2
              const tabs = document.getElementById('slide-tabs').children;
              const source = tabs[0];
              const target = tabs[2];
              
              let dragData = {};
              const mockDataTransfer = {
                setData: (type, val) => { dragData[type] = String(val); },
                getData: (type) => dragData[type],
                effectAllowed: 'move'
              };
              
              const dragStartEvent = new Event('dragstart', { bubbles: true });
              dragStartEvent.dataTransfer = mockDataTransfer;
              source.dispatchEvent(dragStartEvent);
              
              const dragOverEvent = new Event('dragover', { bubbles: true });
              dragOverEvent.dataTransfer = mockDataTransfer;
              target.dispatchEvent(dragOverEvent);
              
              const dropEvent = new Event('drop', { bubbles: true });
              dropEvent.dataTransfer = mockDataTransfer;
              target.dispatchEvent(dropEvent);
              
              // 2. Change global name field and trigger updateGlobalSettings
              const nameInput = document.getElementById('global-name');
              nameInput.value = '민지';
              updateGlobalSettings();
              
              // 3. Verify values
              ({
                newOrder: slides.map(s => s.type),
                slide0Main: slides[0].main,
                slide1Main: slides[1].main,
                slide2Main: slides[2].main, // should be Cover and have '민지'
                slide2Type: slides[2].type
              })
            `,
            returnByValue: true
          }
        }));
      }, 3500);
    }

    if (msg.id === 10) {
      console.log("Cover Reorder and Input sync test result:", JSON.stringify(msg.result));
      ws.close();
      chrome.kill();
      process.exit(0);
    }
  };
}
