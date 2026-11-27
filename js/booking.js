/* Pemesanan berbasis frontend: menyiapkan pesan WhatsApp. Tidak ada pembayaran, tidak ada klaim reservasi. */
(function (OT) {
  var wa = {
    number: function (orgId) { var o = OT_CONFIG.organizerWhatsapp || {}; return (orgId && o[orgId]) || OT_CONFIG.whatsappNumber; },
    placeholder: function (orgId) { return /x/i.test(wa.number(orgId)) || !/^\d{8,15}$/.test(wa.number(orgId)); },
    message: function (d) {
      var L = ["Halo " + (d.to || "tim " + OT_CONFIG.brand) + ", saya ingin menanyakan " + (d.kind || "perjalanan") + " lewat " + OT_CONFIG.brand + ".", ""];
      function add(k, v) { if (v) L.push(k + ": " + v); }
      add("Nama", d.name); add("Gunung", d.mountain); add("Jenis perjalanan", d.kind); add("Trip", d.trip); add("Tanggal", d.date);
      add("Jumlah peserta", d.people); add("Guide / penyelenggara", d.guide); add("Kebutuhan", d.needs); add("Informasi tambahan", d.notes);
      L.push("", d.closing || "Mohon info ketersediaan dan langkah selanjutnya. Terima kasih.");
      return L.join("\n");
    },
    link: function (d) { return "https://wa.me/" + wa.number(d.orgId) + "?text=" + encodeURIComponent(wa.message(d)); },
    /* Kirim: buka WhatsApp bila nomor valid; jika masih placeholder tampilkan pratinjau pesan. */
    send: function (d, logText) {
      var msg = wa.message(d);
      OT.activity(logText || ("Menyiapkan pesan " + (d.kind || "WhatsApp") + (d.mountain ? " — " + d.mountain : "")));
      var reqs = OT.store.get("requests", []);
      reqs.unshift({ t: Date.now(), kind: d.kind || "Pesan", mountain: d.mountain || "", trip: d.trip || "", date: d.date || "", people: d.people || "", to: d.to || "" });
      OT.store.set("requests", reqs.slice(0, 20));
      if (!wa.placeholder(d.orgId)) { window.open(wa.link(d), "_blank", "noopener"); OT.toast("WhatsApp dibuka. Pemesanan baru sah setelah dikonfirmasi penyelenggara."); return; }
      var m = OT.modal('<div class="rapli_wa-modal"><div class="rapli_wa-char" id="rapli_wa-char"></div><h2>Pesan siap dikirim</h2>' +
        '<p class="rapli_warn">Nomor WhatsApp masih placeholder. Ganti <code>whatsappNumber</code> di <code>js/config.js</code> agar tombol langsung membuka WhatsApp.</p>' +
        '<textarea readonly rows="10" aria-label="Isi pesan">' + OT.esc(msg) + '</textarea><div class="rapli_row"><button class="rapli_btn" type="button" id="rapli_wa-copy">Salin pesan</button><button class="rapli_btn-ghost" type="button" id="rapli_wa-close">Tutup</button></div>' +
        '<p class="rapli_small">Pesan ini belum terkirim dan belum menjadi reservasi.</p></div>');
      OT.Char.mount(OT.$("#rapli_wa-char", m.el), "raka", { pose: "farewell", scale: 0.55, lines: ["Sampai jumpa di jalur!"], tilt: false });
      OT.$("#rapli_wa-close", m.el).addEventListener("click", m.close);
      OT.$("#rapli_wa-copy", m.el).addEventListener("click", function () {
        var ta = OT.$("textarea", m.el);
        function ok() { OT.toast("Pesan disalin."); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(ok, function () { ta.select(); document.execCommand("copy"); ok(); });
        else { ta.select(); document.execCommand("copy"); ok(); }
      });
    }
  };
  OT.wa = wa;
  OT.stepper = function (root, input, min, max, onChange) {
    function set(v) { v = Math.max(min, Math.min(max, v)); input.value = v; if (onChange) onChange(v); }
    OT.$("[data-minus]", root).addEventListener("click", function () { set((+input.value || min) - 1); });
    OT.$("[data-plus]", root).addEventListener("click", function () { set((+input.value || min) + 1); });
    input.addEventListener("change", function () { set(+input.value || min); });
    return set;
  };

  /* ---------- Private Trip ---------- */
  OT.modules.privateTrip = { pages: ["private-trip"], init: function () {
    var f = OT.$("#rapli_pt-form"), mSel = OT.$("#rapli_pt-mountain"), rSel = OT.$("#rapli_pt-route"), people = OT.$("#rapli_pt-people"), gBox = OT.$("#rapli_pt-guides"), sum = OT.$("#rapli_pt-summary");
    var NEEDS = ["Tenda & matras", "Makan selama trip", "Porter", "Dokumentasi foto", "Transportasi dari kota asal", "Pendampingan ekstra untuk pemula"];
    mSel.innerHTML = '<option value="">Pilih gunung</option>' + OT_MOUNTAINS.map(function (m) { return '<option value="' + m.id + '">' + OT.esc(m.name) + "</option>"; }).join("");
    OT.$("#rapli_pt-needs").innerHTML = NEEDS.map(function (n, i) { return '<label class="rapli_chk"><input type="checkbox" name="need" value="' + OT.esc(n) + '"><span>' + OT.esc(n) + "</span></label>"; }).join("");
    var tc = OT.$("#rapli_pt-char"), ctl = OT.Char.mount(tc, "raka", { pose: "privateTrip", scale: 0.85 });
    var guideId = "";
    function mt() { return OT.byId(OT_MOUNTAINS, mSel.value); }
    function renderGuides() {
      var m = mt(), list = OT_GUIDES.slice().sort(function (a, b) { var ra = m && m.guides.indexOf(a.id) > -1 ? 0 : 1, rb = m && m.guides.indexOf(b.id) > -1 ? 0 : 1; return ra - rb; });
      if (guideId && !OT.byId(list, guideId)) guideId = "";
      gBox.innerHTML = '<label class="rapli_gopt"><input type="radio" name="guide" value=""' + (guideId ? "" : " checked") + '><span><strong>Serahkan ke penyelenggara</strong><small>Kami carikan guide yang cocok</small></span></label>' +
        list.map(function (g) {
          var rec = m && m.guides.indexOf(g.id) > -1;
          return '<label class="rapli_gopt"><input type="radio" name="guide" value="' + g.id + '"' + (guideId === g.id ? " checked" : "") + '><span><strong>' + OT.esc(g.name) + "</strong><small>" + OT.esc(g.role) + (rec ? " · cocok untuk gunung ini" : "") + "</small></span></label>";
        }).join("");
      OT.$$('input[name="guide"]', gBox).forEach(function (r) { r.addEventListener("change", function () { guideId = r.value; if (guideId && ctl) { var g = OT.byId(OT_GUIDES, guideId); ctl = OT.Char.mount(tc, guideId, { pose: "privateTrip", scale: 0.85, lines: ["Aku " + g.name.split(" ")[0] + ". Siap menemani private trip-mu."] }); } update(); }); });
    }
    function renderRoutes() {
      var m = mt(); rSel.innerHTML = m ? '<option value="">Belum menentukan jalur</option>' + m.routes.map(function (r) { return '<option>' + OT.esc(r.name) + "</option>"; }).join("") : '<option value="">Pilih gunung dulu</option>';
      rSel.disabled = !m;
    }
    function data() {
      var m = mt(), g = OT.byId(OT_GUIDES, guideId), org = g ? OT.byId(OT_ORGANIZERS, g.organizer) : null;
      var needs = OT.$$('input[name="need"]:checked', f).map(function (i) { return i.value; });
      var d = OT.$("#rapli_pt-date").value;
      return { kind: "Private Trip", name: OT.$("#rapli_pt-name").value.trim(), mountain: m ? m.name + (rSel.value ? " (jalur " + rSel.value + ")" : "") : "", date: d ? OT.fmtDate(d) : "", people: people.value + " orang",
        guide: g ? g.name + (org ? " — " + org.name : "") : "Disesuaikan oleh penyelenggara", to: org ? org.name : "", orgId: org ? org.id : "", needs: needs.join(", "), notes: OT.$("#rapli_pt-notes").value.trim() };
    }
    function update() {
      var d = data();
      sum.innerHTML = [["Nama", d.name], ["Gunung", d.mountain], ["Tanggal", d.date], ["Peserta", d.people], ["Guide", d.guide], ["Kebutuhan", d.needs], ["Catatan", d.notes]].map(function (r) { return "<dt>" + r[0] + "</dt><dd" + (r[1] ? "" : ' class="rapli_empty"') + ">" + (r[1] ? OT.esc(r[1]) : "Belum diisi") + "</dd>"; }).join("");
    }
    mSel.addEventListener("change", function () { renderRoutes(); renderGuides(); update(); var m = mt(); if (m && ctl) ctl.say("Pilihan bagus: " + m.name + "."); });
    f.addEventListener("input", update); f.addEventListener("change", update);
    OT.stepper(OT.$("#rapli_pt-stepper"), people, 1, 30, update);
    OT.$("#rapli_pt-date").min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    var pm = OT.qs("m"), pg = OT.qs("g");
    if (pm && OT.byId(OT_MOUNTAINS, pm)) mSel.value = pm;
    if (pg && OT.byId(OT_GUIDES, pg)) guideId = pg;
    renderRoutes(); renderGuides(); update();
    function validate() {
      var d = data(), err = OT.$("#rapli_pt-err");
      var msg = !d.name ? "Isi nama pemesan." : !mSel.value ? "Pilih gunung tujuan." : !OT.$("#rapli_pt-date").value ? "Pilih tanggal perjalanan." : "";
      err.textContent = msg; err.hidden = !msg; if (msg) { var t = !d.name ? OT.$("#rapli_pt-name") : !mSel.value ? mSel : OT.$("#rapli_pt-date"); t.focus(); }
      return !msg;
    }
    f.addEventListener("submit", function (e) { e.preventDefault(); if (validate()) OT.wa.send(data(), "Menyiapkan permintaan Private Trip — " + data().mountain); });
    OT.$("#rapli_pt-contact").addEventListener("click", function () { var d = data(); d.name = d.name || ""; d.closing = "Saya ingin berdiskusi dulu soal private trip."; OT.wa.send(d, "Menghubungi penyelenggara untuk Private Trip"); });
  } };

  /* ---------- Kontak ---------- */
  OT.modules.kontak = { pages: ["kontak"], init: function () {
    OT.Char.mount(OT.$("#rapli_ct-char"), "nadia", { pose: "phone", scale: 0.95 });
    var f = OT.$("#rapli_ct-form");
    function data() { return { kind: OT.$("#rapli_ct-topic").value, name: OT.$("#rapli_ct-name").value.trim(), notes: OT.$("#rapli_ct-msg").value.trim(), closing: "Terima kasih, saya tunggu balasannya." }; }
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var d = data(), err = OT.$("#rapli_ct-err");
      var msg = !d.name ? "Isi nama kamu." : d.notes.length < 5 ? "Tulis pesan minimal beberapa kata." : "";
      err.textContent = msg; err.hidden = !msg; if (msg) return;
      OT.wa.send(d, "Menyiapkan pesan kontak: " + d.kind);
    });
    OT.$("#rapli_ct-wa").addEventListener("click", function () { OT.wa.send({ kind: "Pertanyaan umum", name: OT.$("#rapli_ct-name").value.trim(), closing: "Saya ingin bertanya." }, "Membuka WhatsApp dari halaman kontak"); });
    OT.$("#rapli_ct-mail").href = "mailto:" + OT_CONFIG.email; OT.$("#rapli_ct-mail").textContent = OT_CONFIG.email;
    OT.$("#rapli_ct-ig").href = OT_CONFIG.instagram; OT.$("#rapli_ct-addr").textContent = OT_CONFIG.address;
  } };
})(window.OT);
