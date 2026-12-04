import http from 'node:http';
import { stat, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const types = new Map(Object.entries({'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf'}));
const port = Number(process.env.PORTFOLIO_PORT ?? 4173);

async function isFile(file) {
  try { return (await stat(file)).isFile(); } catch (error) { if (['ENOENT', 'ENOTDIR'].includes(error.code)) return false; throw error; }
}

async function resolveRequest(pathname) {
  const file = path.resolve(root, '.' + pathname);
  if (path.relative(root, file).split(path.sep)[0] === '..') return null;
  if (pathname.endsWith('/')) return await isFile(path.join(file, 'index.html')) ? path.join(file, 'index.html') : null;
  if (await isFile(file)) return file;
  if (await isFile(path.join(file, 'index.html'))) return path.join(file, 'index.html');
  return await isFile(file + '.html') ? file + '.html' : null;
}

http.createServer(async (request, response) => {
  try {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, {Allow: 'GET, HEAD'}).end();
      return;
    }
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = await resolveRequest(pathname);
    const selected = file ?? path.join(root, '404.html');
    const content = await readFile(selected);
    response.writeHead(file ? 200 : 404, {
      'Content-Type': types.get(path.extname(selected)) ?? 'application/octet-stream',
      'Content-Length': content.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    }).end(request.method === 'HEAD' ? undefined : content);
  } catch (error) {
    response.writeHead(error instanceof URIError ? 400 : 500, {'Content-Type': 'text/plain; charset=utf-8'}).end('Unable to serve this request.');
  }
}).listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}/`));
