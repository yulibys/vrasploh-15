const $ = (q) => document.querySelector(q),
  all = (q) => [...document.querySelectorAll(q)];
const [s, r, l, f, qa] = personal
  ? [stepsSelf, rulesSelf, leadSelf, footSelf, faqSelf]
  : [steps, rules, lead, foot, faqFriend];
const projects = [
  [
    "Вторая встреча",
    "В кафе",
    "За соседним столиком сидит человек, который помнит ваш прошлый разговор до мелочей. Но ваш друг видит его впервые",
    "На второй чашке кофе к столику подходите вы и заканчиваете фразу, которую когда-то придумали вдвоём",
  ],
  [
    "Чужое интервью",
    "На прогулке",
    "Репортёр просит друга ответить на пару вопросов о городе. Каждый следующий вопрос всё больше напоминает его биографию",
    "Вместо последнего вопроса звучит ваша общая шутка. Микрофон переходит к вам",
  ],
  [
    "На репетиции",
    "В театре",
    "Друг заходит на открытую репетицию. Актёр сбивается на монологе, а подсказка почему-то лежит на соседнем кресле",
    "Стоит прочитать первую строчку, как труппа начинает разыгрывать вашу любимую историю",
  ],
  [
    "Постоянный гость",
    "В ресторане",
    "В новом заведении все знают гостя по имени. Официант безошибочно угадывает любимое блюдо и приносит «как всегда»",
    "На последней странице меню оказывается ваш рукописный рецепт с посвящением",
  ],
  [
    "В порядке очереди",
    "В книжном",
    "Каждый новый посетитель уверяет, что стоит за вашим другом. Очередь растёт, а касса свободна",
    "Друг оборачивается и видит знакомые лица. Все ждали встречи с ним",
  ],
  [
    "Место у окна",
    "В кофейне",
    "За столиком у окна незнакомец оставляет ключи. Посетители по очереди предлагают версии того, что они открывают",
    "Один из ключей подходит к маленькому чемодану с подарком от вас",
  ],
];
const prices = ["5 000", "10 000", "25 000", "50 000"].map(
  (v) => "от " + v + " ₽",
);
const formats = ["Light", "Duo", "Series", "Special"];
const descriptions = [
  "Один актёр и короткая сцена на привычном маршруте",
  "Два актёра подхватывают одну и ту же шутку",
  "Несколько сцен в разных местах складываются в одну историю",
  "Отдельная площадка, костюмы и актёрский состав под ваш сюжет",
];
const nav = personal
  ? { how: "Как это устроено", rules: "Границы", price: "Цена", faq: "Вопросы" }
  : {
      how: "Как это устроено",
      works: "Примеры",
      price: "Цена",
      team: "Команда",
      faq: "Вопросы",
    };
const links = (obj) =>
  Object.entries(obj)
    .map(
      ([id, name]) =>
        `<a href="${id.includes(".") ? id : "#" + id}">${name}</a>`,
    )
    .join("");
const icon = (n, c = "") =>
  `<img class="icon ${c}" src="art/${n}.svg" alt="" draggable="false">`;
const originals = {
  "secret": "glove-door",
  "team-01": "ilya",
  "team-02": "anton",
  "team-03": "vera",
  "team-04": "pavel",
  "team-05": "anna",
  "team-06": "lev",
  "team-07": "mark",
  "team-08": "nina",
  "review-01": "review-tour",
  "review-02": "review-theatre",
  "review-03": "review-interview",
  "case-01": "encounter",
  "case-02": "interview",
  "case-03": "rehearsal",
  "case-04": "restaurant",
  "case-05": "queue",
  "case-06": "keys"
};
const photo = (name) => {
  const n = photos.includes(name + ".webp") ? name : originals[name] || name;
  return !photos.includes(n + ".webp")
    ? '<span class="photo"></span>'
    : `<span class="photo"><img alt="" loading="lazy" src="photos/${n}.webp" onerror="this.remove()"></span>`;
};
const cta = (href = "#order", label = "Записаться на беседу") =>
  `<${href ? 'a href="' + href + '"' : 'button type="submit"'} class="cta"><span>${label}</span><i aria-hidden="true"></i></${href ? "a" : "button"}>`;
const line = (path, w = 1440, h = 900) =>
  `<svg class="line" aria-hidden="true" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path pathLength="1" d="${path}"/></svg>`;
const title = (t) => `<h2>${t}</h2>`;
const introMark = $("#mark").innerHTML;
const pile = [1, 2, 3, 2, 1, 1, 2, 1, 1, 2, 3, 4, 3, 2, 1];
const names = [
  "dot",
  "bang",
  "star",
  "wink",
  "pair",
  "arrow",
  "question",
  "quote",
  "shock",
  "pause",
  "smile",
];
const stack = pile
  .map(
    (num, i) =>
      `<div>${Array.from({ length: num }, (_, j) => `<span style="--delay:${(num - j - 1) * 0.32 + ((i * 7) % 13) * 0.057}s">${icon(names[(i * 3 + j * 5) % 11])}</span>`).join("")}</div>`,
  )
  .join("");
$("#site").innerHTML = `
<header><a class="brand" href="#top" aria-label="Врасплох, наверх">${introMark}${icon("word")}</a><nav>${links(nav)}</nav><div class="dock"></div><button class="menu" aria-expanded="false">Меню</button></header>
<main><section id="top">
${hasVideo ? `<video muted autoplay loop playsinline preload="metadata" src="video/${hasVideo}"></video>` : ""}
<div class="hero"><p>${personal ? "Розыгрыш для себя" : "Бюро ситуативного юмора"}</p>
<h1 aria-label="Врасплох">${$("#letters").innerHTML}
<b class="circle mint"></b><b class="circle pink"></b><b class="circle orange"></b><b class="eyes"></b>
${icon("star") + icon("question") + icon("pair")}</h1>
<div class="pitch"><p>${personal ? "Выберите дни для сюрприза.<br>Всё остальное — тайна" : "Разыграем вашего друга так,<br>что смеяться будете вместе"}</p><div class="seat">${cta()}</div>${icon("bang")}</div>
${icon("wink") + icon("arrow") + icon("dot") + line("M87.2 0 V12 Q87.2 19 94 19 H96 Q99 19 99 32 V51 Q99 64 95 64 H56 Q50 64 50 86 V100", 100, 100)}</div></section>
<section id="how">${line("M720 0 V52 Q720 120 652 120 H95 Q20 120 20 195 V430 Q20 495 85 495 H455 Q505 495 505 530 T555 565 H880 Q930 565 930 600 T980 635 H1355 Q1420 635 1420 700 V1050", 1440, 1050)}
<div class="split">${title(s[0])}<p>${s[1]}</p></div><div class="steps">${["quote", "star", "bang"].map((n, i) => `<article>${icon(n)}<strong>${s[i * 3 + 2]}</strong><h3>${s[i * 3 + 3]}</h3><p>${s[i * 3 + 4]}</p></article>`).join("")}</div>${cta()}</section>
<section class="dark" id="rules">${photo(personal ? "secret" : "principles")}<div>${title(r[0])}${["pair", "wink", "arrow"].map((n, i) => `<article>${icon(n)}<div><h3>${r[i * 2 + 1]}</h3><p>${r[i * 2 + 2]}</p></div></article>`).join("")}</div>${line(personal ? "M1420 0 V900" : "M1420 0 V760 Q1420 825 1355 825 H830 Q770 825 770 900")}${icon("dot", "right")}</section>
${
  personal
    ? ""
    : `<section id="works">${line("M770 0 Q770 40 720 40 H85 Q20 40 20 105 V1280 Q20 1350 90 1350 H1370 Q1420 1350 1420 1400", 1440, 1400)}${icon("dot", "left")}
<div class="gallery"><div class="caption">${title("Примеры\nпостановок")}<p>Шесть историй, которые начались<br>как обычный день</p></div>
${projects.map(([t], i) => `<button class="case c${i}" data-index="${i}">${photo("case-0" + (i + 1))}<span>0${i + 1}  ${t}</span></button>`).join("")}</div>
<div class="actions"><div class="trio"><b></b><b></b>${icon("arrow")}</div>${cta("#price", "Узнать стоимость")}</div></section>
<section id="reviews" class="dark">${line("M1420 0 V900")}${icon("dot", "right")}${title("Отзывы участников")}
<div class="reviews">${["shock", "wink", "smile"].map((n, i) => `<button class="review" aria-expanded="${!i}"><span class="author">${icon(n)}${reviews[i * 3]}</span><span class="story">${photo("review-0" + (i + 1))}<span><strong>${reviews[i * 3 + 1]}</strong>${reviews[i * 3 + 2]}</span></span></button>`).join("")}</div></section>`
}
<section id="price">${line("M1420 0 V800 Q1420 860 1360 860 H70 Q20 860 20 900")}${icon("dot", "bottom")}
<div class="split">${title("Стоимость\nпостановки")}<p>Каждую сцену пишем для одного человека. Цена зависит от числа актёров, мест действия и реквизита</p></div>
${formats.map((t, i) => `<button class="rate" data-index="${i}">${icon(["dot", "pair", "star", "smile"][i])}<span>${t}</span><small>${descriptions[i]}</small><strong>${prices[i]}</strong></button>`).join("")}${cta()}</section>
${
  personal
    ? ""
    : `<section id="team" class="dark">${line("M20 0 V900")}${icon("dot", "left")}<div class="split">${title("Наша\nкоманда")}<div class="faces">${icon("pause") + icon("shock") + icon("smile")}</div><p>Кто пишет сценарий, играет в сцене и собирает фильм на память</p></div>
<div class="crew">${Array.from({ length: 8 }, (_, i) => `<button aria-pressed="false">${photo("team-0" + (i + 1))}<em>${team[i * 3 + 2]}</em><span>${team[i * 3]} <small>${team[i * 3 + 1]}</small></span></button>`).join("")}</div></section>`
}
<section id="faq" class="duo">${line("M20 0 V900")}${icon("dot", "left")}<div class="panel dark">${title("Остались\nвопросы?")}<div class="float">${icon("question") + icon("shock") + icon("bang") + icon("pair")}</div></div>
<div>${qa.map(([q, , ans], i) => `<article><button aria-expanded="false" aria-controls="a${i}">${q}<i>+</i></button><div inert id="a${i}"><p>${ans}</p></div></article>`).join("")}</div></section>
<section id="order" class="duo">${line("M20 0 V800 Q20 860 80 860 H320 Q363 860 363 900")}${icon("dot", "bottom")}
<div class="panel dark">${title(l[0])}<p>${l[1]}</p><div class="maze">${line("M0 50 H30 Q36 50 36 40 V25 Q36 15 43 15 H47 M65 15 H70 Q78 15 78 28 V36 M78 66 V76 Q78 87 69 87 H67 M47 87 H45 Q39 87 39 75 V63 Q39 50 46 50 H65 M90 50 H100", 100, 100)}${icon("pause") + icon("shock") + icon("smile") + icon("wink")}</div></div>
<form><label>${l[2]}<input name="name" autocomplete="name" placeholder="Имя" maxlength="100" required></label>
<label>${l[5]}<input name="contact" placeholder="Телефон или Telegram" autocapitalize="off" spellcheck="false" maxlength="33" required></label>
<fieldset><legend>${l[8]}</legend>${prices.map((p) => `<label><input type="radio" name="budget" value="${p}"><span>${p}</span></label>`).join("")}</fieldset>
<label>${l[14]}<textarea name="${personal ? "limits" : "details"}" rows="1" placeholder="${l[15]}" maxlength="800"></textarea></label>
${cta("")}<output role="status"></output></form></section>
</main><footer class="dark">${line("M363 0 Q363 30 400 30 H1350 Q1420 30 1420 90 V670 Q1420 710 1380 710 H1310 Q1280 710 1280 760 V800")}
<div class="split">${title(f[0])}<div><p>${f[1]}</p>${cta(personal ? "index.html" : "self.html", personal ? "Разыграть друга" : "Хочу для себя")}</div></div>
<div class="columns"><div><small>О бюро</small>${links(personal ? { how: "Как это устроено", rules: "Что останется в тайне" } : { how: "Как это устроено", rules: "Принципы", team: "Команда" })}</div><div><small>Постановки</small>${links(personal ? { "index.html": "Для друга", "index.html#works": "Примеры", "index.html#reviews": "Отзывы" } : { "self.html": "Для себя", works: "Примеры", reviews: "Отзывы" })}</div><div><small>Беседа</small>${links({ price: "Стоимость", faq: "Вопросы", order: "Записаться на беседу" })}</div></div>
<div class="pile">${stack}</div>${icon("word", "signature")}</footer>
<dialog aria-labelledby="caseTitle"></dialog>`;
function bindWords(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode;
    if (t.parentElement.closest("svg,script,style")) continue;
    t.data = t.data.replace(
      /(^|[\s«(—])(и|а|в|во|на|под|у|к|ко|из|от|с|со|об|о|без|до|за|для|по|не|но|над|при|про|что|как|я|то|же|или|бы|вы|мы|всё|это)[ \n]+/giu,
      "$1$2 ",
    );
  }
}
bindWords($("#site"));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const header = $("header"),
  seat = $(".seat"),
  dock = $(".dock"),
  action = seat.firstElementChild;
function menu(open) {
  header.classList.toggle("open", open);
  $(".menu").setAttribute("aria-expanded", open);
  $(".menu").textContent = open ? "Закрыть" : "Меню";
}
$(".menu").onclick = () => menu(!header.classList.contains("open"));
$("nav").onclick = () => menu(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
let pivot = 0;
function sticky() {
  const y = Math.max(
    0,
    Math.min(scrollY, document.documentElement.scrollHeight - innerHeight),
  );
  if (y <= 10 || y < pivot - 7) {
    header.classList.remove("away");
    pivot = y;
  } else if (y > pivot + 10) {
    header.classList.add("away");
    pivot = y;
  }
  const scrolled = y > 10;
  header.classList.toggle("solid", scrolled);
  const inlineVisible = all("#how .cta,#price .cta").some((n) => {
    const box = n.getBoundingClientRect();
    return box.top > header.offsetHeight && box.bottom < innerHeight;
  });
  const need =
    !inlineVisible &&
    seat.getBoundingClientRect().bottom < header.offsetHeight &&
    $("#order").getBoundingClientRect().top > innerHeight * 0.65;
  if (need !== dock.contains(action)) {
    const current = action === document.activeElement;
    (need ? dock : seat).append(action);
    if (current) action.focus({ preventScroll: true });
    if (!reduced)
      action.animate(
        [{ transform: "translateY(12px) scale(.93)", opacity: 0 }, {}],
        { duration: 320, easing: "ease-out" },
      );
  }
}
addEventListener("scroll", sticky, { passive: true });
addEventListener("resize", sticky);
sticky();
const watch = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("seen");
        watch.unobserve(e.target);
      }
    }),
  { threshold: 0.035 },
);
all(
  "section,footer,.pile,.rate,.case,.steps article,.crew button,.panel",
).forEach((n) => watch.observe(n));
const intro = async () => {
  if (reduced || (location.hash && location.hash !== "#top")) return;
  const reload =
    performance.getEntriesByType("navigation")[0]?.type === "reload";
  if (reload) {
    history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" });
    sticky();
  }
  if (scrollY) return;
  try {
    if (!reload && sessionStorage.vrasploh) return;
    sessionStorage.vrasploh = "1";
  } catch {}
  const overlay = document.createElement("button");
  overlay.className = "intro";
  overlay.setAttribute("aria-label", "Пропустить заставку");
  overlay.innerHTML = `<div>${introMark}${icon("word")}</div>`;
  document.body.classList.add("landing");
  document.body.append(overlay);
  let done = false;
  const stop = () => {
    if (done) return;
    done = true;
    document.body.classList.remove("landing");
    if (reload) history.scrollRestoration = "auto";
    overlay.remove();
    removeEventListener("scroll", stop);
    removeEventListener("keydown", stop);
  };
  overlay.onclick = stop;
  addEventListener("scroll", stop);
  addEventListener("keydown", stop);
  setTimeout(stop, 3200);
  await new Promise((resolve) => setTimeout(resolve, 1570));
  if (done) return;
  const from = overlay.firstElementChild.getBoundingClientRect(),
    to = $(".brand").getBoundingClientRect();
  const flight = overlay.firstElementChild.animate(
    [
      { transform: "none" },
      {
        transform: `translate(${to.x - from.x}px,${to.y - from.y}px) scale(${to.width / from.width})`,
      },
    ],
    { duration: 710, easing: "cubic-bezier(.68,0,.15,1)", fill: "forwards" },
  );
  overlay.classList.add("exit");
  all("h1 path").forEach((el, i) =>
    el.animate(
      [
        { transform: "translateY(110px)", opacity: 0 },
        { transform: "translateY(-7px)", opacity: 1, offset: 0.77 },
        {},
      ],
      { delay: 200 + i * 48, duration: 540, fill: "backwards" },
    ),
  );
  flight.finished.then(stop, stop);
};
intro();
if (reduced) $("video")?.pause();
const modal = $("dialog");
function openCase(i) {
  const [name, where, start, end] = projects[i];
  modal.innerHTML = `<button class="close" aria-label="Закрыть">×</button><div>${photo("case-0" + (i + 1))}</div><article><small>0${i + 1}  /  ${where}</small><h2 id="caseTitle">${name}</h2><p>${start}</p><p>${end}</p>${cta("#order", "Обсудить похожую идею")}</article>`;
  modal.querySelector(".close").onclick = () => modal.close();
  modal.querySelector("a").onclick = () => modal.close();
  bindWords(modal);
  modal.showModal();
}
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
all(".case").forEach((n) => (n.onclick = () => openCase(+n.dataset.index)));
all(".review").forEach(
  (btn) =>
    (btn.onclick = () =>
      all(".review").forEach((n) =>
        n.setAttribute("aria-expanded", n === btn),
      )),
);
all(".crew button").forEach(
  (btn) =>
    (btn.onclick = () =>
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("aria-pressed") !== "true",
      )),
);
all("#faq button").forEach(
  (btn) =>
    (btn.onclick = () => {
      const open = btn.getAttribute("aria-expanded") === "false";
      all("#faq button").forEach((n) => {
        n.setAttribute("aria-expanded", n === btn && open);
        n.nextElementSibling.inert = !(n === btn && open);
      });
    }),
);
const form = $("form"),
  contact = form.elements.contact,
  statusBox = $("output");
all(".rate").forEach(
  (btn) =>
    (btn.onclick = () => {
      const input = all("fieldset input")[+btn.dataset.index];
      input.checked = true;
      location.hash = "order";
      form.elements.name.focus({ preventScroll: true });
    }),
);
function mask(v) {
  v = v.trim();
  if (!v) return "";
  if (!/^[+\d(]/.test(v))
    return "@" + v.replace(/^@+/, "").replace(/\s/g, "").slice(0, 32);
  let d = v.replace(/\D/g, "");
  if (/^[78]/.test(d)) d = d.slice(1);
  if (v === "+78") d = "";
  d = d.slice(0, 10);
  return (
    "+7" +
    (d ? " (" + d.slice(0, 3) : "") +
    (d.length > 3 ? ") " + d.slice(3, 6) : "") +
    (d.length > 6 ? "-" + d.slice(6, 8) : "") +
    (d.length > 8 ? "-" + d.slice(8) : "")
  );
}
contact.oninput = (e) => {
  contact.setCustomValidity("");
  const pos = contact.selectionStart,
    old = contact.value;
  const tail = old.slice(pos).replace(/\D/g, "").length;
  contact.value =
    e.inputType === "deleteContentBackward" && ["+", "@"].includes(old)
      ? ""
      : mask(old);
  if (tail && contact.value.startsWith("+")) {
    let j = contact.value.length,
      k = tail;
    while (j && k) {
      if (/\d/.test(contact.value[--j])) k--;
    }
    contact.setSelectionRange(j, j);
  }
};
form.onsubmit = async (e) => {
  e.preventDefault();
  const button = form.querySelector("button");
  if (button.disabled) return;
  const data = Object.fromEntries(new FormData(form));
  data.personal = personal;
  if (!data.name.trim()) {
    form.elements.name.focus();
    statusBox.textContent = "Укажите имя";
    return;
  }
  if (
    !/^(@[a-zA-Z][a-zA-Z0-9_]{4,31}|\+7 \(\d{3}\) \d{3}-\d{2}-\d{2})$/.test(
      data.contact,
    )
  ) {
    contact.setCustomValidity(
      "Введите номер целиком или ник Telegram латиницей, например @vasha_ulia",
    );
    contact.reportValidity();
    return;
  }
  button.disabled = true;
  statusBox.textContent = "Отправляем…";
  try {
    const result = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(19000),
    });
    if (result.status === 204) {
      form.reset();
      statusBox.textContent = "Заявка отправлена. Скоро свяжемся с вами";
    } else if (result.status === 429)
      statusBox.textContent = "Подождите немного и попробуйте снова";
    else throw Error();
  } catch {
    statusBox.textContent =
      "Не удалось подтвердить отправку. Проверьте соединение и попробуйте ещё раз";
  } finally {
    button.disabled = false;
  }
};

// Scale the path itself so the dash and the stroke share the same coordinates.
all(".line").forEach((svg) => {
  const path = svg.querySelector("path"),
    raw = path.getAttribute("d");
  const { width: w, height: h } = svg.viewBox.baseVal;
  const draw = () => {
    const width = svg.clientWidth,
      height = svg.clientHeight;
    if (!width || !height) return;
    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    let shape =
      w === 100 && svg.closest(".hero") && innerWidth <= 760
        ? "M95 0 V52 Q95 64 87 64 H12 Q2.5 64 2.5 76 V100"
        : raw;
    if (svg.closest(".hero")) {
      const dot = $(".pitch .icon").getBoundingClientRect();
      const x =
        ((dot.left +
          (dot.width * 33.0747) / 67 -
          svg.getBoundingClientRect().left) *
          100) /
        width;
      shape = shape
        .replace(/^M[\d.]+/, "M" + x)
        .replace("Q87.2 ", "Q" + x + " ")
        .replace("Q95 ", "Q" + x + " ");
    }
    path.setAttribute(
      "d",
      shape.replace(/[MLQHVT][^MLQHVT]*/g, (seg) => {
        const cmd = seg[0];
        return (
          cmd +
          seg
            .slice(1)
            .trim()
            .split(/\s+/)
            .map(
              (num, i) => num * (cmd === "V" || i % 2 ? height / h : width / w),
            )
            .join(" ") +
          " "
        );
      }),
    );
  };
  if (svg.closest(".hero")) svg.addEventListener("align", draw);
  new ResizeObserver(draw).observe(svg);
  draw();
});
const cover = $(".hero");
function alignHero() {
  const path = cover.querySelector(".line"),
    mark = $(".pitch .icon").getBoundingClientRect();
  const y = mark.top + (53.5825 / 67) * mark.height;
  path.style.top = y - cover.getBoundingClientRect().top + "px";
  path.style.height = $("#top").getBoundingClientRect().bottom - y + 1 + "px";
  path.dispatchEvent(new Event("align"));
}
const heroObserver = new ResizeObserver(alignHero);
for (const node of [$("#top"), cover, $(".pitch"), $(".pitch .icon")])
  heroObserver.observe(node);
addEventListener("resize", alignHero);
document.fonts.ready.then(alignHero);
alignHero();
