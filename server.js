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
  if (!data || typeof data.personal !== "boolean") return 400;
  const { name, contact, details = "", budget = "не указан", personal } = data;
  if (
    [name, contact, details, budget].some((x) => typeof x !== "string") ||
    !name.trim() ||
    !contact.trim() ||
    name.length > 100 ||
    contact.length > 160 ||
    details.length > 1500 ||
    budget.length > 80
  )
    return 400;
  if (Date.now() < nextSend) return 429;
  nextSend = Date.now() + 3500;
  const text = [
    "Врасплох · " + (personal ? "Для себя" : "Для друга"),
    name,
    contact,
    "Бюджет: " + budget,
    details,
  ].join("\n");
  const api = await fetch(
    "https://api.telegram.org/bot" + token + "/sendMessage",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chat,
        text,
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(9000),
    },
  );
  return api.ok && (await api.json()).ok ? 204 : 502;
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
    const file = path === "/" ? "/index.html" : path;
    if (
      file !== "/index.html" &&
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
