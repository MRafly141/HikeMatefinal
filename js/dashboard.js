/* Dashboard demo: data tersimpan di localStorage browser (tanpa backend). */
(function (OT) {
  var SEED = [ "Contoh: kamu membuka katalog Gunung Ciremai", "Contoh: kamu melihat Open Trip Sunrise Journey Papandayan", "Contoh: kamu membaca cerita pengalaman pendaki" ];
  OT.modules.dashboard = { pages: ["dashboard"], init: function () {
    var $ = OT.$;
    var provs = []; OT_MOUNTAINS.forEach(function (m) { if (provs.indexOf(m.province) < 0) provs.push(m.province); });
    $("#rapli_pf-interest").innerHTML = '<option value="">Belum dipilih</option>' + provs.map(function (p) { return "<option>" + p + "</option>"; }).join("");
    function time(t) { return new Date(t).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); }
    function render() {
      var p = OT.store.get("profile", { name: "", email: "", interest: "" }), saved = OT.saved.all().map(function (id) { return OT.byId(OT_TRIPS, id); }).filter(Boolean), reqs = OT.store.get("requests", []), act = OT.store.get("activity", []);
      $("#rapli_dash-name").textContent = p.name || "Pendaki"; $("#rapli_pf-name").value = p.name; $("#rapli_pf-email").value = p.email; $("#rapli_pf-interest").value = p.interest;
      $("#rapli_stat-saved").textContent = saved.length; $("#rapli_stat-req").textContent = reqs.length; $("#rapli_stat-act").textContent = act.length;
      $("#rapli_pf-avatar").textContent = (p.name || "P").charAt(0).toUpperCase();
      $("#rapli_saved-list").innerHTML = saved.length ? saved.map(function (t) { return '<li><a href="' + OT.url("detail-open-trip") + "?id=" + t.id + '"><strong>' + OT.esc(t.title) + "</strong><small>" + OT.rp(t.price) + " · " + t.days + "H" + t.nights + 'M</small></a><button type="button" class="rapli_link-btn" data-rm="' + t.id + '">Hapus</button></li>'; }).join("") : '<li class="rapli_empty-msg">Belum ada favorit. Tekan ♡ pada kartu trip, atau <a href="' + OT.url("open-trip") + '">lihat Open Trip</a>.</li>';
      OT.$$("[data-rm]", $("#rapli_saved-list")).forEach(function (b) { b.addEventListener("click", function () { OT.saved.toggle(b.getAttribute("data-rm")); render(); }); });
      $("#rapli_req-list").innerHTML = reqs.length ? reqs.map(function (r) { return "<li><strong>" + OT.esc(r.kind) + (r.mountain ? " — " + OT.esc(r.mountain) : "") + "</strong><small>" + time(r.t) + (r.date ? " · " + OT.esc(r.date) : "") + (r.people ? " · " + OT.esc(r.people) : "") + " · menunggu konfirmasi penyelenggara</small></li>"; }).join("") : '<li class="rapli_empty-msg">Belum ada pesan yang disiapkan. Permintaan lewat tombol WhatsApp akan tercatat di sini (hanya di browser ini).</li>';
      $("#rapli_act-list").innerHTML = act.length ? act.slice(0, 8).map(function (a) { return "<li><span>" + OT.esc(a.text) + "</span><small>" + time(a.t) + "</small></li>"; }).join("") : SEED.map(function (s) { return "<li><span>" + OT.esc(s) + '</span><small>demo</small></li>'; }).join("");
      var rec = OT_TRIPS.filter(function (t) { var m = OT.byId(OT_MOUNTAINS, t.mountain); return !p.interest || m.province === p.interest; }).slice(0, 3);
      $("#rapli_rec-list").innerHTML = rec.map(OT.tripCard).join(""); OT.bindSave($("#rapli_rec-list"));
    }
    $("#rapli_pf-form").addEventListener("submit", function (e) {
      e.preventDefault(); var em = $("#rapli_pf-email").value.trim(), err = $("#rapli_pf-err");
      if (em && !/^\S+@\S+\.\S+$/.test(em)) { err.hidden = false; err.textContent = "Format email belum benar."; return; } err.hidden = true;
      OT.store.set("profile", { name: $("#rapli_pf-name").value.trim(), email: em, interest: $("#rapli_pf-interest").value }); OT.activity("Memperbarui profil"); OT.toast("Profil disimpan di browser ini."); render();
    });
    $("#rapli_clear-data").addEventListener("click", function () { if (confirm("Hapus profil, favorit, dan riwayat demo di browser ini?")) { ["profile", "saved", "requests", "activity"].forEach(function (k) { try { localStorage.removeItem("ot_" + k); } catch (e) {} }); render(); OT.toast("Data demo dihapus."); } });
    OT.Char.mount($("#rapli_dash-char"), "nadia", { pose: "farewell", scale: 0.7 });
    render();
  } };
})(window.OT);
