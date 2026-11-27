/* Halaman Tour Guide: tab Guide + tab Penyelenggara, serta modal profil guide. */
(function (OT) {
  OT.guideModal = function (g) {
    var org = OT.byId(OT_ORGANIZERS, g.organizer), trips = OT_TRIPS.filter(function (t) { return t.guide === g.id; });
    var m = OT.modal('<div class="rapli_gm"><div class="rapli_gm-top"><div class="rapli_gm-photo">' + OT.img(g.photo, "Foto " + g.name) + '</div><div><h2>' + OT.esc(g.name) + "</h2><p class=\"rapli_muted\">" + OT.esc(g.role) + (org ? " · " + OT.esc(org.name) : "") + '</p><blockquote>“' + OT.esc(g.quote) + '”</blockquote>' +
      '<ul class="rapli_stats"><li><strong>' + g.stats.trips + "</strong><span>trip dipandu</span></li><li><strong>" + g.stats.years + "</strong><span>tahun</span></li><li><strong>" + g.stats.summits + "</strong><span>puncak</span></li></ul></div></div>" +
      "<p>" + OT.esc(g.bio) + "</p><h3>Gunung yang pernah didaki</h3><div class=\"rapli_chips\">" + g.mountains.map(function (id) { var mt = OT.byId(OT_MOUNTAINS, id); return mt ? '<a class="rapli_chip" href="' + OT.url("detail-gunung") + "?m=" + id + '">' + OT.esc(mt.name) + "</a>" : ""; }).join("") + "</div>" +
      "<h3>Keahlian</h3><div class=\"rapli_chips\">" + g.specialties.map(function (s) { return '<span class="rapli_chip rapli_plain">' + OT.esc(s) + "</span>"; }).join("") + "</div>" +
      "<h3>Portofolio</h3><ul class=\"rapli_plist\">" + g.portfolio.map(function (p) { return "<li>" + OT.esc(p) + "</li>"; }).join("") + "</ul>" +
      (trips.length ? "<h3>Open Trip bersama " + OT.esc(g.name.split(" ")[0]) + "</h3><ul class=\"rapli_plist\">" + trips.map(function (t) { return '<li><a href="' + OT.url("detail-open-trip") + "?id=" + t.id + '">' + OT.esc(t.title) + "</a> — " + OT.rp(t.price) + "</li>"; }).join("") + "</ul>" : "") +
      '<p class="rapli_small">Profil ini contoh; ganti dengan data guide asli.</p>' +
      '<div class="rapli_row"><a class="rapli_btn" href="' + OT.url("private-trip") + "?g=" + g.id + '">Pesan Private Trip</a><button class="rapli_btn-ghost" type="button" data-wa>Hubungi via WhatsApp</button></div></div>', { wide: true });
    OT.$("[data-wa]", m.el).addEventListener("click", function () { OT.wa.send({ kind: "Pertanyaan ke guide", to: org ? org.name : "", orgId: org ? org.id : "", guide: g.name, closing: "Saya ingin bertanya soal pendakian bersama guide ini." }, "Menghubungi " + g.name); });
    return m;
  };

  OT.modules.guides = { pages: ["tour-guide"], init: function () {
    var POSE = { raka: "wave", nadia: "point", bima: "rest" };
    var list = OT.$("#rapli_guide-list");
    list.innerHTML = OT_GUIDES.map(function (g) {
      var org = OT.byId(OT_ORGANIZERS, g.organizer);
      return '<article class="rapli_guide-card rapli_reveal"><div class="rapli_gc-char" id="rapli_gc-' + g.id + '"></div><div class="rapli_gc-body"><h3>' + OT.esc(g.name) + '</h3><p class="rapli_muted">' + OT.esc(g.role) + (org ? " · " + OT.esc(org.name) : "") + "</p><p>" + OT.esc(g.bio) + '</p><div class="rapli_chips">' + g.specialties.map(function (s) { return '<span class="rapli_chip rapli_plain">' + OT.esc(s) + "</span>"; }).join("") + '</div><div class="rapli_row"><button class="rapli_btn" type="button" data-guide="' + g.id + '">Lihat profil</button><a class="rapli_btn-ghost" href="' + OT.url("private-trip") + "?g=" + g.id + '">Private trip</a></div></div></article>';
    }).join("");
    OT_GUIDES.forEach(function (g) { OT.Char.mount(OT.$("#rapli_gc-" + g.id), g.id, { pose: POSE[g.id], scale: 0.78, greet: false, onClick: function (gg) { OT.guideModal(gg); } }); });
    OT.$$("[data-guide]", list).forEach(function (b) { b.addEventListener("click", function () { OT.guideModal(OT.byId(OT_GUIDES, b.getAttribute("data-guide"))); }); });

    var olist = OT.$("#rapli_org-list"), q = OT.$("#rapli_org-search"), empty = OT.$("#rapli_org-empty");
    function renderOrgs() {
      var k = q.value.trim().toLowerCase();
      var arr = OT_ORGANIZERS.filter(function (o) { return !k || (o.name + " " + o.base + " " + o.focus + " " + o.mountains.join(" ")).toLowerCase().indexOf(k) > -1; });
      olist.innerHTML = arr.map(function (o) {
        var tc = OT_TRIPS.filter(function (t) { return t.organizer === o.id; }).length;
        return '<article class="rapli_org-card"><div class="rapli_oc-head"><span class="rapli_oc-mark" aria-hidden="true">' + OT.esc(o.name.charAt(0)) + "</span><div><h3>" + OT.esc(o.name) + '</h3><p class="rapli_muted">' + OT.esc(o.base) + " · " + OT.esc(o.focus) + "</p></div></div><p>" + OT.esc(o.desc) + '</p><p class="rapli_small">' + OT.esc(o.experience) + '</p><div class="rapli_chips">' +
          o.mountains.map(function (id) { var m = OT.byId(OT_MOUNTAINS, id); return '<a class="rapli_chip" href="' + OT.url("detail-gunung") + "?m=" + id + '">' + OT.esc(m.name.replace("Gunung ", "")) + "</a>"; }).join("") + '</div><div class="rapli_chips">' +
          o.guides.map(function (id) { var g = OT.byId(OT_GUIDES, id); return '<button class="rapli_chip rapli_plain" type="button" data-guide="' + id + '">Guide: ' + OT.esc(g.name) + "</button>"; }).join("") + '</div><div class="rapli_row"><a class="rapli_btn" href="' + OT.url("open-trip") + "?org=" + o.id + '">' + tc + ' Open Trip</a><button class="rapli_btn-ghost" type="button" data-contact="' + o.id + '">Hubungi penyelenggara</button></div></article>';
      }).join("");
      empty.hidden = arr.length > 0;
      OT.$$("[data-guide]", olist).forEach(function (b) { b.addEventListener("click", function () { OT.guideModal(OT.byId(OT_GUIDES, b.getAttribute("data-guide"))); }); });
      OT.$$("[data-contact]", olist).forEach(function (b) { b.addEventListener("click", function () { var o = OT.byId(OT_ORGANIZERS, b.getAttribute("data-contact")); OT.wa.send({ kind: "Pertanyaan ke penyelenggara", to: o.name, orgId: o.id, closing: "Saya ingin bertanya soal trip yang tersedia." }, "Menghubungi " + o.name); }); });
    }
    q.addEventListener("input", renderOrgs); renderOrgs();
    var tabs = OT.tabs(OT.$("#rapli_tg-tabs"), function (id) { if (history.replaceState) history.replaceState(null, "", id === "penyelenggara" ? "#rapli_penyelenggara" : location.pathname + location.search); });
    if (location.hash === "#rapli_penyelenggara" || OT.qs("tab") === "penyelenggara") tabs.show("penyelenggara");
    window.addEventListener("hashchange", function () { if (location.hash === "#rapli_penyelenggara") tabs.show("penyelenggara"); });
  } };
})(window.OT);
