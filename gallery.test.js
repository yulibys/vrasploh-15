import { test } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { readFileSync, existsSync } from "node:fs";
test("All friend photos, budget alternatives and six stories", async () => {
  const dom = new JSDOM(readFileSync("dist/index.html", "utf8"), {
    url: "http://localhost/",
    runScripts: "outside-only",
    pretendToBeVisual: true,
  });
  const w = dom.window,
    d = w.document;
  w.matchMedia = () => ({ matches: true, addEventListener() {} });
  w.IntersectionObserver = class {
    observe() {}
    unobserve() {}
  };
  w.ResizeObserver = w.IntersectionObserver;
  w.HTMLElement.prototype.scrollTo = () => {};
  w.HTMLElement.prototype.animate = () => ({});
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  d.fonts = { ready: Promise.resolve() };
  try {
    w.eval(
      readFileSync(
        "dist" + d.querySelector("script").getAttribute("src"),
        "utf8",
      ),
    );
    const movie = d.querySelector('[data-page="0"] .s0 .p3 video');
    assert.ok(movie.muted && movie.playsInline && movie.loop);
    assert.equal(d.querySelectorAll("video").length, 2);
    const door = d.querySelector('[data-page="0"] .s0 .p2 video');
    assert.ok(door.muted && door.playsInline && door.loop);
    assert.ok(existsSync("dist/video/glove-door.mp4"));
    const hero = d.querySelector('[data-page="0"] .s0');
    assert.ok(!hero.textContent.includes("Посмотреть примеры"));
    assert.equal(hero.querySelector(".btn").dataset.go, "8");
    assert.ok(existsSync("dist/video/restaurant.mp4"));
    const pics = [...d.querySelectorAll('[data-page="0"] .pic')];
    assert.equal(pics.length, 26);
    const names = new Set();
    function check(el) {
      const path = el.style.backgroundImage.match(
        /\/photos\/[\w-]+\.webp/,
      )?.[0];
      assert.ok(path && existsSync("dist" + path), el.outerHTML.slice(0, 125));
      names.add(path);
    }
    pics.forEach(check);
    for (const tab of d.querySelectorAll(".tab")) {
      tab.click();
      check(d.querySelector("#pricepic"));
    }
    assert.equal(names.size, 29);
    assert.equal(d.querySelectorAll('[data-page="1"] .photograph').length, 0);
    const titles = new Set();
    for (const b of d.querySelectorAll(".s3 .reveal")) {
      b.click();
      await new Promise((r) => setTimeout(r, 10));
      check(d.querySelector("dialog .casePhoto"));
      titles.add(d.querySelector("#caseTitle").textContent);
      d.querySelector("dialog header button").click();
    }
    assert.equal(titles.size, 6);
  } finally {
    w.close();
  }
});
