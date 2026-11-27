/* Fungsi bantu umum (tanpa ES Modules). Semua fungsi ada di window.OT */
window.OT = window.OT || { modules: {} };
(function (OT) {
  var body = document.body;
  OT.root = (body && body.getAttribute("data-root")) || "";
  OT.page = (body && body.getAttribute("data-page")) || "";
  OT.url = function (page) { return OT.root + (page === "index" ? "index.html" : "pages/" + page + ".html"); };
  OT.asset = function (p) { return OT.root + "assets/" + p; };
  OT.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); };
  OT.rp = function (n) { return "Rp" + Number(n).toLocaleString("id-ID"); };
  OT.qs = function (k) { try { return new URLSearchParams(location.search).get(k); } catch (e) { return null; } };
  OT.$ = function (s, r) { return (r || document).querySelector(s); };
  OT.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  OT.byId = function (list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; };
  OT.fmtDate = function (iso) {
    var p = iso.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
  };
  OT.store = {
    get: function (k, def) { try { var v = localStorage.getItem("ot_" + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } },
    set: function (k, v) { try { localStorage.setItem("ot_" + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  OT.img = function (path, alt, cls) {
    return '<img class="' + (cls || "") + '" src="' + OT.asset("images/" + path) + '" alt="' + OT.esc(alt || "") + '" loading="lazy" onerror="this.onerror=null;this.classList.add(\'rapli_img-missing\');this.removeAttribute(\'src\')">';
  };
  OT.toast = function (msg) {
    var t = OT.$("#rapli_ot-toast");
    if (!t) { t = document.createElement("div"); t.id = "rapli_ot-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("rapli_show"); clearTimeout(OT._tt);
    OT._tt = setTimeout(function () { t.classList.remove("rapli_show"); }, 3200);
  };
  OT.activity = function (text) {
    var a = OT.store.get("activity", []); a.unshift({ t: Date.now(), text: text });
    OT.store.set("activity", a.slice(0, 30));
  };
  /* Modal generik: OT.modal(html, {onClose}) -> { el, close } */
  OT.modal = function (html, opts) {
    opts = opts || {};
    var prev = document.activeElement;
    var wrap = document.createElement("div");
    wrap.className = "rapli_ot-modal"; wrap.setAttribute("role", "dialog"); wrap.setAttribute("aria-modal", "true");
    wrap.innerHTML = '<div class="rapli_ot-modal-card' + (opts.wide ? " rapli_wide" : "") + '"><button class="rapli_ot-modal-x" aria-label="Tutup">&times;</button>' + html + "</div>";
    document.body.appendChild(wrap); document.body.classList.add("rapli_no-scroll");
    function close() {
      document.removeEventListener("keydown", key); wrap.remove();
      if (!OT.$(".rapli_ot-modal")) document.body.classList.remove("rapli_no-scroll");
      if (prev && prev.focus) prev.focus(); if (opts.onClose) opts.onClose();
    }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
    OT.$(".rapli_ot-modal-x", wrap).addEventListener("click", close);
    var f = OT.$("button, a, input", wrap); if (f) f.focus();
    requestAnimationFrame(function () { wrap.classList.add("rapli_open"); });
    return { el: wrap, close: close };
  };
})(window.OT = window.OT || { modules: {} });
