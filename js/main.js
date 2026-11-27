/* Entry point: loader, scroll reveal, tab, smooth scroll, lalu menjalankan modul sesuai halaman. */
(function (OT) {
  var supports3d = false;
  try { supports3d = !!(window.CSS && CSS.supports && CSS.supports("transform-style", "preserve-3d") && CSS.supports("perspective", "800px")); } catch (e) {}
  document.documentElement.classList.add(supports3d ? "rapli_has-3d" : "rapli_no-3d");
  OT.supports3d = supports3d;
  OT.reduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Loader (dibuat via JS; tidak akan menutupi halaman jika JS gagal) */
  var loader = document.createElement("div");
  loader.className = "rapli_page-loader"; loader.setAttribute("aria-hidden", "true");
  loader.innerHTML = '<svg viewBox="0 0 120 60" width="96" height="48"><path d="M4 56 38 12l20 26 12-14 46 32z"/></svg><span>' + OT.esc(OT_CONFIG.brand) + "</span>";
  document.body.appendChild(loader);
  function hideLoader() { loader.classList.add("rapli_done"); setTimeout(function () { loader.remove(); }, 500); }
  window.addEventListener("load", function () { setTimeout(hideLoader, 250); });
  setTimeout(hideLoader, 2500);

  /* Tab generik: <div data-tabs><button data-tab="a">..</button> ... <section data-panel="a"> */
  OT.tabs = function (root, onChange) {
    var btns = OT.$$("[data-tab]", root), panels = OT.$$("[data-panel]", root);
    function show(id, focus) {
      btns.forEach(function (b) { var on = b.getAttribute("data-tab") === id; b.classList.toggle("rapli_active", on); b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
      panels.forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== id; });
      if (onChange) onChange(id);
    }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { show(b.getAttribute("data-tab")); });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
        var n = btns[(i + d + btns.length) % btns.length]; show(n.getAttribute("data-tab"), true);
      });
    });
    return { show: show };
  };

  function reveal() {
    var items = OT.$$(".rapli_reveal");
    if (!("IntersectionObserver" in window) || OT.reduced) { items.forEach(function (i) { i.classList.add("rapli_in"); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("rapli_in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    items.forEach(function (i) { io.observe(i); });
  }
  OT.reveal = reveal;

  function smooth() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
      var id = a.getAttribute("href"); if (id.length < 2) return;
      var t = document.getElementById(id.slice(1)); if (!t) return;
      e.preventDefault(); t.scrollIntoView({ behavior: OT.reduced ? "auto" : "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", id);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    OT.header.render(); OT.footer.render(); smooth();
    var names = Object.keys(OT.modules);
    names.forEach(function (n) {
      var m = OT.modules[n];
      if (m && m.pages && m.pages.indexOf(OT.page) > -1) {
        try { m.init(); } catch (err) { if (window.console) console.error("[OpenTrip] modul gagal: " + n, err); }
      }
    });
    reveal();
  });
})(window.OT);
