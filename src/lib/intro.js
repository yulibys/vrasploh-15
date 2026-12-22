export function intro({ reduced, sc, root, page, revealOnScroll }) {
  if (reduced.matches || location.hash || sc.scrollTop > 0) return;
  const layer = document.createElement("div");
  layer.className = "intro";
  layer.setAttribute("aria-hidden", "true");
  layer.innerHTML =
    "<span>" +
    [..."ВРАСПЛОХ"]
      .map((c, j) => '<b style="--n:' + j + '">' + c + "</b>")
      .join("") +
    '</span><small>Бюро ситуативного юмора</small><i class="rail"></i><i class="rail lower"></i>';
  document.body.appendChild(layer);
  root.classList.add("entering");
  let cancelled = false;
  function finish() {
    if (cancelled) return;
    cancelled = true;
    layer.remove();
    for (let [i, el] of [
      ...page.querySelectorAll(".s0 .pic,.s0 .text:not(.word)"),
    ].entries()) {
      el.dataset.wait = (i % 3) * 55;
      revealOnScroll.observe(el);
    }
    root.classList.remove("entering");
    for (let e of triggers) window.removeEventListener(e, finish, true);
  }
  const triggers = ["pointerdown", "wheel", "keydown", "touchstart", "resize"];
  for (let e of triggers)
    window.addEventListener(e, finish, { capture: true, passive: true });
  const word = layer.firstChild;
  document.fonts.ready.then(() => {
    if (cancelled) return;
    let t = page.querySelector(".brand"),
      a = word.getBoundingClientRect(),
      b = t.getBoundingClientRect(),
      r =
        parseFloat(getComputedStyle(t).fontSize) /
        parseFloat(getComputedStyle(word).fontSize);
    let end =
      "translate(" +
      (b.left - a.left) +
      "px," +
      (b.top + b.height / 2 - a.top - (a.height * r) / 2) +
      "px) scale(" +
      r +
      ")";
    word.animate([{ transform: "none" }, { transform: end }], {
      delay: 2350,
      duration: 850,
      fill: "forwards",
      easing: "cubic-bezier(.68,0,.19,1)",
    });
    setTimeout(() => {
      if (!cancelled) {
        layer.style.background = "transparent";
      }
    }, 2610);
    setTimeout(finish, 3210);
  });
  setTimeout(finish, 5100);
}
