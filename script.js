function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;
  document.documentElement.classList.add("js-reveal");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: "0px 0px -8% 0px" },
  );

  elements.forEach((element) => observer.observe(element));
}

function initProjectVideos() {
  const videos = document.querySelectorAll(".project-card video");
  if (!videos.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const loadObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        const source = target.querySelector("source[data-src]");
        if (source) {
          source.src = source.dataset.src;
          source.removeAttribute("data-src");
          target.load();
        }
        observer.unobserve(target);
      });
    },
    { rootMargin: "300px 0px" },
  );

  const playObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        target.dataset.inView = String(isIntersecting);
        if (isIntersecting && !document.hidden && !reducedMotion.matches) {
          target.play().catch(() => {});
        } else {
          target.pause();
        }
      });
    },
    { threshold: 0.2 },
  );

  const syncPlayback = () => {
    videos.forEach((video) => {
      if (video.dataset.inView === "true" && !document.hidden && !reducedMotion.matches) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  };

  videos.forEach((video) => {
    video.addEventListener("canplay", () => {
      if (video.dataset.inView === "true" && !document.hidden && !reducedMotion.matches) {
        video.play().catch(() => {});
      }
    });
    loadObserver.observe(video);
    playObserver.observe(video);
  });
  document.addEventListener("visibilitychange", syncPlayback);
  reducedMotion.addEventListener?.("change", syncPlayback);
}

function setCurrentYear() {
  const el = document.querySelector("#year");
  if (el) el.textContent = String(new Date().getFullYear());
}

function initPage() {
  initProjectVideos();
  initRevealAnimations();
  setCurrentYear();
}

document.addEventListener("DOMContentLoaded", () => {
  initPage();
});
