// 简单的Node.js HTTP服务器，用于运行前端
const http = require('http');
const fs = require('fs');
const path = require('path');

// 端口配置
const PORT = 5173;

// 支持的文件类型和Content-Type
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// 创建HTTP服务器
const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  // 处理根路径，忽略查询参数
  let filePath = '.' + req.url;
  // 移除查询参数
  filePath = filePath.split('?')[0];
  if (filePath === './') {
    filePath = './index.html';
  }

  // 获取文件扩展名
  const extname = String(path.extname(filePath)).toLowerCase();
  // 设置Content-Type
  const contentType = MIME_TYPES[extname] || 'application/octet-stream';

  // 读取文件并响应
  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // 文件不存在，返回404
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>', 'utf-8');
      } else {
        // 服务器错误
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`, 'utf-8');
      }
    } else {
      // 文件存在，返回文件内容
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

// 启动服务器
server.listen(PORT, () => {
  console.log(`前端服务器已启动，运行在 http://localhost:${PORT}/`);
  console.log('按 Ctrl+C 停止服务器');
});
