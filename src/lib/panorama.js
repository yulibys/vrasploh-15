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
  // Blend the tail into the actual first frame without a second video download.
  const opening = document.createElement("canvas");
  opening.className = "panorama";
  opening.setAttribute("aria-hidden", "true");
  opening.style.transition = "none";
  film.after(opening);
  let frame;
  function blend() {
    const remaining = film.duration - film.currentTime;
    opening.style.opacity = String(Math.max(0, 1 - remaining / 0.38));
    frame = film.requestVideoFrameCallback(blend);
  }
  film.onloadeddata = () => {
    if (!film.requestVideoFrameCallback || !film.videoWidth) return;
    opening.width = film.videoWidth;
    opening.height = film.videoHeight;
    opening.getContext("2d")?.drawImage(film, 0, 0);
    frame = film.requestVideoFrameCallback(blend);
  };
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  function sync() {
    opening.hidden = motion.matches;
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
    if (frame !== undefined) film.cancelVideoFrameCallback(frame);
    opening.remove();
    film.remove();
  };
}
