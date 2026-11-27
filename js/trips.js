/* Open Trip: kartu, daftar + filter, detail, dan favorit. */
(function (OT) {
  OT.saved = {
    all: function () { return OT.store.get("saved", []); },
    has: function (id) { return OT.saved.all().indexOf(id) > -1; },
    toggle: function (id) { var a = OT.saved.all(), i = a.indexOf(id); if (i > -1) a.splice(i, 1); else a.unshift(id); OT.store.set("saved", a); var t = OT.byId(OT_TRIPS, id); OT.activity((i > -1 ? "Menghapus favorit: " : "Menyimpan favorit: ") + t.title); return i < 0; }
  };
  OT.tripCard = function (t) {
    var m = OT.byId(OT_MOUNTAINS, t.mountain), o = OT.byId(OT_ORGANIZERS, t.organizer), left = t.quota - t.booked, pct = Math.round(t.booked / t.quota * 100), s = OT.saved.has(t.id);
    return '<article class="rapli_trip-card"><div class="rapli_tc-img">' + OT.img(t.cover, t.title) + '<span class="rapli_tc-label">' + OT.esc(t.label) + '</span><button class="rapli_save" type="button" data-save="' + t.id + '" aria-pressed="' + s + '" aria-label="Simpan ' + OT.esc(t.title) + '">' + (s ? "♥" : "♡") + '</button></div><div class="rapli_tc-body"><p class="rapli_tc-meta">' + OT.esc(m.province) + " · " + t.days + "H" + t.nights + "M · " + OT.esc(m.name.replace("Gunung ", "G. ")) + "</p><h3>" + OT.esc(t.title) + '</h3><p class="rapli_muted">' + OT.esc(t.summary) + "</p>" +
      '<div class="rapli_quota" title="Kuota contoh"><i style="width:' + pct + '%"></i></div><p class="rapli_small">Sisa ' + left + " dari " + t.quota + " kursi · " + OT.esc(o.name) + '</p><div class="rapli_tc-foot"><div><small>Mulai dari</small><strong>' + OT.rp(t.price) + '</strong> <small>/orang</small></div><a class="rapli_btn rapli_sm" href="' + OT.url("detail-open-trip") + "?id=" + t.id + '">Detail</a></div></div></article>';
  };
  OT.bindSave = function (root) {
    OT.$$("[data-save]", root).forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); var on = OT.saved.toggle(b.getAttribute("data-save")); b.textContent = on ? "♥" : "♡"; b.setAttribute("aria-pressed", on); OT.toast(on ? "Disimpan ke Dashboard." : "Dihapus dari favorit."); });
    });
  };

  OT.modules.tripsIndex = { pages: ["index"], init: function () {
    var el = OT.$("#rapli_home-trips"); if (!el) return;
    el.innerHTML = OT_TRIPS.slice(0, 3).map(OT.tripCard).join(""); OT.bindSave(el);
  } };

  OT.modules.tripsList = { pages: ["open-trip"], init: function () {
    var $ = OT.$, list = $("#rapli_trip-list"), q = $("#rapli_trip-search"), mt = $("#rapli_trip-mountain"), org = $("#rapli_trip-org"), pr = $("#rapli_trip-price"), so = $("#rapli_trip-sort");
    mt.innerHTML = '<option value="">Semua gunung</option>' + OT_MOUNTAINS.filter(function (m) { return OT_TRIPS.some(function (t) { return t.mountain === m.id; }); }).map(function (m) { return '<option value="' + m.id + '">' + OT.esc(m.name) + "</option>"; }).join("");
    org.innerHTML = '<option value="">Semua penyelenggara</option>' + OT_ORGANIZERS.map(function (o) { return '<option value="' + o.id + '">' + OT.esc(o.name) + "</option>"; }).join("");
    if (OT.qs("m")) mt.value = OT.qs("m"); if (OT.qs("org")) org.value = OT.qs("org"); if (OT.qs("q")) q.value = OT.qs("q");
    if (!mt.value && OT.qs("gunung")) { var gq = OT.qs("gunung").toLowerCase(); OT_MOUNTAINS.forEach(function (m) { if (m.name.toLowerCase() === gq) mt.value = m.id; }); }
    function render() {
      var k = q.value.trim().toLowerCase(), p = pr.value;
      var arr = OT_TRIPS.filter(function (t) {
        var m = OT.byId(OT_MOUNTAINS, t.mountain), o = OT.byId(OT_ORGANIZERS, t.organizer);
        if (k && (t.title + " " + m.name + " " + o.name + " " + m.province).toLowerCase().indexOf(k) < 0) return false;
        if (mt.value && t.mountain !== mt.value) return false; if (org.value && t.organizer !== org.value) return false;
        if (p === "low" && t.price >= 450000) return false; if (p === "mid" && (t.price < 450000 || t.price > 700000)) return false; if (p === "high" && t.price <= 700000) return false;
        return true;
      });
      arr.sort(function (a, b) { return so.value === "price-asc" ? a.price - b.price : so.value === "price-desc" ? b.price - a.price : so.value === "date" ? a.dates[0].localeCompare(b.dates[0]) : 0; });
      list.innerHTML = arr.map(OT.tripCard).join(""); OT.bindSave(list);
      $("#rapli_trip-empty").hidden = arr.length > 0; $("#rapli_trip-count").textContent = arr.length + " trip ditemukan";
    }
    [q, mt, org, pr, so].forEach(function (e) { e.addEventListener(e === q ? "input" : "change", render); });
    $("#rapli_trip-reset").addEventListener("click", function () { q.value = ""; mt.value = ""; org.value = ""; pr.value = ""; so.value = ""; render(); });
    render();
    OT.Char.mount($("#rapli_ot-char"), "raka", { pose: "openTrip", scale: 0.8 });
  } };

  OT.modules.tripDetail = { pages: ["detail-open-trip"], init: function () {
    var $ = OT.$, t = OT.byId(OT_TRIPS, OT.qs("id")) || OT_TRIPS[0];
    var m = OT.byId(OT_MOUNTAINS, t.mountain), o = OT.byId(OT_ORGANIZERS, t.organizer), g = OT.byId(OT_GUIDES, t.guide);
    document.title = t.title + " | " + OT_CONFIG.brand;
    $("#rapli_td-title").textContent = t.title; $("#rapli_td-summary").textContent = t.summary;
    $("#rapli_td-meta").innerHTML = "<span>" + OT.esc(m.name) + " · " + OT.esc(m.province) + "</span><span>" + t.days + " hari " + t.nights + " malam</span><span>Level " + OT.esc(m.level) + "</span><span>Kumpul: " + OT.esc(t.meeting) + "</span>";
    $("#rapli_td-cover").innerHTML = OT.img(t.cover, t.title);
    $("#rapli_td-itin").innerHTML = t.itinerary.map(function (d, i) { return '<details' + (i === 0 ? " open" : "") + '><summary><strong>' + OT.esc(d.day) + "</strong> " + OT.esc(d.title) + "</summary><ul>" + d.items.map(function (x) { return "<li>" + OT.esc(x) + "</li>"; }).join("") + "</ul></details>"; }).join("");
    $("#rapli_td-fac").innerHTML = t.facilities.map(function (x) { return "<li>" + OT.esc(x) + "</li>"; }).join("");
    $("#rapli_td-exc").innerHTML = t.excluded.map(function (x) { return "<li>" + OT.esc(x) + "</li>"; }).join("");
    $("#rapli_td-req").innerHTML = t.requirements.map(function (x) { return "<li>" + OT.esc(x) + "</li>"; }).join("");
    $("#rapli_td-org").innerHTML = '<h3>' + OT.esc(o.name) + '</h3><p class="rapli_muted">' + OT.esc(o.base) + " · " + OT.esc(o.focus) + "</p><p>" + OT.esc(o.desc) + '</p><div class="rapli_row"><a class="rapli_btn-ghost" href="' + OT.url("tour-guide") + '#rapli_penyelenggara">Profil penyelenggara</a><button type="button" class="rapli_btn-ghost" id="rapli_td-guide-btn">Guide: ' + OT.esc(g.name) + "</button></div>";
    $("#rapli_td-guide-btn").addEventListener("click", function () { OT.guideModal(g); });
    var left = t.quota - t.booked, dsel = $("#rapli_td-date"), ppl = $("#rapli_td-people"), tot = $("#rapli_td-total");
    dsel.innerHTML = t.dates.map(function (d) { return '<option value="' + d + '">' + OT.fmtDate(d) + "</option>"; }).join("");
    $("#rapli_td-quota").textContent = left > 0 ? "Sisa " + left + " dari " + t.quota + " kursi (contoh)" : "Kuota penuh (contoh)";
    $("#rapli_td-price").textContent = OT.rp(t.price);
    function upd() { tot.textContent = OT.rp(t.price * (+ppl.value || 1)); }
    OT.stepper($("#rapli_td-stepper"), ppl, 1, Math.max(1, left), upd); ppl.max = Math.max(1, left); upd();
    var save = $("#rapli_td-save"), s = OT.saved.has(t.id); save.setAttribute("data-save", t.id); save.textContent = s ? "♥ Tersimpan" : "♡ Simpan trip";
    save.addEventListener("click", function () { var on = OT.saved.toggle(t.id); save.textContent = on ? "♥ Tersimpan" : "♡ Simpan trip"; OT.toast(on ? "Disimpan ke Dashboard." : "Dihapus dari favorit."); });
    var send = $("#rapli_td-send"); if (left < 1) { send.disabled = true; send.textContent = "Kuota penuh"; }
    $("#rapli_td-form").addEventListener("submit", function (e) {
      e.preventDefault(); var n = $("#rapli_td-name").value.trim(), err = $("#rapli_td-err");
      err.hidden = !!n; err.textContent = n ? "" : "Isi nama pemesan."; if (!n) { $("#rapli_td-name").focus(); return; }
      OT.wa.send({ kind: "Open Trip", name: n, mountain: m.name, trip: t.title, date: OT.fmtDate(dsel.value), people: ppl.value + " orang (estimasi " + OT.rp(t.price * (+ppl.value)) + ")", guide: g.name + " — " + o.name, to: o.name, orgId: o.id, notes: $("#rapli_td-notes").value.trim() }, "Menyiapkan pesan Open Trip — " + t.title);
    });
    $("#rapli_td-notice").textContent = OT_CONFIG.demoNotice;
    var rel = OT_TRIPS.filter(function (x) { return x.id !== t.id && (x.mountain === t.mountain || x.organizer === t.organizer); }).slice(0, 3);
    if (!rel.length) rel = OT_TRIPS.filter(function (x) { return x.id !== t.id; }).slice(0, 3);
    $("#rapli_td-related").innerHTML = rel.map(OT.tripCard).join(""); OT.bindSave($("#rapli_td-related"));
    OT.Char.mount($("#rapli_td-char"), t.guide, { pose: "openTrip", scale: 0.75, lines: ["Halo, aku " + g.name.split(" ")[0] + ". Aku yang memandu trip ini.", "Cek itinerary dan fasilitasnya di bawah."] });
  } };
})(window.OT);
