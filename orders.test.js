import test from "node:test";
import assert from "node:assert/strict";
import orders from "./api/orders.js";
test("Mock Telegram delivery for both pages", async (t) => {
  const sent = [];
  t.mock.method(globalThis, "fetch", async (url, params) => {
    assert.ok(url.endsWith("/sendMessage"));
    sent.push(JSON.parse(params.body));
    return { ok: true, json: async () => ({ ok: true, result: {} }) };
  });
  process.env.TELEGRAM_BOT_TOKEN = "mock";
  process.env.TELEGRAM_CHAT_ID = "test";
  const send = async (personal, contact, host = "demo.test") => {
    let code;
    await orders(
      {
        method: "POST",
        headers: {
          host,
          origin: "https://demo.test",
          "content-type": "application/json",
          "x-real-ip": String(personal),
        },
        body: {
          personal,
          name: "Тест",
          contact,
          budget: "от 10 000 ₽",
          details: personal ? "" : "Кафе",
          limits: personal ? "Без камеры" : "",
        },
      },
      {
        status(n) {
          code = n;
          return this;
        },
        end() {},
      },
    );
    return code;
  };
  assert.equal(await send(false, "@example", "other.test"), 403);
  assert.equal(await send(false, ""), 400);
  assert.equal(await send(false, "@example"), 204);
  assert.equal(await send(true, "+7 (900) 000-00-00"), 204);
  assert.equal(await send(true, "@example"), 429);
  assert.equal(sent.length, 2);
  assert.equal(sent[0].chat_id, "test");
  assert.match(sent[0].text, /для друга[\s\S]+@example[\s\S]+Кафе/);
  assert.match(sent[1].text, /для себя[\s\S]+Исключить: Без камеры/);
});
