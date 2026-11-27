/* Viewer gunung 3D: lapisan kontur bertumpuk (CSS 3D), bisa diputar dengan drag.
   Fallback: siluet SVG jika CSS 3D tidak didukung. */
(function (OT) {
  function rng(seed) { var s = 0; for (var i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function fallback(host, m) {
    host.innerHTML = '<svg class="rapli_vw-flat" viewBox="0 0 320 200" role="img" aria-label="Siluet ' + OT.esc(m.name) + '"><path d="M0 200 70 90l40 50 60-110 70 100 40-40 40 110z" fill="#2f6b4a"/><path d="M170 30l-22 36 22-10 20 12z" fill="#f4efe2"/></svg>';
  }
  function mount(host, m) {
    if (!OT.supports3d) { fallback(host, m); return null; }
    try {
      var R = rng(m.id), n = Math.max(7, Math.min(13, Math.round(m.altitude / 300))), size = 300, layers = "";
      for (var i = 0; i < n; i++) {
        var t = i / (n - 1), rad = 50 * (1 - t * 0.86), pts = [], k = 16;
        for (var a = 0; a < k; a++) {
          var ang = a / k * Math.PI * 2, rr = rad * (0.72 + R() * 0.3);
          pts.push((50 + Math.cos(ang) * rr + (t * 4)).toFixed(1) + "% " + (50 + Math.sin(ang) * rr * 0.92).toFixed(1) + "%");
        }
        var hue = 150 - t * 40, light = 20 + t * 32, sat = 34 - t * 4;
        if (i === n - 1) { hue = 42; sat = 55; light = 72; }
        layers += '<i style="clip-path:polygon(' + pts.join(",") + ");background:hsl(" + hue + "," + sat + "%," + light + "%);transform:translateZ(" + i * 15 + 'px)"></i>';
      }
      host.innerHTML = '<div class="rapli_vw-wrap"><div class="rapli_vw-scene" style="--n:' + n + '">' + layers + '</div></div>' +
        '<div class="rapli_vw-cap"><strong>' + OT.esc(m.name) + "</strong><span>Puncak " + m.altitude.toLocaleString("id-ID") + ' mdpl · seret untuk memutar</span></div>' +
        '<div class="rapli_vw-ctl"><button type="button" class="rapli_vw-auto">Jeda putar</button><button type="button" class="rapli_vw-reset">Reset</button></div>';
      var scene = OT.$(".rapli_vw-scene", host), rz = -25, rx = 58, auto = !OT.reduced, drag = null, wrap = OT.$(".rapli_vw-wrap", host);
      function apply() { scene.style.transform = "rotateX(" + rx + "deg) rotateZ(" + rz + "deg)"; }
      apply();
      wrap.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, y: e.clientY, rz: rz, rx: rx }; wrap.setPointerCapture(e.pointerId); wrap.classList.add("rapli_grab"); });
      wrap.addEventListener("pointermove", function (e) { if (!drag) return; rz = drag.rz + (e.clientX - drag.x) * 0.6; rx = Math.max(30, Math.min(78, drag.rx - (e.clientY - drag.y) * 0.3)); apply(); });
      function end() { drag = null; wrap.classList.remove("rapli_grab"); }
      wrap.addEventListener("pointerup", end); wrap.addEventListener("pointercancel", end);
      var btn = OT.$(".rapli_vw-auto", host); btn.textContent = auto ? "Jeda putar" : "Putar otomatis";
      btn.addEventListener("click", function () { auto = !auto; btn.textContent = auto ? "Jeda putar" : "Putar otomatis"; });
      OT.$(".rapli_vw-reset", host).addEventListener("click", function () { rz = -25; rx = 58; apply(); });
      (function loop() { if (auto && !drag && document.body.contains(scene)) { rz += 0.12; apply(); } if (document.body.contains(scene)) requestAnimationFrame(loop); })();
      return { scene: scene };
    } catch (err) { if (window.console) console.error(err); fallback(host, m); return null; }
  }
  OT.Viewer = { mount: mount };
})(window.OT);
