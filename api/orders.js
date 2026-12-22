import { callTelegram, formatOrder } from "../telegram.js";

const nextSend = new Map();

export default async function orders(req, res) {
  const end = (code) => res.status(code).end();
  if (req.method !== "POST") return end(405);
  const { origin, host } = req.headers;
  if (!origin || URL.parse(origin)?.host !== host) return end(403);
  if (req.headers["content-type"]?.split(";")[0] !== "application/json")
    return end(415);
  const text = formatOrder(req.body);
  if (!text) return end(400);
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chat) return end(503);
  const ip = req.headers["x-real-ip"] || req.socket?.remoteAddress;
  const now = Date.now();
  for (const [key, until] of nextSend) if (until <= now) nextSend.delete(key);
  if (nextSend.has(ip)) return end(429);
  nextSend.set(ip, now + 1500);
  try {
    await callTelegram(token, "sendMessage", {
      chat_id: chat,
      text,
      link_preview_options: { is_disabled: true },
    });
    return end(204);
  } catch {
    return end(502);
  }
}
