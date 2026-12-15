import { intro } from "./lib/intro";
import {
  offers,
  reviews,
  thoughts,
  crew,
  budgets13 as personalBudgets,
} from "./lib/content";
import { mountGallery, setBudget } from "./components/Gallery";
import { bindOrders } from "./lib/orders";

const $ = (q) => document.querySelector(q),
  all = (q) => [...document.querySelectorAll(q)],
  root = document.documentElement;

const pages = all(".page"),
  reduced = matchMedia("(prefers-reduced-motion: reduce)");
let mode = 0,
  page = pages[0],
  sections = [],
  menu = [],
  night = false,
  sc;
function origin(s) {
  return s.offsetTop;
}
function progress() {
  if (!sc || reduced.matches) return;
  let y = sc.scrollTop,
    h = sc.clientHeight;
  let active = sections.find(
    (v) => v.offsetTop + v.offsetHeight > y + h * 0.35,
  );
  for (let v of sections)
    v.querySelector(".guide").classList.toggle("on", active === v);
  if (!mode) {
    for (let j of []) {
      const n = sections[j];
      n.style.setProperty(
        "--spin9",
        Math.max(
          0,
          Math.min(180, ((y - n.offsetTop + (j ? h * 0.65 : 0)) / h) * 200),
        ) + "deg",
      );
    }
    sections[0].style.setProperty("--travel", Math.min(1, (y / h) * 1.6));
    return;
  }
}
function mark() {
  motion();
  progress();
  if (!sc) return;
  let at =
    sc.scrollTop +
    Math.max(
      page.querySelector("nav").offsetHeight + 4,
      sc.clientHeight * 0.22,
    );
  const j = sections.reduce((v, s, i) => (origin(s) <= at ? i : v), 0);
  const target = (
    mode ? [0, 1, 2, 3, 4, 5, 6, 6, 6] : [0, 1, 1, 3, 3, 5, 6, 7, 8, 8, 8]
  )[j];
  const item = menu.find((b) => +b.dataset.go === target) || menu[0];
  const point = page.querySelector(".needle");
  if (point.dataset.current !== String(target)) {
    point.dataset.current = String(target);
    point.classList.remove("land14");
    requestAnimationFrame(() => point.classList.add("land14"));
  }
  point.style.left =
    item.offsetLeft +
    (item.classList.contains("navlink") ? 0 : item.offsetWidth / 2) +
    "px";
  for (let b of menu)
    b === item
      ? b.setAttribute("aria-current", "location")
      : b.removeAttribute("aria-current");
}
function go(i) {
  collapse();
  sc.scrollTo({
    top: i
      ? Math.max(
          0,
          origin(sections[i]) - page.querySelector("nav").offsetHeight,
        )
      : 0,
    behavior: reduced.matches ? "auto" : "smooth",
  });
}
function collapse() {
  for (let b of all(".hamb")) {
    b.setAttribute("aria-expanded", false);
    b.textContent = "Меню";
    b.parentElement.classList.remove("unfold");
  }
}
for (let b of all(".hamb"))
  b.onclick = () => {
    let open = b.getAttribute("aria-expanded") === "false";
    b.setAttribute("aria-expanded", open);
    b.textContent = open ? "Закрыть" : "Меню";
    b.parentElement.classList.toggle("unfold", open);
  };
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") collapse();
});
for (let v of all(".screen")) {
  v.addEventListener("scroll", mark, { passive: true });
  v.addEventListener("click", collapse);
}
function route(m = 0) {
  collapse();
  mode = m;
  pages.forEach((p, i) => (p.hidden = i !== mode));
  page = pages[mode];
  sc = page.querySelector(".screen");
  sections = [...page.querySelectorAll("section")];
  menu = [...page.querySelectorAll("nav [data-go]")];
  document.title = "Врасплох · " + (mode ? "Для себя" : "Для друга");
  sc.scrollTop = 0;
  mark();
  if (!reduced.matches)
    page.animate([{ opacity: 0.42 }, { opacity: 1 }], { duration: 175 });
}
addEventListener("resize", () => {
  mark();
  collapse();
});
for (let b of all("[data-go]")) b.onclick = () => go(+b.dataset.go);
for (let b of all("[data-swap]"))
  b.onclick = () => {
    route(1 - mode);
    page.querySelector(".brand").focus({ preventScroll: true });
  };
for (let b of all(".switch")) {
  b.setAttribute("role", "switch");
  b.innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1V5M12 19V23M1 12H5M19 12H23M4 4L7 7M17 17L20 20M4 20L7 17M17 7L20 4"/></svg><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 16A9 9 0 0 1 8 4A9 9 0 1 0 20 16Z"/></svg>';
}
function theme(i) {
  night = !!i;
  for (let b of all(".switch")) {
    b.setAttribute("aria-checked", night);
    b.title = night ? "Включить светлую тему" : "Включить тёмную тему";
  }
  root.classList.toggle("dark", night);
  for (let b of all("[data-theme]"))
    b.setAttribute("aria-pressed", +b.dataset.theme === i);
  for (let b of all(".switch"))
    b.setAttribute(
      "aria-label",
      night ? "Включить светлую тему" : "Включить тёмную тему",
    );
  for (let t of all(".themeDot")) t.style.top = (i ? 276 : 191) / 16 + "rem";
  mark();
}
for (let b of all("[data-theme]")) b.onclick = () => theme(+b.dataset.theme);
for (let b of all(".switch")) b.onclick = () => theme(+!night);
function choose(i, mirror = true) {
  for (let b of all(".tab")) {
    let on = i === +b.dataset.tab;
    b.setAttribute("aria-pressed", on);
    if (on) $(".pointer").style.left = [14.35, 38.13, 61.91, 85.65][i] + "%";
  }
  setBudget(i);
  let box = $("#offer");
  box.innerHTML =
    '<div style="font-size:1.375rem;letter-spacing:-.06em;line-height:1.8125rem;height:3.9375rem" class="medium">' +
    offers[i][0] +
    "</div>" +
    offers[i]
      .slice(1)
      .map(
        (text, n) =>
          '<div style="font-size:1.0625rem;line-height:1.4375rem;height:2.6875rem;letter-spacing:-.06em"><span class="dim" style="display:inline-block;width:3.0625rem;font-size:0.9375rem">0' +
          (n + 1) +
          ".</span>" +
          text +
          "</div>",
      )
      .join("");
  if (mirror) {
    $('input[value="' + i + '"]').checked = true;
    if (!reduced.matches)
      box.animate(
        [
          { opacity: 0.25, transform: "translateY(0.25rem)" },
          { opacity: 1, transform: "translateY(0px)" },
        ],
        { duration: 195 },
      );
  }
}
for (let b of all(".tab")) b.onclick = () => choose(+b.dataset.tab);
for (let r of all('[type=radio][name="budget"]'))
  r.onchange = () => {
    if (/^[0-3]$/.test(r.value)) choose(+r.value, false);
  };

for (let b of all(".faq button"))
  b.onclick = () => {
    let open = b.getAttribute("aria-expanded") !== "true";
    for (let t of b.parentElement.querySelectorAll("button")) {
      t.setAttribute("aria-expanded", open && t === b);
      t.nextElementSibling.hidden = !open || t !== b;
    }
  };

if ("IntersectionObserver" in window) {
  const watch = new IntersectionObserver((events) =>
    events.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("seen");
        watch.unobserve(e.target);
      }
    }),
  );
  all("section").forEach((e) => watch.observe(e));
} else all("section").forEach((e) => e.classList.add("seen"));
for (let b of all(".btn")) {
  const mask = document.createElement("span"),
    txt = document.createElement("span");
  mask.className = "clip";
  txt.className = "roller";
  txt.textContent = b.textContent;
  txt.dataset.copy = txt.textContent;
  b.setAttribute("aria-label", txt.textContent);
  mask.setAttribute("aria-hidden", "true");
  mask.appendChild(txt);
  b.replaceChildren(mask);
  b.addEventListener("pointerenter", (e) => {
    let r = b.getBoundingClientRect();
    b.style.setProperty("--x", ((e.clientX - r.left) / r.width) * 100 + "%");
    b.style.setProperty("--y", ((e.clientY - r.top) / r.height) * 100 + "%");
  });
}

const review = $(".s4"),
  stage = $(".stage"),
  slides = all(".stage .pic"),
  arrow = $(".reviewnav"),
  counter = $(".reviewnav output");
let current = -1,
  previousScroll = 0,
  turn = 0;
function renderReview(i) {
  i = (i + 3) % 3;
  if (i === current) return;
  current = i;
  slides.forEach((s, j) => {
    const slot = ((j - i + 4) % 3) - 1;
    const prior = Number(s.style.getPropertyValue("--slot") || 0);
    if (Math.abs(prior - slot) > 1) {
      s.style.transition = "none";
      s.style.opacity = "0";
      s.style.setProperty("--slot", slot);
      void s.offsetWidth;
      s.style.transition = "";
      s.style.opacity = "";
    }
    s.style.setProperty("--slot", slot);
    s.toggleAttribute("data-active", !slot);

    s.dataset.no = "0" + (j + 1);
    s.onclick = () => jumpReview(j);
  });
  [".t4", ".t3", ".t5"].forEach((q, j) => {
    let n = stage.querySelector(q);
    n.textContent = reviews[i][j];
    if (!reduced.matches)
      n.animate(
        [
          { opacity: 0, translate: "0 .55rem" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 480, easing: "ease-out" },
      );
  });
  counter.textContent = "0" + (i + 1) + " / 03";
  counter.setAttribute("aria-label", reviews[i].join(" "));
}
function jumpReview(i) {
  i = (i + 3) % 3;
  const space = review.offsetHeight - stage.offsetHeight;
  if (space > 10)
    sc.scrollTop =
      review.offsetTop -
      page.querySelector("nav").offsetHeight +
      space * [0.08, 0.5, 0.92][i];
  renderReview(i);
}
arrow.firstElementChild.onclick = () => jumpReview(current - 1);
arrow.lastElementChild.onclick = () => jumpReview(current + 1);
let touch;
stage.addEventListener("touchstart", (e) => (touch = e.touches[0].clientX), {
  passive: true,
});
stage.addEventListener(
  "touchend",
  (e) => {
    let dx = e.changedTouches[0].clientX - touch;
    if (Math.abs(dx) > 50) jumpReview(current - Math.sign(dx));
  },
  { passive: true },
);

const idleRails = [];

const budget13 = $(".budget13"),
  options13 = all(".budget13 button"),
  copy13 = $(".summary13");
options13.forEach(
  (b, i) =>
    (b.onclick = () => {
      options13.forEach((el, k) =>
        el.setAttribute("aria-pressed", String(i === k)),
      );
      copy13.firstElementChild.textContent = personalBudgets[i][1];
      copy13.lastElementChild.textContent = personalBudgets[i][2];
      if (!reduced.matches)
        copy13.animate(
          [
            { opacity: 0.18, clipPath: "inset(0 46%)" },
            { opacity: 1, clipPath: "inset(0 0%)" },
          ],
          { duration: 480, easing: "cubic-bezier(.18,.68,.26,1)" },
        );
    }),
);
const revealOnScroll = new IntersectionObserver(
  (items) => {
    for (const item of items) {
      if (!item.isIntersecting) continue;
      const el = item.target;
      revealOnScroll.unobserve(el);
      if (reduced.matches) continue;
      const cell = el.matches(".pic,.budget13,.faq,.tab"),
        delay = Number(el.dataset.wait || 0);
      const frames = cell
        ? [{ clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(0 0% 0 0%)" }]
        : [
            { opacity: 0, translate: "0 .35rem", filter: "blur(2px)" },
            { opacity: 1, translate: "0 0", filter: "blur(0px)" },
          ];
      const anim = el.animate(frames, {
        duration: cell ? 910 : 730,
        delay,
        fill: "backwards",
        easing: "cubic-bezier(.23,.73,.19,1)",
      });
      el.addEventListener("focusin", () => anim.finish(), { once: true });
    }
  },
  { rootMargin: "0px 0px -3% 0px" },
);
function setupMotion() {
  for (let s of all("section")) {
    let list = s.querySelectorAll(
      ".text:not(.word,.crew,.age),.piece:not(.headline),.pic,.budget13,.faq,.tab",
    );
    let seq = 0;
    for (let el of list) {
      if (
        el.matches("button:not(.pic,.tab),.field,.step") ||
        (el.closest(".stage") && el.matches(".pic,.t3,.t4,.t5")) ||
        (el.matches(".title") && parseFloat(el.style.fontSize) > 1.65)
      )
        continue;
      el.dataset.wait = (el.matches(".pic") ? 55 : 230) + (seq++ % 3) * 78;
      if (s.matches(".s0") && $(".intro")) continue;
      revealOnScroll.observe(el);
    }
  }
}
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const s = e.target;
      if (!reduced.matches) {
        const blocks = s.querySelectorAll(".title:not(.crew):not(.subdued)");
        let titles = [...blocks]
          .filter(
            (t) =>
              t.classList.contains("headline") ||
              parseFloat(getComputedStyle(t).fontSize) >
                1.65 * parseFloat(getComputedStyle(root).fontSize),
          )
          .slice(0, 2);
        titles.forEach((t, i) =>
          t.animate(
            [
              { opacity: 0, filter: "blur(4px)", translate: "0 .22em" },
              { opacity: 1, filter: "blur(0px)", translate: "0 0" },
            ],
            {
              duration: 930,
              delay: 125 + i * 165,
              fill: "backwards",
              easing: "cubic-bezier(.15,.64,.26,1)",
            },
          ),
        );
        if (
          s.matches(
            '.s1,.s3,.c1,.c2,.c3,.c4,.form,[aria-label="Вопросы"],[aria-label="Бюджет постановки"],[aria-label="Команда"],.s9',
          )
        ) {
          const svg = s.querySelector("svg.grid"),
            r = s.getBoundingClientRect();
          const mobile = matchMedia("(max-width:62em)").matches;
          const firstPic = s.querySelector(".pic");
          const stop = firstPic
            ? Math.max(1, firstPic.offsetTop)
            : mobile
              ? Math.min(r.height, innerHeight * 0.66)
              : Math.min(r.height, innerHeight * 0.8);
          const start = mobile ? 0 : (+s.dataset.rail * r.width) / 1512;
          const sheet = document.createElement("i");
          sheet.className = "opening12";
          sheet.setAttribute("aria-hidden", "true");
          sheet.style.top = start + "px";
          sheet.style.height = stop - start + "px";
          s.appendChild(sheet);
          const anim = sheet.animate(
            [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(100% 0 0 0)" }],
            {
              duration: 1160,
              easing: "cubic-bezier(.35,.03,.19,1)",
              fill: "forwards",
            },
          );
          const edge = document.createElement("i");
          edge.className = "edge12";
          edge.style.top = start + "px";
          s.appendChild(edge);
          edge.animate(
            [
              { transform: "translateY(0)", opacity: 0 },
              { opacity: 1, offset: 0.12 },
              { opacity: 1, offset: 0.78 },
              { transform: "translateY(" + (stop - start) + "px)", opacity: 0 },
            ],
            {
              duration: 1160,
              easing: "cubic-bezier(.35,.03,.19,1)",
              fill: "forwards",
            },
          );
          const clear = () => {
            sheet.remove();
            edge.remove();
          };
          anim.onfinish = clear;
          anim.oncancel = clear;
        }
      }
      sectionObserver.unobserve(s);
    }
  },
  { rootMargin: "0px 0px -9% 0px" },
);
for (let s of all("section")) {
  const g = s.querySelector("svg.grid");
  if (!g) continue;
  let rail = g.querySelector(".line-draw"),
    y = rail
      ? Number(rail.getAttribute("d").match(/[.0-9]+/g)[1]) +
        Number(rail.getAttribute("transform")?.match(/[.0-9]+/g)?.[1] || 0)
      : s.classList.contains("c0")
        ? 106
        : 52;
  if (!rail)
    rail = [...g.querySelectorAll("path")].find(
      (p) => p.getAttribute("d") === "M0 " + y + "L1512 " + y,
    );
  if (rail) {
    rail.removeAttribute("pathLength");
    rail.setAttribute("class", "single12");
    const dot = document.createElementNS(g.namespaceURI, "circle");
    dot.setAttribute("cy", y);
    dot.setAttribute("r", 3.1);
    dot.setAttribute("class", "marker12");
    g.appendChild(dot);
  }
  s.dataset.rail = y;
  if (rail) {
    const pivot = document.createElementNS(g.namespaceURI, "path");
    pivot.setAttribute("class", "pivot13");
    pivot.setAttribute("d", "M739 " + y + "h34");
    g.appendChild(pivot);
  }
  if (!s.matches(".s0,.c0,.foot")) sectionObserver.observe(s);
  idleRails.push([s, g, rail, y]);
}
let lastQuiet;
function quietSection() {
  if (!sc || reduced.matches) return;
  let near = null,
    dist = Infinity;
  for (let [s, g, t, y] of idleRails) {
    if (!page.contains(s)) continue;
    const b = g.getBoundingClientRect();
    if (!b.height || b.bottom < 70 || b.top > innerHeight) continue;
    const yy = b.top + (y * b.height) / g.viewBox.baseVal.height;
    const d = Math.abs(yy - innerHeight * 0.28) + (yy < 55 ? innerHeight : 0);
    if (d < dist) {
      near = s;
      dist = d;
    }
  }
  if (near !== lastQuiet) {
    lastQuiet?.classList.remove("listening");
    near?.classList.add("listening");
    lastQuiet = near;
  }
}

function motion() {
  quietSection();

  if (!sc || reduced.matches) return;
  let y = sc.scrollTop;
  page.style.setProperty("--flow", ((-y * 0.23) % 56) + "px");
  if (mode) return;
  let space = review.offsetHeight - stage.offsetHeight;
  if (space < 10) return;
  let amount =
    (y - review.offsetTop + page.querySelector("nav").offsetHeight) / space;
  renderReview(amount < 0.3 ? 0 : amount < 0.7 ? 1 : 2);
}

crew.forEach((n, j) => {
  let t = $(".s6 .t" + (3 + j * 2)),
    age = $(".s6 .t" + (4 + j * 2)),
    p = $(".s6 .p" + j);
  t.classList.add("crew");
  age.classList.add("age");
  let role = t.textContent;
  t.textContent = n + ", " + age.textContent;
  age.textContent = role;
  age.style.fontSize = "1rem";
  age.style.left =
    parseFloat(p.style.left) + parseFloat(p.style.width) - 11.1 + "%";
  age.style.width = "10.1%";
  age.style.textAlign = "right";
  p.removeAttribute("aria-hidden");
  p.tabIndex = 0;
  p.setAttribute("role", "img");
  p.setAttribute("aria-label", n + " — " + thoughts[j]);
  let el = document.createElement("span");
  el.className = "thought";
  el.textContent = thoughts[j];
  p.append(el);
});

for (let form of all(".form")) {
  let fields = [...form.querySelectorAll(".field")];
  form.addEventListener("focusin", (e) => {
    let i = fields.indexOf(e.target);
    form.style.setProperty(
      "--active14",
      ([242, 382, 530, 733][i] || (form.classList.contains("s8") ? 843 : 733)) /
        16 +
        "rem",
    );
  });
}
mountGallery();
bindOrders();
renderReview(0);

const glue8 = (s) =>
  s.replace(
    /(^|[\s«(])((?:в|во|к|ко|с|со|вне|про|от|до|за|без|на|для|из|о|об|по|под|над|перед|через|после|у|при|из-за|и|а|но|не|или|как|что|я|вы|мы|всё|это|то|себя|его|ее|её)) +(?=\S)/giu,
    "$1$2 ",
  );
function bindWords(node) {
  if (node.nodeType === 3) {
    let t = glue8(glue8(node.data));
    if (t !== node.data) node.data = t;
  } else if (node.nodeType === 1 && !node.matches("script,style,svg"))
    node.childNodes.forEach(bindWords);
}
bindWords(document.body);
new MutationObserver((records) =>
  records.forEach((r) => r.addedNodes.forEach(bindWords)),
).observe(document.body, { subtree: true, childList: true });
route(location.hash === "#self" ? 1 : 0);
theme(0);
choose(1, false);
document.fonts.ready.then(mark);
intro({ reduced, sc, root, page, revealOnScroll });
setupMotion();
