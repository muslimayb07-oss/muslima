// Saytni kompyuterda ko‘rish uchun kichik server: node .claude/server.js
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript; charset=utf-8", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".webm": "video/webm" };

http.createServer((req, res) => {
  let name;
  try { name = decodeURIComponent(req.url.split("?")[0]); }
  catch { res.writeHead(400).end(); return; }
  const file = path.join(root, name === "/" ? "index.html" : name);
  if (!file.startsWith(root + path.sep) || name.includes("/.")) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end("Topilmadi"); return; }
    const headers = { "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream", "Accept-Ranges": "bytes" };
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
    if (range) { // videoni o‘rtasidan o‘ynatish uchun
      const start = Number(range[1]);
      const end = Math.min(range[2] ? Number(range[2]) : data.length - 1, data.length - 1);
      if (start > end) { res.writeHead(416).end(); return; }
      headers["Content-Range"] = `bytes ${start}-${end}/${data.length}`;
      res.writeHead(206, headers).end(data.subarray(start, end + 1));
      return;
    }
    res.writeHead(200, headers).end(data);
  });
}).listen(5500, "127.0.0.1", () => console.log("http://127.0.0.1:5500"));
