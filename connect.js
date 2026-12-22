import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { callTelegram, findOwner } from "./telegram.js";
const host = "127.0.0.1:8936";
const html = await readFile("connect.html");
let session,
  locked = false;
const server = createServer(async (req, res) => {
  const send = (info, status = 200) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(info));
  };
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; form-action 'none'",
  );
  if (req.headers.host !== host) return send({}, 403);
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html;charset=utf-8" });
    return res.end(html);
  }
  if (
    req.method !== "POST" ||
    req.headers.origin !== "http://" + host ||
    req.headers["content-type"] !== "application/json"
  )
    return send({}, 403);
  if (locked) return send({ error: "Дождись завершения проверки." }, 409);
  locked = true;
  try {
    let body = "";
    for await (const part of req) {
      body += part;
      if (body.length > 300) return send({}, 413);
    }
    const { token, nonce } = JSON.parse(body);
    if (req.url === "/connect") {
      if (typeof token !== "string" || !/^\d{5,16}:[\w-]{25,100}$/.test(token))
        return send({ error: "Вставь токен из BotFather полностью." });
      const bot = await callTelegram(token, "getMe");
      if ((await callTelegram(token, "getWebhookInfo")).url)
        return send({
          error: "Этот бот уже подключён через webhook. Выбери нового бота.",
        });
      session = {
        token,
        nonce: randomBytes(20).toString("hex"),
        expires: Date.now() + 600000,
      };
      const current = session;
      setTimeout(() => {
        if (session === current) session = null;
      }, 600000).unref();
      return send({ username: bot.username, nonce: session.nonce });
    }
    if (
      req.url !== "/confirm" ||
      !session ||
      session.expires < Date.now() ||
      nonce !== session.nonce
    )
      return send({ error: "Начни подключение заново." });
    const updates = await callTelegram(session.token, "getUpdates", {
      limit: 100,
      timeout: 2,
    });
    const id = findOwner(updates, nonce);
    if (!id)
      return send({
        error: "Нажми Start по ссылке выше, затем повтори проверку.",
      });
    await writeFile(
      ".env",
      "TELEGRAM_BOT_TOKEN=" + session.token + "\nTELEGRAM_CHAT_ID=" + id + "\n",
      { flag: "wx", mode: 0o600 },
    );
    process.env.TELEGRAM_BOT_TOKEN = session.token;
    process.env.TELEGRAM_CHAT_ID = String(id);
    session = null;
    await import("./server.js");
    send({ ok: true });
    server.close();
  } catch (e) {
    send({
      error:
        e.code === "EEXIST"
          ? "Файл .env уже есть. Я оставил его без изменений."
          : "Не удалось проверить Telegram. Проверь токен и подключение к интернету.",
    });
  } finally {
    locked = false;
  }
});
server.listen(8936, "127.0.0.1", () => console.log("Открой http://" + host));
