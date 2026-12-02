// Theme: the system's scheme, or its opposite pinned by the header button
// (Modern Web Guidance, dark-mode-toggle). Choosing the system's own scheme
// unpins. Loaded in <head> so a pinned scheme applies before the first paint;
// every page that links site.css loads it, so the choice holds site-wide.
(function () {
  var KEY = "color-scheme";
  var meta = document.querySelector('meta[name="color-scheme"]');
  var dark = matchMedia("(prefers-color-scheme: dark)");
  var themeColors = document.querySelectorAll('meta[name="theme-color"]');
  themeColors.forEach(function (m) { m.dataset.media = m.media; });
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function system() { return dark.matches ? "dark" : "light"; }
  function shown() { return meta.content === "light" || meta.content === "dark" ? meta.content : system(); }
  function apply(pinned) {
    meta.content = pinned || "light dark";
    themeColors.forEach(function (m) {
      m.media = pinned ? (m.dataset.media.indexOf(pinned) !== -1 ? "all" : "not all") : m.dataset.media;
    });
  }
  apply(read());
  addEventListener("storage", function (e) { if (e.key === KEY) apply(e.newValue); });
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.hidden = false;
      button.addEventListener("click", function () {
        var target = shown() === "dark" ? "light" : "dark";
        var pinned = target === system() ? null : target;
        try { pinned ? localStorage.setItem(KEY, pinned) : localStorage.removeItem(KEY); } catch (e) {}
        apply(pinned);
      });
    });
  });
})();
