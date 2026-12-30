/* ==========================================================================
   Ishga Tayyor — holat, marshrutlash va ishga tushirish.
   Holat shu qurilmada (localStorage) saqlanadi. Server keyingi bosqichda ulanadi.
   ========================================================================== */
(function () {
  "use strict";
  var A = window.App, D = A.data, E = A.engine, U = A.ui, T = A.tg;
  var $ = function (s) { return document.querySelector(s); };
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* ---------- holat ---------- */
  var KEY = "ishga-tayyor:v1";
  function fresh() {
    return { v: 1, onboarded: false, demo: false, resume: null, target: null, done: {}, jobs: {}, recommended: false };
  }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1) return s;
    } catch (e) {}
    return fresh();
  }
  A.state = load();
  A.draft = {};      // yozilayotgan matnlar (saqlanmaydi)
  A.open = {};       // ochiq bosqichlar
  A.last = null;     // oxirgi tahlil (hali rejaga aylanmagan)
  A.rs = null;       // rezyume ekrani holati
  A.stack = [];
  A.loaderTok = 0;
  A.save = function () { try { localStorage.setItem(KEY, JSON.stringify(A.state)); } catch (e) {} };
  A.loadDemo = function () { A.state = D.demoState(T.user()); A.draft = {}; A.open = {}; A.last = null; A.rs = null; A.save(); };
  A.reset = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    A.state = fresh(); A.draft = {}; A.open = {}; A.last = null; A.rs = null;
  };
  A.me = function () {
    var u = T.user(), r = A.state.resume;
    var name = (r && r.name) || (u && u.name) || "";
    var first = (r && r.name && r.name.split(/\s+/)[0]) || (u && u.first) || "";
    return { name: name || "Mehmon", first: first || "do'st", username: (u && u.username) || "", photo: (u && u.photo) || "" };
  };

  /* ---------- marshrutlar ---------- */
  var ROUTES = [
    { re: /^\/$/, fn: "home", tab: "home" },
    { re: /^\/plan$/, fn: "plan", tab: "plan" },
    { re: /^\/jobs$/, fn: "jobs", tab: "jobs" },
    { re: /^\/me$/, fn: "me", tab: "me" },
    { re: /^\/welcome$/, fn: "welcome", bare: true },
    { re: /^\/resume$/, fn: "resume" },
    { re: /^\/analyze$/, fn: "analyze" },
    { re: /^\/result$/, fn: "result" },
    { re: /^\/task\/([\w-]+)$/, fn: "task" },
    { re: /^\/job\/([\w-]+)$/, fn: "job" }
  ];
  var TABS = [
    { k: "home", to: "/", ic: "home", t: "Bosh" },
    { k: "plan", to: "/plan", ic: "route", t: "Reja" },
    { k: "jobs", to: "/jobs", ic: "briefcase", t: "Real ishlar" },
    { k: "me", to: "/me", ic: "user", t: "Profil" }
  ];

  A.go = function (to, o) {
    o = o || {};
    var h = "#" + to;
    if (location.hash === h) { render(); return; }
    if (o.replace) { A.replacing = true; location.replace(h); }
    else { location.hash = h; }
  };
  A.rerender = function (o) { render({ keep: !(o && o.fresh) }); };

  function onHash() {
    var h = location.hash || "#/";
    if (A.replacing) {
      A.replacing = false;
      A.stack[A.stack.length - 1] = h;
    } else {
      var st = A.stack;
      if (st.length > 1 && st[st.length - 2] === h) st.pop();
      else if (st[st.length - 1] !== h) st.push(h);
    }
    render();
  }
  function goBack() {
    if (A.stack.length > 1) { history.back(); return; }
    A.go((A.route && A.route.back) || "/", { replace: true });
  }

  /* ---------- pastki dock ---------- */
  A.setDock = function (html) {
    var d = $("#dock"), v = $("#view");
    d.innerHTML = html || "";
    document.body.classList.toggle("has-dock", !!html);
    if (html && d.firstElementChild) v.style.paddingBottom = (d.firstElementChild.offsetHeight + 20) + "px";
    else v.style.paddingBottom = "";
  };

  /* ---------- yuklanish ekrani ---------- */
  A.loader = function (title, steps, done) {
    var tok = ++A.loaderTok;
    A.setDock("");
    var v = $("#view");
    v.innerHTML = '<div class="loader"><div class="orb"><i></i><i></i><i></i></div><h2 class="h2">' + U.esc(title) + '</h2><ul class="lsteps">' +
      steps.map(function (s) { return "<li>" + U.esc(s) + "</li>"; }).join("") + "</ul></div>";
    window.scrollTo(0, 0);
    var items = v.querySelectorAll(".lsteps li"), i = 0;
    (function tick() {
      if (tok !== A.loaderTok) return;
      if (i > 0) { items[i - 1].classList.remove("on"); items[i - 1].classList.add("done"); }
      if (i < items.length) { items[i].classList.add("on"); i++; setTimeout(tick, 560); }
      else setTimeout(function () { if (tok === A.loaderTok) done(); }, 420);
    })();
  };

  /* ---------- chizish ---------- */
  function errorCard() {
    return '<section class="card empty"><span class="tile warn">' + U.icon("alert", 26) + '</span><h3 class="h3">Kutilmagan xatolik</h3>' +
      '<p>Sahifani yangilang yoki bosh sahifaga qayting.</p><button class="btn block" style="margin-top:16px" data-act="go" data-to="/" data-replace="1">Bosh sahifa</button></section>';
  }

  function render(opts) {
    opts = opts || {};
    var keep = !!opts.keep;
    var path = (location.hash.slice(1) || "/").split("?")[0];
    var route = null, params = [];
    for (var i = 0; i < ROUTES.length; i++) {
      var m = path.match(ROUTES[i].re);
      if (m) { route = ROUTES[i]; params = m.slice(1); break; }
    }
    if (!route) { A.go("/", { replace: true }); return; }
    var st = A.state;
    if (!st.onboarded && route.fn !== "welcome" && route.fn !== "resume") { A.go("/welcome", { replace: true }); return; }
    if (st.onboarded && route.fn === "welcome") { A.go("/", { replace: true }); return; }
    if (route.fn !== "resume") A.rs = null;
    if (!keep) A.loaderTok++;

    var out;
    try { out = A.screens[route.fn]({ params: params, entering: !keep }); }
    catch (err) { if (window.console) console.error(err); out = { html: errorCard() }; }
    if (out.redirect) { A.go(out.redirect, { replace: true }); return; }

    A.route = { path: path, route: route, params: params, back: out.back || "/" };
    var view = $("#view"), y = window.scrollY;
    view.classList.toggle("no-anim", keep);
    view.innerHTML = out.html;

    // yuqori panel
    var tb = $("#topbar"), showBar = !route.tab && !route.bare;
    if (showBar) {
      var nativeBack = T.hasBack();
      tb.innerHTML = (nativeBack ? "<span></span>" : '<button class="iconbtn" data-act="back" aria-label="Orqaga">' + U.icon("arrowLeft", 22) + "</button>") +
        '<div class="ttl">' + U.esc(out.title || "") + "</div><span></span>";
    }
    tb.hidden = !showBar;
    T.setBack(showBar ? goBack : null);

    // pastki menyu
    var tab = $("#tabbar");
    tab.hidden = !route.tab;
    document.body.classList.toggle("has-tabbar", !!route.tab);
    each(document.querySelectorAll("#tabbar .tab"), function (b) {
      if (route.tab && b.getAttribute("data-tab") === route.tab) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });

    A.setDock(out.dock || "");
    if (keep) window.scrollTo(0, y); else window.scrollTo(0, 0);
    U.animateIn(view);
    if (out.after) out.after(view);
  }

  /* ---------- umumiy harakatlar ---------- */
  var ACT = (A.actions = A.actions || {});
  ACT.go = function (el) { A.go(el.dataset.to, { replace: el.dataset.replace === "1" }); };
  ACT.back = goBack;
  ACT.start = function () { A.go("/resume"); };
  ACT.demo = function () { A.loadDemo(); T.haptic("success"); A.go("/", { replace: true }); };
  ACT.reset = function () {
    T.confirm("Barcha ma'lumotlar o'chiriladi. Davom etasizmi?", function (ok) {
      if (!ok) return;
      A.reset();
      T.haptic("success");
      A.go("/welcome", { replace: true });
    });
  };
  ACT["open-link"] = function (el) { T.open(el.getAttribute("data-url") || el.getAttribute("href")); };

  function onClick(e) {
    var el = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
    if (!el) return;
    var fn = A.actions[el.getAttribute("data-act")];
    if (!fn) return;
    e.preventDefault();
    fn(el, e);
  }
  function onInput(e) {
    var t = e.target, f = t && t.getAttribute ? t.getAttribute("data-field") : null;
    if (!f) return;
    A.draft[f] = t.value;
    var cb = A.onInput[f];
    if (cb) cb(t.value, t);
  }

  /* ---------- ishga tushirish ---------- */
  function boot() {
    T.init();
    T.applyTheme();
    if (/[?&]demo=1/.test(location.search)) {
      A.loadDemo();
      try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {}
    }
    A.stack = [location.hash || "#/"];
    $("#tabbar").innerHTML = '<div class="tabs">' + TABS.map(function (t) {
      return '<button class="tab" data-act="go" data-to="' + t.to + '" data-replace="1" data-tab="' + t.k + '">' + U.icon(t.ic, 22) + "<span>" + t.t + "</span></button>";
    }).join("") + "</div>";
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    document.addEventListener("input", onInput);
    render();
  }
  boot();
})();
