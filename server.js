// server.js —— 本地运行用的极简 HTTP 服务器（只用 Node 内置模块，无需安装依赖）
// 运行命令：node server.js   然后浏览器打开 http://localhost:3000
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// 返回当前服务器时间（带时区信息）
function getServerTime() {
  const now = new Date();
  const beijing = now.toLocaleString('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  return {
    iso: now.toISOString(),
    beijing: beijing,
    timestamp: now.getTime(),
    server: 'local-node',
  };
}

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];

  // 接口：/api/time 返回服务器时间
  if (url === '/api/time') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify(getServerTime()));
    return;
  }

  // 首页：返回 index.html
  if (url === '/' || url === '/index.html') {
    fs.readFile(path.join(__dirname, 'index.html'), 'utf8', (err, html) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('读取 index.html 失败：' + err.message);
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found');
});

server.listen(PORT, () => {
  console.log(`✅ HelloWorld 网站已启动：http://localhost:${PORT}`);
  console.log('   按 Ctrl + C 停止服务');
});
