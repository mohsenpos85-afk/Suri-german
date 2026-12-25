// Zero-dependency local server for the finished build: node scripts/serve.cjs  → PC and phone (same Wi-Fi) can open it.
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const root = path.join(__dirname, "..", "dist"), port = Number(process.env.PORT || 5200);
const T = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".mp4": "video/mp4", ".mp3": "audio/mpeg", ".wav": "audio/wav" };
if (!fs.existsSync(path.join(root, "index.html"))) { console.error("dist klasoru yok. Once: npm install && npm run build"); process.exit(1); }
http.createServer((q, r) => {
  let p; try { p = decodeURIComponent(q.url.split("?")[0]); } catch { r.writeHead(400).end(); return; }
  let f = path.normalize(path.join(root, p));
  if (f !== root && !f.startsWith(root + path.sep)) { r.writeHead(403).end(); return; }
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(root, "index.html");
  r.writeHead(200, { "Content-Type": T[path.extname(f).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" }); fs.createReadStream(f).pipe(r);
}).listen(port, "0.0.0.0", () => {
  console.log(`\n  SURI 2.0 calisiyor\n\n  Bu bilgisayar:  http://localhost:${port}`);
  for (const l of Object.values(os.networkInterfaces())) for (const a of l || []) if (a.family === "IPv4" && !a.internal) console.log(`  Telefon (ayni Wi-Fi):  http://${a.address}:${port}`);
  console.log("\n  Kapatmak icin bu pencereyi kapat.\n");
});
