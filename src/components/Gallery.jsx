import { mountPanorama } from "../lib/panorama";
import React, { useState, useRef, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { cases, reviews } from "../lib/content";


const reactions = [
  ...reviews.map(([, quote, author]) => [quote, author]),
  ["Я попросила принести лимон отдельно. Они оба записали это в блокноты.", "Даша"],
  ["В какой-то момент я уже сам следил, чтобы никто не оказался первым.", "Саша"],
  ["Я нарочно вернулась на две страницы. Хотела услышать, как они будут листать обратно.", "Алёна"],
];
const photos = ["tour", "recorders", "rehearsal", "chefs", "queue", "library"];
const budgets = ["encounter", "keys", "stage", "route"];
const teams = ["ilya", "anton", "vera", "pavel", "anna", "lev", "mark", "nina"];
const url = (name) => "/photos/" + name + ".webp";
function photo(el, name) {
  el.classList.add("photograph");
  el.style.backgroundImage = 'url("' + url(name) + '")';
}
export function setBudget(i) {
  photo(document.getElementById("pricepic"), budgets[i]);
}

function Gallery() {
  const [active, setActive] = useState(0);
  const dialog = useRef(null);
  const touch = useRef(null);
  const [title, first, second] = cases[active];
  function move(delta) {
    setActive((i) => (i + delta + cases.length) % cases.length);
  }
  useLayoutEffect(() => {
    const page = document.querySelector('[data-page="0"]');
    const fill = (selector, list) =>
      page.querySelectorAll(selector).forEach((el, i) => photo(el, list[i]));


    fill(".s6 .pic", teams);
    fill(".s10 .pic", ["key", "spoon", "glove"]);
    photo(page.querySelector(".s0 .p3"), "restaurant");
    page.querySelectorAll(".s3 .pic").forEach((el, i) => {
      const id = i;
      const b = document.createElement("button");
      b.className = el.className + " reveal";
      b.style.cssText = el.style.cssText;
      photo(b, photos[id]);
      b.append(document.createElement("span"));
      b.firstChild.textContent = "Подробнее";
      b.setAttribute("aria-label", "Подробнее — " + cases[id][0]);
      b.setAttribute("aria-haspopup", "dialog");
      b.onclick = () => {
        setActive(id);
        dialog.current.showModal();
        dialog.current.scrollTop = 0;
      };
      el.replaceWith(b);
    });
    const stopRestaurant = mountPanorama(page.querySelector(".s0 .p3"));
    return stopRestaurant;
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="caseTitle"
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(e) => (touch.current = e.touches[0])}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const end = e.changedTouches[0],
          dx = end.clientX - touch.current.clientX,
          dy = end.clientY - touch.current.clientY;
        if (Math.abs(dx) > Math.max(52, Math.abs(dy) * 1.5))
          move(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div
        className="pic casePhoto photograph"
        style={{ backgroundImage: "url(" + url(photos[active]) + ")" }}
      />
      <header>
        <span>Постановка / 0{active + 1} из 06</span>
        <button aria-label="Закрыть" onClick={() => dialog.current.close()}>
          Закрыть ×
        </button>
      </header>
      <article key={active} aria-live="polite">
        <h2 id="caseTitle">{title}</h2>
        <p><strong>Завязка</strong><br />{first}</p>
        <p><strong>Развитие сцены</strong><br />{second}</p>
        <blockquote>«{reactions[active][0]}»<cite>{reactions[active][1]}</cite></blockquote>
        <p className="case-note">Сценарий и реплика участника вымышлены.</p>
      </article>
      <footer>
        <button onClick={() => move(-1)}>← Назад</button>
        <button onClick={() => move(1)}>Далее →</button>
      </footer>
    </dialog>
  );
}
export function mountGallery() {
  const root = createRoot(document.getElementById("gallery"));
  flushSync(() => root.render(<Gallery />));
}
