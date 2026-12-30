/* ==========================================================================
   UI yordamchilari: ikonkalar, halqa, chiziq, avatar, sana, toast, konfetti.
   ========================================================================== */
(function () {
  "use strict";
  var A = window.App;
  var U = (A.ui = {});

  /* ---------- ikonkalar (24x24, chiziqli) ---------- */
  var P = {
    home: '<path d="M3 10.8 12 3.5l9 7.3"/><path d="M5.5 9.5V20a1 1 0 0 0 1 1H10v-6h4v6h3.5a1 1 0 0 0 1-1V9.5"/>',
    route: '<circle cx="6" cy="18.5" r="2.5"/><circle cx="18" cy="5.5" r="2.5"/><path d="M8.5 18.5H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M3 13h18"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.6-3.6 3.8-6 7.5-6s6.9 2.4 7.5 6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrowLeft: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    arrowRight: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    flame: '<path d="M12 21a6.5 6.5 0 0 0 6.5-6.5c0-4-3-6-4-9.5-1.8 1.4-3 3.4-3.3 5.5-.7-.5-1.2-1.4-1.3-2.5C7.8 9.3 5.5 11.5 5.5 14.5A6.5 6.5 0 0 0 12 21z"/>',
    lock: '<rect x="5" y="11" width="14" height="9.5" rx="2.2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>',
    code: '<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5"/>',
    sparkles: '<path d="M12 3.5l1.9 5 5 1.9-5 1.9-1.9 5-1.9-5-5-1.9 5-1.9z"/><path d="M19 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    upload: '<path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M4.5 15v3.5A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5V15"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.4 2.9 7.6 7 9.5 4.1-1.9 7-5.1 7-9.5V6z"/><path d="m9 12 2.2 2.2L15.2 10"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r=".9" fill="currentColor"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
    edit: '<path d="M4 20h4.2L19.2 9a2.2 2.2 0 0 0-3.1-3.1L5.1 16.9z"/><path d="m14.5 7.5 3 3"/>',
    trash: '<path d="M4.5 7h15M10 11v6m4-6v6M6.5 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4l.8-12M9.5 7V4.5h5V7"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2v.1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>',
    building: '<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M9 8h.01M15 8h.01M9 12h.01M15 12h.01M10 20.5v-4h4v4"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14-4.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4.5L20 15M20 20v-5h-5"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>'
  };

  U.icon = function (name, size) {
    size = size || 20;
    return '<svg class="ic" viewBox="0 0 24 24" width="' + size + '" height="' + size +
      '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (P[name] || "") + "</svg>";
  };

  /* ---------- matn ---------- */
  U.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  // {{kod}} -> <code>kod</code>, \n -> <br>
  U.rich = function (s) {
    return U.esc(s).replace(/\{\{(.+?)\}\}/g, "<code>$1</code>").replace(/\n/g, "<br>");
  };
  U.initials = function (name) {
    var p = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!p.length) return "•";
    return (p[0][0] + (p[1] ? p[1][0] : "")).toUpperCase();
  };

  /* ---------- halqa va chiziq ---------- */
  U.ring = function (pct, o) {
    o = o || {};
    pct = Math.max(0, Math.min(100, pct));
    var size = o.size || 116, sw = o.stroke || 10;
    var r = (size - sw) / 2, c = 2 * Math.PI * r;
    var off = c * (1 - pct / 100);
    var start = o.animate === false ? off : c;
    return '<div class="ring ' + (o.cls || "") + '" style="width:' + size + "px;height:" + size + 'px">' +
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + " " + size + '" aria-hidden="true">' +
      '<circle class="ring-bg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + sw + '"/>' +
      '<circle class="ring-fg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + sw +
      '" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + start.toFixed(2) + '" data-off="' + off.toFixed(2) + '"/></svg>' +
      '<div class="val"><b>' + (o.text != null ? o.text : pct + "%") + "</b>" + (o.sub ? "<small>" + U.esc(o.sub) + "</small>" : "") + "</div></div>";
  };
  U.bar = function (pct, animate) {
    pct = Math.max(0, Math.min(100, pct));
    return '<div class="bar" role="progressbar" aria-valuenow="' + Math.round(pct) + '" aria-valuemin="0" aria-valuemax="100"><i data-w="' +
      pct + '" style="width:' + (animate === false ? pct : 0) + '%"></i></div>';
  };
  U.animateIn = function (root) {
    var rings = root.querySelectorAll(".ring-fg[data-off]");
    var bars = root.querySelectorAll(".bar > i[data-w]");
    function apply() {
      var i;
      for (i = 0; i < rings.length; i++) rings[i].style.strokeDashoffset = rings[i].getAttribute("data-off");
      for (i = 0; i < bars.length; i++) bars[i].style.width = bars[i].getAttribute("data-w") + "%";
    }
    requestAnimationFrame(function () { requestAnimationFrame(apply); });
  };

  /* ---------- avatar ---------- */
  U.avatar = function (me, size) {
    return '<span class="avatar" style="--s:' + (size || 44) + 'px">' +
      (me.photo ? '<img src="' + U.esc(me.photo) + '" alt="" referrerpolicy="no-referrer" onerror="this.remove()">' : "") +
      "<span>" + U.esc(U.initials(me.name)) + "</span></span>";
  };

  /* ---------- sana ---------- */
  var MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
  U.fmtDate = function (v) {
    var d = new Date(v), n = new Date(), y = new Date();
    y.setDate(y.getDate() - 1);
    var k = A.engine.dayKey(d);
    if (k === A.engine.dayKey(n)) return "Bugun";
    if (k === A.engine.dayKey(y)) return "Kecha";
    return d.getDate() + "-" + MONTHS[d.getMonth()];
  };

  /* ---------- toast va konfetti ---------- */
  var tt;
  U.toast = function (msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(function () { el.classList.remove("show"); }, 2600);
  };
  U.burst = function () {
    var host = document.createElement("div");
    host.className = "burst";
    var cols = ["#c8f560", "#3355ff", "#7c93ff", "#ffffff", "#f59e0b"];
    for (var i = 0; i < 20; i++) {
      var p = document.createElement("i");
      var a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 120;
      p.style.setProperty("--x", Math.round(Math.cos(a) * d) + "px");
      p.style.setProperty("--y", Math.round(Math.sin(a) * d - 50) + "px");
      p.style.setProperty("--r", Math.round(Math.random() * 540 - 270) + "deg");
      p.style.setProperty("--c", cols[i % cols.length]);
      host.appendChild(p);
    }
    document.body.appendChild(host);
    setTimeout(function () { if (host.parentNode) host.parentNode.removeChild(host); }, 1100);
  };
})();
