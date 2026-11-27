/* Komponen footer yang dipakai semua halaman. */
(function (OT) {
  OT.footer = {
    render: function () {
      var host = OT.$("#rapli_site-footer"); if (!host) return;
      var c = OT_CONFIG, u = OT.url;
      host.innerHTML =
        '<footer class="rapli_site-footer"><div class="rapli_wrap rapli_foot-grid">' +
        '<div class="rapli_foot-brand"><a class="rapli_brand" href="' + u("index") + '"><img src="' + OT.asset("images/icons/logo.svg") + '" alt="" width="34" height="34"><span>' + OT.esc(c.brand) + "</span></a>" +
        "<p>Temukan gunung, kenali guide-nya, lalu berangkat dengan persiapan yang jelas.</p></div>" +
        '<nav aria-label="Jelajah"><h3>Jelajah</h3><a href="' + u("gunung") + '">Gunung</a><a href="' + u("pengalaman") + '">Pengalaman</a><a href="' + u("tour-guide") + '">Tour guide</a></nav>' +
        '<nav aria-label="Trip"><h3>Trip</h3><a href="' + u("open-trip") + '">Open Trip</a><a href="' + u("private-trip") + '">Private Trip</a><a href="' + u("dashboard") + '">Dashboard</a></nav>' +
        '<div><h3>Hubungi</h3><a href="' + u("kontak") + '">Halaman kontak</a><a href="mailto:' + OT.esc(c.email) + '">' + OT.esc(c.email) + '</a><a href="' + u("tour-guide") + '#rapli_penyelenggara">Penyelenggara</a></div>' +
        '</div><div class="rapli_wrap rapli_foot-bottom"><span>© 2026 ' + OT.esc(c.brand) + ". Jelajahi dengan bertanggung jawab; bawa pulang sampahmu.</span><span>" + OT.esc(c.demoNotice) + "</span></div></footer>";
    }
  };
})(window.OT);
