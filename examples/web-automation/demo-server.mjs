import http from 'node:http';
const port = Number(process.env.DEMO_PORT) || 4178;
http.createServer((req, res) => {
  if (req.url === '/favicon.ico') { res.end(); return; }
  if (req.url.startsWith('/api/value')) {
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ value: 'demo-123' })); return;
  }
  if (req.url === '/front.svg' || req.url === '/back.svg') {
    res.setHeader('content-type', 'image/svg+xml');
    res.end(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480"><rect width="640" height="480" fill="${req.url === '/front.svg' ? '#2563eb' : '#16a34a'}"/><text x="100" y="250" font-size="64" fill="white">${req.url === '/front.svg' ? 'FRENTE' : 'REVERSO'}</text></svg>`); return;
  }
  res.setHeader('content-type', 'text/html');
  res.end(`<!doctype html><meta charset="utf-8"><h1>Demo local de automatización</h1><input id="email"><button id="start">Empezar</button><video autoplay muted></video><p id="value"></p><button id="back">Pedir reverso</button><p id="stage"></p><script>
  document.querySelector('#start').onclick=async()=>{document.querySelector('video').srcObject=await navigator.mediaDevices.getUserMedia({video:true});const response=await fetch('/api/value');document.querySelector('#value').textContent=(await response.json()).value;};
  document.querySelector('#back').onclick=()=>document.querySelector('#stage').textContent='reverso';
  </script>`);
}).listen(port, '127.0.0.1', () => console.log(`Demo: http://127.0.0.1:${port}`));
