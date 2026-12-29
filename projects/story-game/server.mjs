import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';

const root = path.dirname(fileURLToPath(import.meta.url));
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json; charset=utf-8' };

export function createAppServer() {
  return http.createServer(async (request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) { response.writeHead(405, { Allow: 'GET, HEAD' }); response.end(); return; }
    let relative;
    try { relative = decodeURIComponent(new URL(request.url, 'http://localhost').pathname).replace(/^\/+/, '') || 'index.html'; }
    catch { response.writeHead(400); response.end('Bad request'); return; }
    if (relative.includes('\0') || relative.includes('\\') || relative.split('/').some(segment => segment === '..' || segment.startsWith('.')) || !(relative === 'index.html' || /^(assets|src|styles)\//.test(relative))) {
      response.writeHead(404); response.end('Not found'); return;
    }
    const filePath = path.resolve(root, relative);
    if (!filePath.startsWith(root + path.sep)) { response.writeHead(404); response.end(); return; }
    try {
      const info = await stat(filePath);
      if (!info.isFile()) { response.writeHead(404); response.end('Not found'); return; }
      response.writeHead(200, { 'Content-Type': mime[path.extname(filePath).toLowerCase()] || 'application/octet-stream', 'Content-Length': info.size, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      if (request.method === 'HEAD') { response.end(); return; }
      createReadStream(filePath).on('error', () => response.destroy()).pipe(response);
    } catch { response.writeHead(404); response.end('Not found'); }
  });
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const port = Number(process.env.PORT || 4173);
  const server = createAppServer();
  server.on('error', error => {
    console.error(error.code === 'EADDRINUSE' ? `連接埠 ${port} 已被使用，請改用其他 PORT。` : error.message);
    process.exitCode = 1;
  });
  server.listen(port, '127.0.0.1', () => console.log(`遊戲已啟動：http://127.0.0.1:${server.address().port}\n按 Ctrl+C 結束。`));
}
