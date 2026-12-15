export function mountPanorama(button, source = window.panoramaSource || "/video/restaurant.mp4") {
  const film = document.createElement("video");
  film.className = "panorama";
  film.muted = true;
  film.defaultMuted = true;
  film.loop = true;
  film.playsInline = true;
  film.preload = "none";
  film.setAttribute("aria-hidden", "true");
  button.prepend(film);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  function sync() {
    if (!visible || document.hidden || motion.matches) {
      if (!film.paused) film.pause();
      film.hidden = motion.matches;
      return;
    }
    film.hidden = false;
    if (!film.hasAttribute("src"))
      film.src = source;
    film.play().catch(() => {
      if (film.paused) film.classList.remove("playing");
    });
  }
  film.onplaying = () => film.classList.add("playing");
  film.onerror = () => film.classList.remove("playing");
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.18;
      sync();
    },
    { threshold: [0, 0.18] },
  );
  observer.observe(button);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
    motion.removeEventListener("change", sync);
    if (!film.paused) film.pause();
    film.remove();
  };
}
