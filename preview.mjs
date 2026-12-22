/**
 * Tiny local preview server. Requires Node.js 18+; no npm install needed.
 * Run: node preview.mjs  (or PORT=3000 node preview.mjs on Linux/macOS).
 * Windows PowerShell: $env:PORT=3000; node preview.mjs
 * This is a development preview. Use Nginx, Caddy, or Apache for production.
 * Only public website files are served, never README or server configuration.
 */
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.png':'image/png', '.webp':'image/webp', '.avif':'image/avif', '.woff2':'font/woff2', '.mp4':'video/mp4', '.webm':'video/webm', '.vtt':'text/vtt; charset=utf-8', '.json':'application/json; charset=utf-8', '.txt':'text/plain; charset=utf-8' };
const publicFiles = new Set(['index.html','styles.css','main.js','site.config.js']);
export function startServer(port = 8080) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(async (request, response) => {
      if (!['GET','HEAD'].includes(request.method)) { response.writeHead(405, { Allow:'GET, HEAD' }); response.end(); return; }
      try {
        const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
        // Windows treats backslashes as separators; reject them before allowlisting.
        if (pathname.includes('\\')) { response.writeHead(404); response.end('Not found'); return; }
        const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
        const resolved = path.resolve(root, relative);
        // Both containment and public-file allowlisting are enforced.
        if ((!publicFiles.has(relative) && !relative.startsWith('assets/')) || !resolved.startsWith(root + path.sep) || relative.split('/').some(part => part.startsWith('.'))) {
          response.writeHead(404); response.end('Not found'); return;
        }
        const info = await stat(resolved);
        if (!info.isFile()) throw new Error('Not a file');
        const body = await readFile(resolved);
        const headers = { 'Content-Type':types[path.extname(resolved)] || 'application/octet-stream', 'Cache-Control':'no-cache', 'X-Content-Type-Options':'nosniff', 'Accept-Ranges':'bytes' };
        // Byte ranges allow seeking when you preview your own MP4 files.
        const range = request.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
        if (range) {
          let start = range[1] ? Number(range[1]) : Math.max(0, body.length - Number(range[2]));
          let end = range[1] ? (range[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1) : body.length - 1;
          if (start >= body.length || start > end || !Number.isSafeInteger(start) || !Number.isSafeInteger(end)) { response.writeHead(416, { 'Content-Range':'bytes */' + body.length }); response.end(); return; }
          response.writeHead(206, { ...headers, 'Content-Length':end - start + 1, 'Content-Range':'bytes ' + start + '-' + end + '/' + body.length });
          response.end(request.method === 'HEAD' ? undefined : body.subarray(start,end + 1)); return;
        }
        response.writeHead(200, { ...headers, 'Content-Length':body.length });
        response.end(request.method === 'HEAD' ? undefined : body);
      } catch {
        response.writeHead(404, { 'Content-Type':'text/plain; charset=utf-8' }); response.end('Not found');
      }
    });
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}
if (typeof process !== 'undefined' && process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT || 8080);
  const server = await startServer(port);
  console.log('ALTITUDE preview: http://127.0.0.1:' + server.address().port);
  console.log('Press Ctrl+C to stop.');
}
