// Run before the body is parsed so the root page can select a language before paint.
(() => {
  const key = "aiwisdom.language";
  const current = document.documentElement.lang === "en" ? "en" : "zh";
  const url = new URL(location.href);
  const choice = url.searchParams.get("lang");
  const local = url.protocol === "file:";

  function remember(language) {
    try {
      localStorage.setItem(key, language);
      return true;
    } catch {
      return false;
    }
  }

  if (choice === current) {
    if (remember(current) && !local) {
      url.searchParams.delete("lang");
      history.replaceState(null, "", url);
    }
  } else if (current === "zh") {
    // A direct /en/ link always opens in English, even for a Chinese browser.
    let preferred;
    try {
      preferred = localStorage.getItem(key);
    } catch {
      // Storage may be disabled. Explicit links still work using ?lang=.
    }
    const browser = navigator.languages?.[0] || navigator.language || "zh";
    if (preferred === "en" || (!preferred && !/^zh(-|$)/i.test(browser))) {
      const target = new URL(local ? "en/index.html" : "en/", url);
      target.search = url.search;
      target.hash = url.hash;
      location.replace(target);
      return;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const anchors = [...document.querySelectorAll("main section, main article, footer")];
    const positionKey = key + ".position";
    // Restore the same card, accounting for different line wrapping in each language.
    if (choice === current) {
      try {
        const saved = JSON.parse(sessionStorage.getItem(positionKey));
        sessionStorage.removeItem(positionKey);
        if (saved?.lang === current && anchors[saved.index]) {
          const restore = () => {
            const item = anchors[saved.index];
            window.scrollBy({ top: item.getBoundingClientRect().top - saved.top, behavior: "instant" });
          };
          restore();
          document.fonts.ready.then(restore);
        }
      } catch {
        // Without session storage the section hash serves as a fallback.
      }
    }

    for (const link of document.querySelectorAll(".language-switch a")) {
      const lang = link.lang === "en" ? "en" : "zh";
      const target = new URL(link.href);
      if (!local) target.pathname = target.pathname.replace(/index\.html$/, "");
      target.search = url.search;
      target.searchParams.set("lang", lang);
      link.href = target;
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        remember(lang);
        if (lang === current) {
          event.preventDefault();
          return;
        }
        const index = anchors.findLastIndex(item => item.getBoundingClientRect().top <= innerHeight * 0.35);
        const item = anchors[index] || anchors[0];
        const section = item.closest("section");
        target.hash = section && section.id !== "hero" ? section.id : "";
        try {
          sessionStorage.setItem(positionKey, JSON.stringify({ lang, index, top: item.getBoundingClientRect().top }));
          target.hash = "";
        } catch {
          // Keep the section hash for storage-restricted browsers.
        }
        link.href = target;
      });
    }
  });
})();
