import {
  readdirSync,
  cpSync,
  readFileSync as read,
  writeFileSync as write,
  existsSync,
  rmSync,
} from "node:fs";
rmSync("dist", { recursive: true, force: true });
cpSync("public", "dist", {
  recursive: true,
  filter: (p) => !p.endsWith("FILES.txt") && !p.endsWith(".DS_Store"),
});
const art = (n) => read("public/art/" + n + ".svg", "utf8");

for (const personal of [false, true]) {
  const video = JSON.stringify(["hero.mp4", personal ? "glove-door.mp4" : "restaurant.mp4"].find(n => existsSync("public/video/"+n)) || false);
  const title = personal ? "Розыгрыш для себя" : "Бюро ситуативного юмора";
  write(
    "dist/" + (personal ? "self" : "index") + ".html",
    `<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Врасплох — ${title}</title><link rel="icon" href="art/logo.svg"><link rel="preload" href="Onest.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="style.css"><body>
<script>if(location.hash==='#self'&&!${personal})location.replace('self.html')</script>
<template id="mark">${art("logo")}</template><template id="letters">${art("word")}</template>
<div id="site"></div><noscript>Для просмотра сайта включите JavaScript</noscript>
<script>const personal=${personal},hasVideo=${video},photos=${JSON.stringify(readdirSync("public/photos").filter((n) => /^[a-z0-9-]+[.]webp$/.test(n)))}</script><script src="data.js"></script><script src="app.js"></script></body></html>`,
  );
}
