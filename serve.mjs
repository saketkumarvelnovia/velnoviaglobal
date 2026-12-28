// Local preview of dist/ at http://localhost:8080. Forms pretend to send: nothing is stored or emailed.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve('dist'), PORT = +process.env.PORT || 8080;
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', woff2: 'font/woff2', xml: 'application/xml', txt: 'text/plain' };
const csp = fs.readFileSync(`${ROOT}/_headers`, 'utf8').match(/Content-Security-Policy: (.*)/)[1];
http.createServer((req, res) => {
  if (req.method === 'POST') { req.resume(); return req.on('end', () => res.writeHead(200, { 'Content-Type': 'text/html' }).end('ok')); }
  let url; try { url = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return res.writeHead(400).end(); }
  const file = [url === '/' ? '/index.html' : url, `${url}.html`].map((f) => path.join(ROOT, f)).find((f) => f.startsWith(ROOT + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile());
  const send = file || `${ROOT}/404.html`;
  res.writeHead(file ? 200 : 404, { 'Content-Type': TYPES[send.split('.').pop()] || 'application/octet-stream', 'Content-Security-Policy': csp }).end(fs.readFileSync(send));
}).listen(PORT, '127.0.0.1', () => console.log(`Preview: http://localhost:${PORT}`));
