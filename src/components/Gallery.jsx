import { mountPanorama } from "../lib/panorama";
import React, { useState, useRef, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { cases, caseOrder } from "../lib/content";

const hero = ["doorway", "interview", "glove-door", "restaurant"];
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
    fill(".s2 .pic", ["principles"]);
    fill(".stage .pic", ["review-tour", "review-interview", "review-theatre"]);
    fill(".s6 .pic", teams);
    fill(".s10 .pic", ["key", "spoon", "glove"]);
    page.querySelectorAll(".s0 .pic,.s3 .pic").forEach((el, i) => {
      const id = i < 4 ? i : caseOrder[i - 4];
      const b = document.createElement("button");
      b.className = el.className + " reveal";
      b.style.cssText = el.style.cssText;
      photo(b, i < 4 ? hero[i] : photos[id]);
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
    caseOrder.forEach((v, j) => {
      const label = page.querySelector(".s3 .t" + j);
      label.classList.add("storyname");
      label.textContent = "0" + (v + 1) + "  " + cases[v][0];
    });
    const stopRestaurant = mountPanorama(page.querySelector(".s0 .p3"));
    const stopDoor = mountPanorama(page.querySelector(".s0 .p2"), window.gloveDoorSource || "/video/glove-door.mp4");
    return () => { stopRestaurant(); stopDoor(); };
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
        <p className="case-note">Пример сценария. Для вашего друга придумаем отдельную историю.</p>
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
