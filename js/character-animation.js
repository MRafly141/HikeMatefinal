/* Karakter tour guide 3D berbasis CSS 3D (tanpa gambar). 8 pose:
   wave, walk, phone, point, rest, openTrip, privateTrip, farewell */
(function (OT) {
  var POSES = ["wave", "walk", "phone", "point", "rest", "openTrip", "privateTrip", "farewell"];
  var SIGN = { openTrip: "OPEN TRIP", privateTrip: "PRIVATE TRIP" };
  var LINES = {
    wave: ["Halo! Selamat datang di jalur.", "Mau naik gunung mana hari ini?"],
    walk: ["Carrier siap, ayo jalan!", "Pelan-pelan, yang penting sampai."],
    phone: ["Tulis pesanmu, aku balas di WhatsApp.", "Tanya jadwal atau jalur apa saja."],
    point: ["Jalurnya lewat sini.", "Lihat peta dulu sebelum berangkat."],
    rest: ["Istirahat sebentar, minum dulu.", "Cerita terbaik muncul saat rehat."],
    openTrip: ["Open Trip: berangkat bareng orang baru.", "Harga dibagi rata, guide sudah termasuk."],
    privateTrip: ["Private Trip: tanggal dan rutemu sendiri.", "Rombongan pribadi, guide pilihanmu."],
    farewell: ["Sampai jumpa di jalur!", "Hati-hati di jalan, bawa pulang sampahmu."]
  };
  var HTML =
    '<div class="rapli_char-stage"><div class="rapli_char-rig">' +
    '<div class="rapli_char-shadow"></div><div class="rapli_char-ground"></div>' +
    '<div class="rapli_prop-rock"></div>' +
    '<div class="rapli_char-body">' +
    '<div class="rapli_c-pack"><i class="rapli_roll"></i><i class="rapli_pocket"></i><i class="rapli_bottle"></i></div>' +
    '<div class="rapli_c-leg rapli_l"><div class="rapli_c-shin"><i class="rapli_c-shoe"></i></div></div>' +
    '<div class="rapli_c-leg rapli_r"><div class="rapli_c-shin"><i class="rapli_c-shoe"></i></div></div>' +
    '<div class="rapli_c-torso"><i class="rapli_strap rapli_s1"></i><i class="rapli_strap rapli_s2"></i><i class="rapli_chest"></i><i class="rapli_belt"></i></div>' +
    '<div class="rapli_c-arm rapli_l"><div class="rapli_c-fore"><i class="rapli_c-hand"></i></div></div>' +
    '<div class="rapli_c-arm rapli_r"><div class="rapli_c-fore"><i class="rapli_c-hand"></i><i class="rapli_c-phone"></i><i class="rapli_c-flask"></i></div></div>' +
    '<div class="rapli_c-head"><i class="rapli_c-hair"></i><i class="rapli_c-face"><b class="rapli_eye rapli_l"></b><b class="rapli_eye rapli_r"></b><b class="rapli_mouth"></b></i><i class="rapli_c-hat"></i></div>' +
    '</div>' +
    '<div class="rapli_prop-map"><i></i><i></i><i></i></div>' +
    '<div class="rapli_prop-sign"><span></span></div>' +
    '</div></div><div class="rapli_char-bubble" role="status"></div>';

  function mount(host, guideId, opts) {
    opts = opts || {};
    var g = OT.byId(OT_GUIDES, guideId) || OT_GUIDES[0];
    host.innerHTML = "";
    var el = document.createElement("div");
    if (opts.onClick) { el.setAttribute("role", "button"); el.tabIndex = 0; el.setAttribute("aria-label", "Lihat profil " + g.name); el.classList.add("rapli_clickable"); el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); } }); }
    el.classList.add("rapli_ot-char");
    if (!OT.supports3d) el.classList.add("rapli_flat");
    var c = g.colors, st = el.style;
    st.setProperty("--skin", c.skin); st.setProperty("--shirt", c.shirt); st.setProperty("--pants", c.pants);
    st.setProperty("--pack", c.pack); st.setProperty("--hair", c.hair); st.setProperty("--hat", c.hat);
    st.setProperty("--cs", ((opts.scale || 1) * (window.innerWidth < 480 ? 0.8 : window.innerWidth < 720 ? 0.9 : 1)).toFixed(3));
    el.setAttribute("data-hat", c.hatStyle);
    try { el.innerHTML = HTML; } catch (e) { fallback(); return null; }
    host.appendChild(el);
    var bubble = OT.$(".rapli_char-bubble", el), li = 0, timer, lines = opts.lines, ctl;

    function say(t, ms) {
      bubble.textContent = t; bubble.classList.add("rapli_show"); clearTimeout(timer);
      timer = setTimeout(function () { bubble.classList.remove("rapli_show"); }, ms || 3600);
    }
    function setPose(p) {
      if (POSES.indexOf(p) < 0) p = "wave";
      el.setAttribute("data-pose", p); ctl.pose = p; el.classList.toggle("rapli_moving", p === "walk");
      OT.$(".rapli_prop-sign span", el).textContent = SIGN[p] || "";
      el.setAttribute("data-sign", p === "privateTrip" ? "private" : "open");
    }
    ctl = { el: el, guide: g, say: say, setPose: setPose, pose: null, lines: function () { return lines || LINES[ctl.pose] || []; } };
    setPose(opts.pose || "wave");

    function interact() {
      var L = ctl.lines(); if (L.length) say(L[li++ % L.length]);
      el.classList.remove("rapli_jump"); void el.offsetWidth; el.classList.add("rapli_jump");
      if (opts.onClick) opts.onClick(g, ctl);
    }
    el.addEventListener("click", interact);
    if (opts.greet !== false && opts.autoSay !== false) setTimeout(function () { var L = ctl.lines(); if (L.length) say(L[0], 3200); li = 1; }, opts.delay || 900);

    if (OT.supports3d && !OT.reduced && opts.tilt !== false) {
      var raf = 0;
      var move = function (e) {
        if (raf) return; raf = requestAnimationFrame(function () {
          raf = 0; var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
          var dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
          st.setProperty("--py", Math.max(-1, Math.min(1, dx * 2.4)) * 24 + "deg");
          st.setProperty("--px", Math.max(-1, Math.min(1, dy * 2)) * -6 + "deg");
        });
      };
      window.addEventListener("pointermove", move, { passive: true });
    }
    function fallback() {
      host.innerHTML = '<div class="rapli_char-fallback">' + OT.img(g.photo, g.name) + "<strong>" + OT.esc(g.name) + "</strong></div>";
    }
    return ctl;
  }
  OT.Char = { mount: mount, POSES: POSES, LINES: LINES };
})(window.OT);
