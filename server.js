// Servidor do blog "Terra, Mar e Rodas" — Node.js puro, sem dependências.
// Serve os arquivos staticos de /public.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 4321;
const HOST = '0.0.0.0';
const PUBLIC_DIR = __dirname; // raiz do projeto (estático puro, sem dependências)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
};

function send(res, code, body, headers) {
  res.writeHead(code, headers || { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

function json(res, code, obj) {
  send(res, code, JSON.stringify(obj));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = decodeURIComponent(url.pathname);

  // ---- Imagens da pasta /imagens ----
  if (pathname.startsWith('/imagens/')) {
    const imgName = pathname.replace('/imagens/', '');
    const imgPath = path.join(__dirname, 'imagens', imgName);
    if (!imgPath.startsWith(path.join(__dirname, 'imagens'))) {
      return send(res, 403, 'Forbidden', { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    fs.stat(imgPath, (err, stat) => {
      if (err || !stat.isFile()) {
        return send(res, 404, 'Imagem não encontrada', { 'Content-Type': 'text/plain; charset=utf-8' });
      }
      res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'no-cache' });
      fs.createReadStream(imgPath).pipe(res);
    });
    return;
  }

  // ---- Arquivos staticos ----
  let filePath = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);
  // Prevencao de path traversal
  if (!filePath.startsWith(PUBLIC_DIR)) return send(res, 403, 'Forbidden');

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      return send(res, 404, 'Página não encontrada', { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Blog "Terra, Mar e Rodas" rodando em http://${HOST}:${PORT}`);
});
