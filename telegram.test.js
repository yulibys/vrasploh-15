import test from "node:test";
import assert from "node:assert/strict";
import { findOwner, formatOrder } from "./telegram.js";
test("Only the private start challenge identifies the recipient", () => {
  const message = {
    chat: { type: "private", id: 234 },
    from: { is_bot: false, id: 234 },
    text: "/start abc",
  };
  const others = [
    { message: { ...message, text: "/start xyz" } },
    { message: { ...message, chat: { type: "group", id: 234 } } },
    { message: { ...message, from: { is_bot: true, id: 234 } } },
  ];
  assert.equal(findOwner(others, "abc"), undefined);
  assert.equal(findOwner([...others, { message }], "abc"), 234);
});
test("Personal boundaries and friend budgets reach the notification", () => {
  const order = {
    name: "Тест",
    contact: "@example",
    details: "Детали",
    limits: "Без высоты",
    personal: true,
  };
  assert.match(formatOrder(order), /Исключить: Без высоты/);
  assert.match(
    formatOrder({ ...order, personal: false, budget: "25–50 тысяч ₽" }),
    /Бюджет: 25–50 тысяч ₽/,
  );
  assert.equal(formatOrder({ ...order, contact: "" }), null);
});
