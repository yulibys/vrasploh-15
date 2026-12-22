import "./build.js";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import orders from "./api/orders.js";
try {
  process.loadEnvFile();
} catch {}
createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    if (path === "/api/orders") {
      let raw = "";
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 16000) return res.writeHead(413).end();
      }
      req.body = JSON.parse(raw || "null");
      res.status = (n) => {
        res.statusCode = n;
        return res;
      };
      return await orders(req, res);
    }
    const file = resolve(
      "dist",
      "." +
        (path === "/" ? "/index.html" : path === "/self" ? "/self.html" : path),
    );
    if (!file.startsWith(resolve("dist") + "/")) throw Error();
    const data = await readFile(file);
    res.setHeader(
      "content-type",
      {
        ".html": "text/html; charset=utf-8",
        ".css": "text/css",
        ".js": "text/javascript",
        ".svg": "image/svg+xml",
        ".webp": "image/webp",
        ".mp4": "video/mp4",
        ".ttf": "font/ttf",
      }[extname(file)] || "application/octet-stream",
    );
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(3000, "127.0.0.1", () => console.log("http://127.0.0.1:3000"));
