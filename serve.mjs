import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateStudyData } from './generate-data.mjs';

const root = resolve(fileURLToPath(new URL('./website', import.meta.url)));
const port = Number(process.env.PORT || 4173);

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
};

const server = createServer((request, response) => {
  let requested;
  try {
    requested = decodeURIComponent((request.url || '/').split('?')[0]);
  } catch {
    response.writeHead(400);
    response.end('Bad request');
    return;
  }

  const relative = normalize(requested === '/' ? 'index.html' : requested.replace(/^\/+/, ''));
  const file = resolve(root, relative);
  const fromRoot = file.startsWith(root + sep) || file === root;

  if (!fromRoot || !existsSync(file) || !statSync(file).isFile()) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }

  response.writeHead(200, {
    'Content-Type': mimeTypes[extname(file)] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  createReadStream(file).pipe(response);
});

try {
  const result = await generateStudyData({ root: resolve(root, '..') });
  console.log(`Study data ready: ${result.total} activities.`);
} catch (error) {
  console.error('Could not regenerate study data; serving the existing data.js:', error.message);
}

server.listen(port, '0.0.0.0', () => {
  console.log(`Full Stack Journey listening on port ${port}`);
});
