/* ==========================================================================
   Telegram Mini App qatlami.
   Brauzerda (Telegram'siz) ham ishlaydi: barcha chaqiruvlar xavfsiz.
   ========================================================================== */
(function () {
  "use strict";
  var A = window.App;
  var W = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

  function atLeast(v) {
    try { return !!(W && W.isVersionAtLeast && W.isVersionAtLeast(v)); } catch (e) { return false; }
  }

  var T = (A.tg = {
    web: W,
    // Haqiqiy Telegram ichida initData bo'sh bo'lmaydi
    inTelegram: !!(W && W.initData),

    init: function () {
      if (!W) return;
      try { W.ready(); } catch (e) {}
      try { W.expand(); } catch (e) {}
      try { if (atLeast("7.7") && W.disableVerticalSwipes) W.disableVerticalSwipes(); } catch (e) {}
      try { if (W.onEvent) W.onEvent("themeChanged", function () { T.applyTheme(); }); } catch (e) {}
    },

    // Rejim: ?theme=dark|light (ko'rib chiqish uchun) > Telegram > qurilma
    scheme: function () {
      var q = /[?&]theme=(dark|light)/.exec(location.search);
      if (q) return q[1];
      if (W && W.colorScheme) return W.colorScheme;
      try { if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark"; } catch (e) {}
      return "light";
    },
    applyTheme: function () {
      var dark = T.scheme() === "dark";
      document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
      var bg = dark ? "#0a0c14" : "#f3f4f8";
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", bg);
      if (W) {
        try { if (atLeast("6.1")) { W.setHeaderColor(bg); W.setBackgroundColor(bg); } } catch (e) {}
        try { if (atLeast("7.10") && W.setBottomBarColor) W.setBottomBarColor(bg); } catch (e) {}
      }
    },

    user: function () {
      var u = W && W.initDataUnsafe && W.initDataUnsafe.user;
      if (!u) return null;
      return {
        name: [u.first_name, u.last_name].filter(Boolean).join(" "),
        first: u.first_name || "",
        username: u.username || "",
        photo: u.photo_url || ""
      };
    },

    haptic: function (kind) {
      var h = W && W.HapticFeedback;
      if (!h || !atLeast("6.1")) return;
      try {
        if (kind === "success" || kind === "error" || kind === "warning") h.notificationOccurred(kind);
        else if (kind === "select") h.selectionChanged();
        else h.impactOccurred(kind || "light");
      } catch (e) {}
    },

    // Telegram'ning o'z "Orqaga" tugmasi (6.1+). fn=null bo'lsa yashiriladi.
    _backFn: null,
    hasBack: function () { return !!(W && W.BackButton && T.inTelegram && atLeast("6.1")); },
    setBack: function (fn) {
      if (!T.hasBack()) return;
      try {
        if (T._backFn) W.BackButton.offClick(T._backFn);
        T._backFn = fn;
        if (fn) { W.BackButton.onClick(fn); W.BackButton.show(); } else { W.BackButton.hide(); }
      } catch (e) {}
    },

    open: function (url) {
      if (W && T.inTelegram && W.openLink) { try { W.openLink(url); return; } catch (e) {} }
      window.open(url, "_blank", "noopener");
    },

    confirm: function (msg, cb) {
      if (W && T.inTelegram && atLeast("6.2") && W.showConfirm) {
        try { W.showConfirm(msg, function (ok) { cb(!!ok); }); return; } catch (e) {}
      }
      cb(window.confirm(msg));
    }
  });
})();
