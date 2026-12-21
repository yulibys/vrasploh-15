import test from "node:test";
import assert from "node:assert/strict";
import orders from "./api/orders.js";
import { bindOrders } from "./src/lib/orders.js";
import { JSDOM } from "jsdom";
import { readFileSync } from "node:fs";

test("Published forms reach Telegram without a server-injected flag", async () => {
  const dom = new JSDOM(readFileSync("dist/index.html","utf8"), {url:"https://example.org"});
  global.document = dom.window.document;
  global.location = dom.window.location;
  process.env.TELEGRAM_BOT_TOKEN = "test";
  process.env.TELEGRAM_CHAT_ID = "test";
  const messages = [];
  global.fetch = async (url, opts) => {
    if(url.startsWith("https://api.telegram.org/")){
      messages.push(JSON.parse(opts.body).text);
      return Response.json({ok:true});
    }
    assert.equal(url,"/api/orders");
    let status;
    await orders({method:opts.method, headers:{origin:location.origin,host:location.host,"content-type":"application/json","x-real-ip":String(messages.length)},body:JSON.parse(opts.body)}, {status(code){status=code;return this},end(){}});
    return {status};
  };
  bindOrders();
  for(const button of document.querySelectorAll("[data-submit]")){
    const form=button.closest(".form");
    const fields=form.querySelectorAll(".field");
    fields[0].value="Тест";
    fields[1].value="@example";
    await button.onclick();
    assert.match(form.querySelector(".answer").textContent,/Заявка отправлена/);
  }
  assert.equal(messages.length,2);
  assert.match(messages.join(" "),/для друга/);
  assert.match(messages.join(" "),/для себя/);
  dom.window.close();
});
