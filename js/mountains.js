/* Interaksi gunung: beranda, katalog + area guide, dan detail gunung. */
(function (OT) {
  var LV = { Mudah: "rapli_lv-easy", Menengah: "rapli_lv-mid", Sulit: "rapli_lv-hard" };
  OT.lightbox = function (src, cap) {
    OT.modal('<figure class="rapli_lightbox"><img src="' + src + '" alt="' + OT.esc(cap) + '"><figcaption>' + OT.esc(cap) + "</figcaption></figure>", { wide: true });
  };
  OT.mountainCard = function (m, extra) {
    return '<article class="rapli_m-card" data-id="' + m.id + '"><div class="rapli_mc-img">' + OT.img("mountains/" + m.id + "-cover.jpg", m.name) + '<span class="rapli_lv ' + LV[m.level] + '">' + m.level + '</span></div><div class="rapli_mc-body"><p class="rapli_tc-meta">' + OT.esc(m.province) + " · " + m.altitude.toLocaleString("id-ID") + ' mdpl</p><h3>' + OT.esc(m.name) + '</h3><p class="rapli_muted">' + OT.esc(m.summary) + '</p><div class="rapli_tc-foot"><span class="rapli_small">± ' + OT.esc(m.duration) + "</span>" + (extra || '<a class="rapli_btn rapli_sm" href="' + OT.url("detail-gunung") + "?m=" + m.id + '">Detail</a>') + "</div></div></article>";
  };
  function recGuide(m) { return OT.byId(OT_GUIDES, m.guides[0]); }

  /* ---- Beranda ---- */
  OT.modules.home = { pages: ["index"], init: function () {
    OT.Char.mount(OT.$("#rapli_hero-char"), "raka", { pose: "wave", scale: 0.95, delay: 1200 });
    var cir = OT.byId(OT_MOUNTAINS, "ciremai"); OT.Viewer.mount(OT.$("#rapli_hero-viewer"), cir);
    OT.$("#rapli_hero-chips").innerHTML = OT_MOUNTAINS.map(function (m) { return '<a class="rapli_chip" href="' + OT.url("gunung") + "?m=" + m.id + '">' + OT.esc(m.name.replace("Gunung ", "")) + "</a>"; }).join("");
    OT.$("#rapli_home-mountains").innerHTML = OT_MOUNTAINS.slice(0, 3).map(function (m) { return OT.mountainCard(m); }).join("");
    var form = OT.$("#rapli_home-search"), sel = OT.$("#rapli_home-search-m");
    sel.innerHTML = '<option value="">Semua gunung</option>' + OT_MOUNTAINS.map(function (m) { return '<option value="' + m.id + '">' + OT.esc(m.name) + "</option>"; }).join("");
    form.addEventListener("submit", function (e) { e.preventDefault(); var type = OT.$("#rapli_home-search-t").value; var m = sel.value; location.href = OT.url(type === "private" ? "private-trip" : "open-trip") + (m ? "?m=" + m : ""); });
    /* Guide berjalan mengikuti scroll */
    var track = OT.$("#rapli_walk-track"), holder = OT.$("#rapli_walk-char"); if (!track || !holder) return;
    var w = OT.Char.mount(holder, "bima", { pose: "walk", scale: 0.62, autoSay: false, tilt: false });
    var raf = 0;
    function place() { raf = 0; var r = track.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height))); var maxX = Math.max(0, r.width - holder.offsetWidth); holder.style.transform = "translateX(" + (OT.reduced ? maxX * 0.4 : p * maxX).toFixed(0) + "px)"; if (w) w.el.classList.toggle("rapli_moving", p > 0.02 && p < 0.98); }
    window.addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(place); }, { passive: true }); window.addEventListener("resize", place); place();
  } };

  /* ---- Katalog gunung + area guide ---- */
  OT.modules.mountains = { pages: ["gunung"], init: function () {
    var $ = OT.$, list = $("#rapli_m-list"), q = $("#rapli_m-search"), prov = $("#rapli_m-prov"), lvl = $("#rapli_m-level"), sel = null, stageChar = null, curGuide = null;
    var provs = []; OT_MOUNTAINS.forEach(function (m) { if (provs.indexOf(m.province) < 0) provs.push(m.province); });
    prov.innerHTML = '<option value="">Semua provinsi</option>' + provs.map(function (p) { return "<option>" + p + "</option>"; }).join("");
    function stage(id, guideId) {
      var m = OT.byId(OT_MOUNTAINS, id); if (!m) return; sel = m; var g = OT.byId(OT_GUIDES, guideId || recGuide(m).id); curGuide = g;
      OT.$$(".rapli_m-card").forEach(function (c) { c.classList.toggle("rapli_selected", c.getAttribute("data-id") === id); });
      $("#rapli_stage-info").innerHTML = '<h3>' + OT.esc(m.name) + '</h3><p>' + OT.esc(m.summary) + '</p><p class="rapli_small">Jalur: ' + m.routes.map(function (r) { return OT.esc(r.name); }).join(", ") + ' · ' + m.altitude.toLocaleString("id-ID") + ' mdpl</p>' +
        '<p class="rapli_small">Guide rekomendasi — klik karakter untuk melihat profil:</p><div class="rapli_chips">' + m.guides.map(function (gid) { var gg = OT.byId(OT_GUIDES, gid); return '<button type="button" class="rapli_chip' + (gid === g.id ? " rapli_on" : "") + '" data-g="' + gid + '">' + OT.esc(gg.name) + "</button>"; }).join("") + '</div><div class="rapli_row"><a class="rapli_btn" href="' + OT.url("detail-gunung") + "?m=" + m.id + '">Detail gunung</a><a class="rapli_btn-ghost" href="' + OT.url("open-trip") + "?m=" + m.id + '">Open Trip</a><a class="rapli_btn-ghost" href="' + OT.url("private-trip") + "?m=" + m.id + "&g=" + g.id + '">Private Trip</a></div>';
      OT.$$("[data-g]", $("#rapli_stage-info")).forEach(function (b) { b.addEventListener("click", function () { stage(m.id, b.getAttribute("data-g")); }); });
      stageChar = OT.Char.mount($("#rapli_stage-char"), g.id, { pose: "point", scale: 0.8, lines: ["Aku " + g.name.split(" ")[0] + ". Jalur " + m.routes[0].name + " lewat sini.", "Klik aku untuk lihat profil lengkap."], onClick: function (gg) { OT.guideModal(gg); } });
      $("#rapli_stage").classList.add("rapli_active");
    }
    function render() {
      var k = q.value.trim().toLowerCase();
      var arr = OT_MOUNTAINS.filter(function (m) { return (!k || (m.name + " " + m.area + " " + m.province).toLowerCase().indexOf(k) > -1) && (!prov.value || m.province === prov.value) && (!lvl.value || m.level === lvl.value); });
      list.innerHTML = arr.map(function (m) { return OT.mountainCard(m, '<button class="rapli_btn rapli_sm" type="button" data-pick="' + m.id + '">Tanya guide</button>'); }).join("");
      $("#rapli_m-empty").hidden = arr.length > 0; $("#rapli_m-count").textContent = arr.length + " gunung";
      OT.$$("[data-pick]", list).forEach(function (b) { b.addEventListener("click", function () { stage(b.getAttribute("data-pick")); $("#rapli_stage").scrollIntoView({ behavior: OT.reduced ? "auto" : "smooth", block: "center" }); }); });
      if (sel) OT.$$(".rapli_m-card").forEach(function (c) { c.classList.toggle("rapli_selected", c.getAttribute("data-id") === sel.id); });
      OT.reveal();
    }
    [q, prov, lvl].forEach(function (e) { e.addEventListener(e === q ? "input" : "change", render); });
    $("#rapli_m-reset").addEventListener("click", function () { q.value = ""; prov.value = ""; lvl.value = ""; render(); });
    render();
    var first = OT.qs("m"); first = OT.byId(OT_MOUNTAINS, first) ? first : null;
    if (first) stage(first);
    else { stageChar = OT.Char.mount($("#rapli_stage-char"), "nadia", { pose: "point", scale: 0.8, lines: ["Pilih gunung dulu, nanti aku tunjukkan jalurnya."] }); $("#rapli_stage-info").innerHTML = "<h3>Pilih gunung</h3><p>Tekan “Tanya guide” pada salah satu gunung. Guide rekomendasi akan muncul di sini.</p>"; }
  } };

  /* ---- Detail gunung ---- */
  OT.modules.mountainDetail = { pages: ["detail-gunung"], init: function () {
    var $ = OT.$, id = OT.qs("m"), m = OT.byId(OT_MOUNTAINS, id), bad = !m; m = m || OT_MOUNTAINS[0];
    document.title = m.name + " | " + OT_CONFIG.brand;
    $("#rapli_dm-notfound").hidden = !bad;
    $("#rapli_dm-title").textContent = m.name; $("#rapli_dm-sub").textContent = m.summary;
    $("#rapli_dm-meta").innerHTML = "<span>" + OT.esc(m.province) + " · " + OT.esc(m.area) + "</span><span>" + m.altitude.toLocaleString("id-ID") + " mdpl</span><span>Level " + OT.esc(m.level) + "</span><span>± " + OT.esc(m.duration) + "</span>";
    $("#rapli_dm-about").textContent = m.about;
    $("#rapli_dm-routes").innerHTML = m.routes.map(function (r) { return "<tr><th scope=\"row\">" + OT.esc(r.name) + "</th><td>" + OT.esc(r.base) + "</td><td>" + OT.esc(r.note) + "</td></tr>"; }).join("");
    $("#rapli_dm-tips").innerHTML = m.tips.map(function (t) { return "<li>" + OT.esc(t) + "</li>"; }).join("");
    $("#rapli_dm-gallery").innerHTML = [1, 2, 3].map(function (i) { var p = "mountains/" + m.id + "-gallery-0" + i + ".jpg"; return '<button type="button" class="rapli_g-item" data-src="' + OT.asset("images/" + p) + '" data-cap="' + OT.esc(m.name) + " — foto " + i + ' (placeholder)">' + OT.img(p, m.name + " foto " + i) + "</button>"; }).join("");
    OT.$$(".rapli_g-item", $("#rapli_dm-gallery")).forEach(function (b) { b.addEventListener("click", function () { OT.lightbox(b.getAttribute("data-src"), b.getAttribute("data-cap")); }); });
    OT.Viewer.mount($("#rapli_dm-viewer"), m);
    var g0 = recGuide(m);
    OT.Char.mount($("#rapli_dm-char"), g0.id, { pose: "point", scale: 0.78, lines: ["Rutenya mulai dari " + m.routes[0].base + ".", "Klik aku untuk profil guide."], onClick: function (g) { OT.guideModal(g); } });
    $("#rapli_dm-guides").innerHTML = m.guides.map(function (gid) { var g = OT.byId(OT_GUIDES, gid); return '<button type="button" class="rapli_guide-mini" data-g="' + gid + '"><span class="rapli_gm-thumb">' + OT.img(g.photo, g.name) + "</span><span><strong>" + OT.esc(g.name) + "</strong><small>" + OT.esc(g.role) + "</small></span></button>"; }).join("");
    OT.$$("[data-g]", $("#rapli_dm-guides")).forEach(function (b) { b.addEventListener("click", function () { OT.guideModal(OT.byId(OT_GUIDES, b.getAttribute("data-g"))); }); });
    var tr = OT_TRIPS.filter(function (t) { return t.mountain === m.id; });
    $("#rapli_dm-trips").innerHTML = tr.length ? tr.map(OT.tripCard).join("") : '<p class="rapli_empty-msg">Belum ada Open Trip contoh untuk gunung ini. Kamu bisa <a href="' + OT.url("private-trip") + "?m=" + m.id + '">membuat permintaan Private Trip</a>.</p>';
    OT.bindSave($("#rapli_dm-trips"));
    $("#rapli_dm-private").href = OT.url("private-trip") + "?m=" + m.id + "&g=" + g0.id;
    var i = OT_MOUNTAINS.indexOf(m), pv = OT_MOUNTAINS[(i + OT_MOUNTAINS.length - 1) % OT_MOUNTAINS.length], nx = OT_MOUNTAINS[(i + 1) % OT_MOUNTAINS.length];
    $("#rapli_dm-prev").href = "?m=" + pv.id; $("#rapli_dm-prev").textContent = "← " + pv.name; $("#rapli_dm-next").href = "?m=" + nx.id; $("#rapli_dm-next").textContent = nx.name + " →";
  } };
})(window.OT);
