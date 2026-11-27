/* Pengalaman pendaki: teaser di beranda, daftar + modal + galeri di halaman Pengalaman. */
(function (OT) {
  function card(e) {
    var m = OT.byId(OT_MOUNTAINS, e.mountain);
    return '<article class="rapli_exp-card"><button type="button" class="rapli_ec-btn" data-exp="' + e.id + '"><div class="rapli_ec-img">' + OT.img(e.photo, e.title) + '</div><div class="rapli_ec-body"><p class="rapli_tc-meta">' + OT.esc(m.name) + " · " + e.read + ' menit baca</p><h3>' + OT.esc(e.title) + '</h3><p class="rapli_muted">' + OT.esc(e.excerpt) + '</p><p class="rapli_small">Contoh cerita · ' + OT.esc(e.author) + "</p></div></button></article>";
  }
  function open(id) {
    var e = OT.byId(OT_EXPERIENCES, id); if (!e) return; var m = OT.byId(OT_MOUNTAINS, e.mountain);
    OT.modal('<article class="rapli_story"><div class="rapli_story-img">' + OT.img(e.photo, e.title) + '</div><p class="rapli_tc-meta">' + OT.esc(m.name) + " · " + e.read + ' menit baca</p><h2>' + OT.esc(e.title) + "</h2><p>" + OT.esc(e.body) + '</p><p class="rapli_small">Ini contoh tulisan, bukan testimoni nyata. Oleh ' + OT.esc(e.author) + '.</p><div class="rapli_row"><a class="rapli_btn" href="' + OT.url("detail-gunung") + "?m=" + m.id + '">Lihat ' + OT.esc(m.name) + '</a><a class="rapli_btn-ghost" href="' + OT.url("open-trip") + "?m=" + m.id + '">Open Trip</a></div></article>', { wide: true });
  }
  function bind(root) { OT.$$("[data-exp]", root).forEach(function (b) { b.addEventListener("click", function () { open(b.getAttribute("data-exp")); }); }); }

  OT.modules.expHome = { pages: ["index"], init: function () {
    var el = OT.$("#rapli_home-exp"); if (!el) return; el.innerHTML = OT_EXPERIENCES.slice(0, 3).map(card).join(""); bind(el);
  } };
  OT.modules.exp = { pages: ["pengalaman"], init: function () {
    var $ = OT.$, list = $("#rapli_exp-list"), q = $("#rapli_exp-search"), ms = $("#rapli_exp-mountain");
    ms.innerHTML = '<option value="">Semua gunung</option>' + OT_MOUNTAINS.filter(function (m) { return OT_EXPERIENCES.some(function (e) { return e.mountain === m.id; }); }).map(function (m) { return '<option value="' + m.id + '">' + OT.esc(m.name) + "</option>"; }).join("");
    function render() {
      var k = q.value.trim().toLowerCase();
      var arr = OT_EXPERIENCES.filter(function (e) { return (!ms.value || e.mountain === ms.value) && (!k || (e.title + " " + e.excerpt + " " + e.body).toLowerCase().indexOf(k) > -1); });
      list.innerHTML = arr.map(card).join(""); bind(list); $("#rapli_exp-empty").hidden = arr.length > 0;
    }
    q.addEventListener("input", render); ms.addEventListener("change", render); render();
    var items = []; for (var i = 1; i <= 6; i++) items.push("gallery/trip-documentation-0" + i + ".jpg");
    $("#rapli_exp-gallery").innerHTML = items.map(function (p, i) { return '<button type="button" class="rapli_g-item" data-src="' + OT.asset("images/" + p) + '" data-cap="Placeholder dokumentasi ' + (i + 1) + ' — ganti dengan foto asli">' + OT.img(p, "Placeholder dokumentasi " + (i + 1)) + "</button>"; }).join("");
    OT.$$(".rapli_g-item", $("#rapli_exp-gallery")).forEach(function (b) { b.addEventListener("click", function () { OT.lightbox(b.getAttribute("data-src"), b.getAttribute("data-cap")); }); });
    $("#rapli_exp-share").addEventListener("click", function () { OT.wa.send({ kind: "Kirim cerita pengalaman", closing: "Saya ingin membagikan cerita pendakian saya untuk ditampilkan di website." }, "Mengirim ajakan berbagi cerita"); });
    OT.Char.mount($("#rapli_exp-char"), "bima", { pose: "rest", scale: 0.78 });
    if (OT.qs("e")) open(OT.qs("e"));
  } };
})(window.OT);
