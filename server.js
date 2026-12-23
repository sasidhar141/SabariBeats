import http from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const types = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.svg':'image/svg+xml',
  '.png':'image/png', '.ico':'image/x-icon', '.mp3':'audio/mpeg'
};
const publicFiles = new Set(['/index.html','/style.css','/app.js','/songs.js','/temple.svg','/mark.svg']);
const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, {Allow:'GET, HEAD'}); res.end(); return;
  }
  try {
    let pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname === '/') pathname = '/index.html';
    const file = path.resolve(root, '.' + pathname);
    const asset = pathname.startsWith('/assets/') && file.startsWith(path.join(root,'assets') + path.sep);
    if ((!publicFiles.has(pathname) && !asset) || !file.startsWith(root + path.sep)) {
      res.writeHead(404); res.end('Not found'); return;
    }
    const info = await stat(file);
    if (!info.isFile()) throw new Error('Not a file');
    const headers = {
      'Content-Type':types[path.extname(file)] || 'application/octet-stream',
      'Content-Length':info.size, 'Accept-Ranges':'bytes',
      'X-Content-Type-Options':'nosniff',
      'Cache-Control':asset ? 'public, max-age=3600' : 'no-cache'
    };
    let start=0, end=info.size-1, status=200;
    if (req.headers.range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      if (!match || (!match[1] && !match[2])) {
        res.writeHead(416, {'Content-Range':'bytes */'+info.size}); res.end(); return;
      }
      if (!match[1]) start=Math.max(0,info.size-Number(match[2]));
      else { start=Number(match[1]); if (match[2]) end=Math.min(end,Number(match[2])); }
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start>end || start>=info.size) {
        res.writeHead(416, {'Content-Range':'bytes */'+info.size}); res.end(); return;
      }
      status=206; headers['Content-Range']='bytes '+start+'-'+end+'/'+info.size;
      headers['Content-Length']=end-start+1;
    }
    res.writeHead(status,headers);
    if (req.method==='HEAD') { res.end(); return; }
    createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res);
  } catch { if (!res.headersSent) res.writeHead(404); res.end('Not found'); }
});
server.listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('Sabari Beats running on http://localhost:' + (process.env.PORT || 3000)));
