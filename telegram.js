export async function callTelegram(token, method, payload = {}) {
  const response = await fetch(
    "https://api.telegram.org/bot" + token + "/" + method,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(14000),
    },
  );
  const result = await response.json();
  if (!response.ok || !result.ok) throw Error("Telegram request failed");
  return result.result;
}
export function findOwner(updates, nonce) {
  return updates
    .map((u) => u.message)
    .find(
      (m) =>
        m?.chat?.type === "private" &&
        m.from?.is_bot === false &&
        m.from.id === m.chat.id &&
        m.text === "/start " + nonce,
    )?.chat.id;
}
export function formatOrder(data) {
  if (!data || typeof data.personal !== "boolean") return null;
  const {
    name,
    contact,
    details = "",
    limits = "",
    budget = "",
    personal,
  } = data;
  const fields = [name, contact, details, limits, budget];
  if (
    fields.some(
      (v, i) =>
        typeof v !== "string" || v.length > [100, 160, 1500, 800, 80][i],
    ) ||
    !name.trim() ||
    !contact.trim()
  )
    return null;
  const clean = (s) => s.replace(/[\r\n\u0000-\u001f]+/g, " ").trim();
  return [
    "ВРАСПЛОХ · Новая заявка",
    personal ? "Постановка для себя" : "Постановка для друга",
    "",
    "Имя: " + clean(name),
    "Связь: " + clean(contact),
    budget ? "Бюджет: " + clean(budget) : "",
    details ? (personal ? "О себе: " : "Замысел: ") + clean(details) : "",
    personal && limits ? "Исключить: " + clean(limits) : "",
  ]
    .filter(Boolean)
    .join("\n");
}
