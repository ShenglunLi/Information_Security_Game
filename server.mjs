import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';

const root = path.dirname(fileURLToPath(import.meta.url));
const projectNames = ['story-game', 'security-quiz'];
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon' };

export function createWorkspaceServer({ defaultProject = '' } = {}) {
  if (defaultProject && !projectNames.includes(defaultProject)) throw Error('未知子專案');
  return http.createServer(async (request, response) => {
    const send = (code, body = '') => { response.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' }); response.end(request.method === 'HEAD' ? '' : body); };
    if (!['GET', 'HEAD'].includes(request.method)) { response.setHeader('Allow', 'GET, HEAD'); send(405); return; }
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
    catch { send(400, 'Bad request'); return; }
    if (pathname.includes('\0') || pathname.includes('\\') || pathname.split('/').some(part => part.startsWith('.'))) { send(404); return; }
    let relative;
    if (pathname === '/' || pathname === '/index.html') relative = defaultProject ? `projects/${defaultProject}/index.html` : 'index.html';
    else {
      // The quiz's shared art resolves here when run on its own port.
      if (pathname.startsWith('/story-game/assets/')) pathname = '/projects' + pathname;
      else if (defaultProject && !pathname.startsWith('/projects/')) pathname = `/projects/${defaultProject}${pathname}`;
      const projectMatch = pathname.match(/^\/projects\/(story-game|security-quiz)(\/.*)?$/);
      if (!projectMatch) { send(404); return; }
      if (!projectMatch[2]) { response.writeHead(308, { Location: `/projects/${projectMatch[1]}/` }); response.end(); return; }
      const publicPath = projectMatch[2] === '/' ? '/index.html' : projectMatch[2];
      if (!(publicPath === '/index.html' || /^\/(assets|src|styles)\//.test(publicPath))) { send(404); return; }
      relative = `projects/${projectMatch[1]}${publicPath}`;
    }
    const filePath = path.resolve(root, relative);
    if (!filePath.startsWith(root + path.sep)) { send(404); return; }
    try {
      const info = await stat(filePath);
      if (!info.isFile()) { send(404); return; }
      response.writeHead(200, { 'Content-Type': mime[path.extname(filePath).toLowerCase()] || 'application/octet-stream', 'Content-Length': info.size, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      if (request.method === 'HEAD') { response.end(); return; }
      createReadStream(filePath).on('error', () => response.destroy()).pipe(response);
    } catch { send(404, 'Not found'); }
  });
}

export function listen(server, defaultPort = 4173) {
  const port = Number(process.env.PORT || defaultPort);
  server.on('error', error => { console.error(error.code === 'EADDRINUSE' ? `連接埠 ${port} 已被使用，請改用其他 PORT。` : error.message); process.exitCode = 1; });
  server.listen(port, '127.0.0.1', () => console.log(`已啟動：http://127.0.0.1:${server.address().port}\n按 Ctrl+C 結束。`));
}
if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) listen(createWorkspaceServer());
