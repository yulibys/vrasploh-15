import { callTelegram, formatOrder } from "./telegram.js";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
const {
  TELEGRAM_BOT_TOKEN: token,
  TELEGRAM_CHAT_ID: chat,
  PORT = 8935,
} = process.env;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
};
let nextSend = 0;
async function order(req) {
  if (!token || !chat) return 503;
  if (
    req.headers["content-type"] !== "application/json" ||
    !req.headers.origin ||
    new URL(req.headers.origin).host !== req.headers.host
  )
    return 403;
  let body = "";
  req.setEncoding("utf8");
  for await (const part of req) {
    body += part;
    if (body.length > 3000) return 413;
  }
  let data;
  try {
    data = JSON.parse(body);
  } catch {
    return 400;
  }
  const text = formatOrder(data);
  if (!text) return 400;
  if (Date.now() < nextSend) return 429;
  nextSend = Date.now() + 1500;
  await callTelegram(token, "sendMessage", {
    chat_id: chat,
    text,
    link_preview_options: { is_disabled: true },
  });
  return 204;
}
createServer(async (req, res) => {
  const end = (code) => {
    res.writeHead(code);
    res.end();
  };
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    if (path === "/api/orders") {
      return end(req.method === "POST" ? await order(req) : 405);
    }
    if (path === "/video/restaurant.mp4") {
      const data = await readFile("dist/video/restaurant.mp4");
      const headers = { "Content-Type": "video/mp4", "Accept-Ranges": "bytes" };
      const range = req.headers.range;
      if (!range) {
        res.writeHead(200, { ...headers, "Content-Length": data.length });
        return res.end(data);
      }
      const match = /^bytes=(\d+)-(\d*)$/.exec(range);
      const start = Number(match?.[1]),
        last = Math.min(Number(match?.[2] || data.length - 1), data.length - 1);
      if (!match || start > last) {
        res.setHeader("Content-Range", "bytes */" + data.length);
        return end(416);
      }
      res.writeHead(206, {
        ...headers,
        "Content-Range": "bytes " + start + "-" + last + "/" + data.length,
        "Content-Length": last - start + 1,
      });
      return res.end(data.subarray(start, last + 1));
    }
    const file = path === "/" ? "/index.html" : path;
    if (
      file !== "/index.html" &&
      file !== "/pair.svg" &&
      !/^\/(photos|fonts|assets)\/[\w.-]+\.(js|css|webp|ttf)$/.test(file)
    )
      return end(404);
    let content = await readFile("dist" + file);
    if (file === "/index.html" && token && chat)
      content = content
        .toString()
        .replace(
          "</head>",
          "<script>window.ordersEnabled=true</script></head>",
        );
    res.writeHead(200, { "Content-Type": types[extname(file)] });
    res.end(content);
  } catch (e) {
    end(e.code === "ENOENT" ? 404 : 502);
  }
}).listen(Number(PORT), "127.0.0.1", () =>
  console.log("http://127.0.0.1:" + PORT),
);
