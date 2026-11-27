/* Komponen header: dibuat lewat JavaScript agar konsisten di semua halaman. */
(function (OT) {
  var NAV = [
    { label: "Beranda", page: "index" },
    { label: "Jelajah", children: [ { label: "Gunung", page: "gunung", note: "Katalog & detail jalur" }, { label: "Pengalaman", page: "pengalaman", note: "Cerita & dokumentasi" } ] },
    { label: "Tour Guide", page: "tour-guide" },
    { label: "Trip", children: [ { label: "Open Trip", page: "open-trip", note: "Berangkat bareng" }, { label: "Private Trip", page: "private-trip", note: "Rombongan sendiri" } ] },
    { label: "Kontak", page: "kontak" }
  ];
  var PARENT = { "detail-gunung": "gunung", "detail-open-trip": "open-trip" };
  function isActive(page) { return page === OT.page || PARENT[OT.page] === page; }
  function link(item, extra) { return '<a href="' + OT.url(item.page) + '"' + (isActive(item.page) ? ' class="rapli_active" aria-current="page"' : "") + (extra || "") + ">" + OT.esc(item.label) + "</a>"; }

  OT.header = {
    render: function () {
      var host = OT.$("#rapli_site-header"); if (!host) return;
      var items = NAV.map(function (n) {
        if (!n.children) return "<li>" + link(n) + "</li>";
        var act = n.children.some(function (c) { return isActive(c.page); });
        return '<li class="rapli_has-sub' + (act ? " rapli_active-parent" : "") + '"><button type="button" class="rapli_sub-toggle" aria-expanded="false">' + n.label + ' <span aria-hidden="true">▾</span></button><ul class="rapli_sub">' +
          n.children.map(function (c) { return "<li>" + link(c, "") .replace(">" + c.label + "<", "><strong>" + c.label + "</strong><small>" + c.note + "</small><") + "</li>"; }).join("") + "</ul></li>";
      }).join("");
      host.innerHTML =
        '<header class="rapli_site-header"><div class="rapli_wrap rapli_bar">' +
        '<a class="rapli_brand" href="' + OT.url("index") + '" aria-label="' + OT.esc(OT_CONFIG.brand) + ' beranda"><img src="' + OT.asset("images/icons/logo.svg") + '" alt="" width="34" height="34"><span>' + OT.esc(OT_CONFIG.brand) + "</span></a>" +
        '<button class="rapli_nav-toggle" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="rapli_main-nav"><span></span><span></span><span></span></button>' +
        '<nav id="rapli_main-nav" class="rapli_main-nav" aria-label="Navigasi utama"><ul>' + items + "</ul>" +
        '<div class="rapli_nav-actions"><a class="rapli_btn-ghost' + (OT.page === "dashboard" ? " rapli_active" : "") + '" href="' + OT.url("dashboard") + '">Dashboard</a><a class="rapli_btn" href="' + OT.url("open-trip") + '">Cari trip</a></div></nav>' +
        "</div></header>";
      var header = OT.$(".rapli_site-header", host), toggle = OT.$(".rapli_nav-toggle", host), nav = OT.$(".rapli_main-nav", host);
      function closeAll() { OT.$$(".rapli_has-sub.rapli_open", host).forEach(function (li) { li.classList.remove("rapli_open"); OT.$(".rapli_sub-toggle", li).setAttribute("aria-expanded", "false"); }); }
      toggle.addEventListener("click", function () {
        var o = nav.classList.toggle("rapli_open"); toggle.classList.toggle("rapli_open", o); toggle.setAttribute("aria-expanded", o); document.body.classList.toggle("rapli_nav-open", o);
      });
      OT.$$(".rapli_sub-toggle", host).forEach(function (b) {
        b.addEventListener("click", function (e) {
          e.stopPropagation(); var li = b.parentNode, was = li.classList.contains("rapli_open"); closeAll();
          li.classList.toggle("rapli_open", !was); b.setAttribute("aria-expanded", String(!was));
        });
      });
      document.addEventListener("click", closeAll);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeAll(); nav.classList.remove("rapli_open"); toggle.classList.remove("rapli_open"); document.body.classList.remove("rapli_nav-open"); } });
      OT.$$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("rapli_open"); toggle.classList.remove("rapli_open"); document.body.classList.remove("rapli_nav-open"); }); });
      function onScroll() { header.classList.toggle("rapli_scrolled", window.scrollY > 16); }
      onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    }
  };
})(window.OT);
