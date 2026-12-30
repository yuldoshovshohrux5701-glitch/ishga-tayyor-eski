/* ==========================================================================
   Ishga Tayyor — ekranlar va ularning harakatlari.
   Har bir ekran { html, dock, after, title, back, bare, redirect } qaytaradi.
   ========================================================================== */
(function () {
  "use strict";
  var A = window.App, D = A.data, E = A.engine, U = A.ui, T = A.tg;
  var esc = U.esc, icon = U.icon, rich = U.rich;
  var S = (A.screens = {});
  var ACT = (A.actions = A.actions || {});
  A.onInput = A.onInput || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- umumiy bo'laklar ---------- */
  function sec(title, right) {
    return '<div class="sec"><h2 class="h2">' + title + "</h2>" + (right || "") + "</div>";
  }
  function skillName(id) { return D.skill(id).name; }
  function statusChip(js) {
    if (js && js.status === "verified") return '<span class="chip ok">' + icon("check", 14) + " Tasdiqlangan</span>";
    if (js && js.status === "review") return '<span class="chip warn">Ko\'rib chiqilmoqda</span>';
    return '<span class="chip">Ochiq</span>';
  }
  function emptyCard(ic, title, text, cta) {
    return '<section class="card empty rise" style="--i:1"><span class="tile brand">' + icon(ic, 26) + "</span><h3 class=\"h3\">" + title +
      "</h3><p>" + text + "</p>" + (cta || "") + "</section>";
  }
  function nearestLevel(y) {
    if (y == null || y <= 0.25) return 0;
    if (y < 0.75) return 0.5;
    if (y < 1.5) return 1;
    return 2;
  }

  /* ======================================================================
     XUSH KELIBSIZ
     ====================================================================== */
  function pathArt() {
    return '<svg class="path-art" viewBox="0 0 320 160" role="img" aria-label="Rezyumedan ishgacha yo\'l">' +
      '<path d="M36 112C84 112 106 78 160 78" fill="none" stroke="#c8f560" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M160 78C214 78 238 36 284 36" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 9"/>' +
      '<circle cx="36" cy="112" r="17" fill="#c8f560"/>' +
      '<path d="m29 112.5 5 5 9.5-10.5" fill="none" stroke="#18230a" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="160" cy="78" r="27" fill="rgba(255,255,255,.14)"/><circle cx="160" cy="78" r="17" fill="#fff"/><circle cx="160" cy="78" r="6.5" fill="#3355ff"/>' +
      '<circle cx="284" cy="36" r="17" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.75)" stroke-width="2.4"/>' +
      '<path d="M278 45V27M278 28h12l-3 5 3 5h-12" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="36" y="150" text-anchor="middle">Rezyume</text><text x="160" y="124" text-anchor="middle">O\'sish</text><text x="284" y="74" text-anchor="middle">Ish</text></svg>';
  }

  S.welcome = function () {
    var steps = [
      ["file", "Rezyume", "Yuklang yoki savollarga javob bering"],
      ["target", "Vakansiya", "E'lonni yuboring, moslikni ko'ring"],
      ["route", "O'sish rejasi", "Kamchiliklarni topshiriq bilan yoping"],
      ["shield", "Tasdiqlangan tajriba", "Bajargan ishlaringiz profilda qoladi"]
    ];
    return {
      bare: true,
      html: '<section class="welcome">' +
        '<div class="hero hero-welcome rise">' +
        '<span class="chip lime">' + icon("code", 14) + " Dasturchilar uchun · beta</span>" +
        '<h1 class="h1">Ishga tayyor bo\'ling</h1>' +
        '<p class="hero-sub">Rezyumeni vakansiya bilan solishtiramiz, yetishmayotganini topshiriqlar bilan o\'rgatamiz va tayyor bo\'lganingizda ish beruvchiga tavsiya qilamiz.</p>' +
        pathArt() + "</div>" +
        '<ol class="steps">' + steps.map(function (s, i) {
          return '<li class="rise" style="--i:' + (i + 1) + '"><span class="tile">' + icon(s[0], 22) + "</span><div><b>" + s[1] + "</b><span>" + s[2] + "</span></div></li>";
        }).join("") + "</ol></section>",
      dock: '<div class="dock-in stack"><button class="btn block" data-act="start">Boshlash ' + icon("arrowRight") +
        '</button><button class="btn ghost block" data-act="demo">Namunani ko\'rish</button></div>'
    };
  };

  /* ======================================================================
     BOSH SAHIFA
     ====================================================================== */
  function jobMini(j) {
    return '<button class="card minijob" data-act="go" data-to="/job/' + j.id + '">' +
      '<span class="logo" style="--c1:' + j.c1 + ";--c2:" + j.c2 + '">' + j.initial + "</span>" +
      "<b>" + esc(j.title) + '</b><span class="muted small">' + esc(j.company) + " · " + j.hours + " soat</span>" +
      statusChip(A.state.jobs[j.id]) + "</button>";
  }

  S.home = function (ctx) {
    var st = A.state, ev = E.evaluate(st), who = A.me(), h = "";
    h += '<div class="greet rise"><div><p class="muted small">Xush kelibsiz</p><h1 class="h1">Salom, ' + esc(who.first) + "</h1></div>" +
      '<button class="avatar-btn" data-act="go" data-to="/me" aria-label="Profil">' + U.avatar(who, 46) + "</button></div>";

    if (ev) {
      h += '<section class="hero rise" style="--i:1"><div class="row between"><div class="grow">' +
        '<span class="eyebrow">Maqsad vakansiya</span><h2 class="h2 hero-title">' + esc(st.target.title) + "</h2>" +
        '<p class="hero-sub">' + (ev.ready ? "Majburiy ko'nikmalar tayyor" : ev.missing.length + " ta ko'nikma yetishmayapti") + "</p></div>" +
        U.ring(ev.score, { size: 106, stroke: 9, sub: "tayyorlik", animate: ctx.entering }) + "</div>" +
        '<button class="btn lime block" data-act="go" data-to="/plan">' + (ev.ready ? "Tavsiyaga o'tish" : "Rejani davom ettirish") + " " + icon("arrowRight") + "</button></section>";
    } else {
      h += '<section class="hero rise" style="--i:1"><span class="eyebrow">Birinchi qadam</span><h2 class="h2 hero-title">Vakansiyani yuboring</h2>' +
        '<p class="hero-sub">Ish e\'lonining matnini joylashtiring: mos kelish darajangizni va yetishmayotgan ko\'nikmalarni ko\'rsatamiz.</p>' +
        '<button class="btn lime block" data-act="go" data-to="/analyze">' + icon("sparkles") + " Vakansiya tahlili</button></section>";
    }

    var nt = ev ? E.nextTask(st) : null;
    if (nt) {
      h += '<div class="rise" style="--i:2">' + sec("Keyingi topshiriq") +
        '<button class="card next" data-act="go" data-to="/task/' + nt.task.id + '">' +
        '<span class="tile brand">' + icon(nt.task.type === "link" ? "link" : "code", 22) + "</span>" +
        '<span class="grow"><b>' + esc(nt.task.title) + '</b><span class="muted small">' + esc(nt.stage.skill.name) + " · ~" + nt.task.mins + " daqiqa</span></span>" +
        icon("chevron", 20) + "</button></div>";
    } else if (ev && ev.ready) {
      h += '<div class="rise" style="--i:2">' + sec("Siz tayyorsiz") +
        '<div class="card"><div class="row"><span class="tile lime">' + icon("shield", 22) + '</span><p class="muted grow">Majburiy ko\'nikmalarning hammasi tasdiqlangan. Profilingizni ish beruvchilarga tavsiya qilishingiz mumkin.</p></div></div></div>';
    }

    var doneN = Object.keys(st.done).length + E.verifiedJobs(st);
    var closed = ev ? ev.stages.filter(function (s) { return s.verified; }).length : 0;
    var stats = [
      [doneN, "topshiriq"],
      [ev ? closed + "/" + ev.stages.length : "–", "ko'nikma"],
      [E.streak(st), "kun ketma-ket"]
    ];
    h += '<div class="stats rise" style="--i:3">' + stats.map(function (x) {
      return '<div class="stat"><b>' + x[0] + "</b><span>" + x[1] + "</span></div>";
    }).join("") + "</div>";

    h += '<div class="rise" style="--i:4">' + sec("Real topshiriqlar", '<button class="link" data-act="go" data-to="/jobs" data-replace="1">Barchasi</button>') +
      '<div class="hscroll">' + D.JOBS.map(jobMini).join("") + "</div></div>";

    return { html: h };
  };

  /* ======================================================================
     VAKANSIYA TAHLILI
     ====================================================================== */
  S.analyze = function () {
    var st = A.state, v = A.draft.vac || "";
    if (!st.resume) {
      return {
        title: "Vakansiya tahlili", back: "/",
        html: emptyCard("file", "Avval rezyume kerak", "Vakansiya bilan solishtirish uchun rezyumeingiz bo'lishi kerak.",
          '<button class="btn block" style="margin-top:16px" data-act="go" data-to="/resume">Rezyume yaratish</button>')
      };
    }
    var ok = v.trim().length >= 30;
    return {
      title: "Vakansiya tahlili", back: "/",
      html: '<div class="rise"><h1 class="h1">Qaysi ishga kirmoqchisiz?</h1>' +
        '<p class="muted" style="margin-top:8px">Ish e\'lonining matnini nusxalab joylashtiring. Talablarni rezyumeingiz bilan solishtiramiz.</p></div>' +
        '<div class="field rise" style="--i:1;margin-top:18px"><label for="vac">Vakansiya matni</label>' +
        '<textarea id="vac" rows="11" data-field="vac" placeholder="Masalan:&#10;Junior Python dasturchi&#10;Talablar:&#10;- Python, SQL, Git&#10;- Tajriba: 1 yil">' + esc(v) + "</textarea>" +
        '<div class="field-foot"><button class="link" data-act="sample-vac">Namuna vakansiyani qo\'yish</button><span class="hint small" id="vac-n">' + v.length + " belgi</span></div></div>" +
        '<div class="card flat rise" style="--i:2;margin-top:16px"><div class="row"><span class="tile brand">' + icon("info", 20) +
        '</span><p class="muted small grow">Tahlil bir necha soniya oladi. Natijada moslik darajasi va yetishmayotgan ko\'nikmalar ko\'rsatiladi.</p></div></div>',
      dock: '<div class="dock-in"><button id="run" class="btn block" data-act="analyze-run"' + (ok ? "" : " disabled") + ">" + icon("sparkles") + " Tahlil qilish</button></div>",
      after: function () {
        A.onInput.vac = function (val) {
          var n = $("#vac-n"), b = $("#run");
          if (n) n.textContent = val.length + " belgi";
          if (b) b.disabled = val.trim().length < 30;
        };
      }
    };
  };

  ACT["sample-vac"] = function () {
    A.draft.vac = D.SAMPLE_VACANCY;
    A.rerender();
    T.haptic("light");
  };
  ACT["analyze-run"] = function () {
    var res = E.analyze(A.draft.vac || "");
    if (!res.items.length) {
      U.toast("Texnik talablar topilmadi. Matnni to'liqroq joylang.");
      T.haptic("error");
      return;
    }
    A.last = res;
    A.loader("Vakansiya tahlil qilinmoqda",
      ["Matn o'qilmoqda", "Talablar ajratilmoqda", "Rezyume bilan solishtirilmoqda", "Yetishmayotgan ko'nikmalar aniqlanmoqda"],
      function () { A.go("/result"); });
  };

  /* ======================================================================
     TAHLIL NATIJASI
     ====================================================================== */
  S.result = function (ctx) {
    var st = A.state, res = A.last || st.target;
    if (!res) return { redirect: "/analyze" };
    var ev = E.evaluate({ resume: st.resume, target: res, done: st.done, jobs: st.jobs });
    var vd = E.verdict(ev.score);
    var current = !A.last && !!st.target;

    var have = ev.have.map(function (it) {
      return '<span class="chip ok">' + icon("check", 14) + " " + esc(skillName(it.id)) + "</span>";
    }).join("");
    var gaps = ev.missing.map(function (it) {
      var k = D.KB[it.id];
      return '<div class="gap"><span class="tile warn">' + icon("alert", 20) + '</span><div class="grow"><b>' + esc(skillName(it.id)) +
        "</b><span>~" + (k ? k.hours : 12) + ' soat o\'rganish</span></div><span class="chip ' + (it.w >= 2 ? "warn" : "") + '">' +
        (it.w >= 2 ? "Majburiy" : "Afzallik") + "</span></div>";
    }).join("");

    var exp = "";
    if (res.years != null) {
      var lv = null;
      D.LEVELS.forEach(function (l) { if (st.resume && l.v === st.resume.years) lv = l; });
      exp = '<div class="card flat rise" style="--i:4;margin-top:16px"><div class="kv"><span>Talab qilingan tajriba</span><b>' + res.years + ' yil</b></div>' +
        '<div class="kv"><span>Sizda</span><b>' + esc(lv ? lv.t : "–") + "</b></div>" +
        '<p class="hint small" style="margin-top:6px">Tajribani tasdiqlangan topshiriqlar bilan to\'ldirish mumkin.</p></div>';
    }

    var cta = ev.missing.length ? "O'sish rejasini tuzish" : "Tayyorlikka o'tish";
    return {
      title: "Tahlil natijasi", back: current ? "/" : "/analyze",
      html: '<section class="card score-card rise"><div class="row">' +
        U.ring(ev.score, { size: 110, stroke: 10, cls: "surf", sub: "moslik", animate: ctx.entering }) +
        '<div class="grow"><span class="chip ' + vd.cls + '">' + vd.t + '</span><h2 class="h2">' + esc(res.title) + "</h2></div></div></section>" +
        '<div class="rise" style="--i:1">' + sec("Sizda bor", '<span class="count">' + ev.have.length + "</span>") +
        (have ? '<div class="chips">' + have + "</div>" : '<p class="muted">Bu vakansiya talablaridan hech biri rezyumeingizda topilmadi.</p>') + "</div>" +
        (ev.missing.length ? '<div class="rise" style="--i:2">' + sec("Yetishmayapti", '<span class="count">' + ev.missing.length + "</span>") + '<div class="gaps">' + gaps + "</div></div>" : "") +
        exp,
      dock: '<div class="dock-in stack"><button class="btn block" data-act="make-plan">' + cta + " " + icon("arrowRight") + "</button>" +
        '<button class="btn ghost block" data-act="go" data-to="/analyze">Boshqa vakansiya</button></div>'
    };
  };

  ACT["make-plan"] = function () {
    if (A.last) { A.state.target = A.last; A.save(); A.last = null; }
    T.haptic("success");
    A.go("/plan", { replace: true });
  };

  /* ======================================================================
     O'SISH REJASI
     ====================================================================== */
  function firstActiveIndex(ev) {
    for (var i = 0; i < ev.stages.length; i++) { if (!ev.stages[i].verified) return i; }
    return -1;
  }
  function isOpen(ev, i) {
    var s = ev.stages[i];
    return A.open[s.id] === undefined ? i === firstActiveIndex(ev) : !!A.open[s.id];
  }
  function resHtml(r) {
    return '<a class="res" href="' + esc(r.u) + '" target="_blank" rel="noopener" data-act="open-link" data-url="' + esc(r.u) + '">' +
      '<span class="tile">' + icon("book", 20) + '</span><div class="grow"><b>' + esc(r.t) + "</b><span>" + esc(r.k) + " · " + esc(r.l) + "</span></div>" +
      icon("external", 18) + "</a>";
  }
  function tkHtml(t) {
    return '<button class="tk' + (t.done ? " done" : "") + '" data-act="go" data-to="/task/' + t.id + '">' +
      '<span class="dot">' + icon("check", 14) + '</span><span class="grow"><b>' + esc(t.title) + "</b><span>" +
      (t.type === "link" ? "Havola" : t.type === "code" ? "Kod" : "Javob") + " · ~" + t.mins + " daqiqa</span></span>" + icon("chevron", 18) + "</button>";
  }
  function stageHtml(ev, i) {
    var s = ev.stages[i], open = isOpen(ev, i);
    var state = s.verified ? "done" : (i === firstActiveIndex(ev) ? "active" : "todo");
    var sub = s.verified ? (s.viaJob ? "Real topshiriq orqali tasdiqlangan" : "Tasdiqlandi") : s.doneCount + "/" + s.tasks.length + " topshiriq · ~" + s.hours + " soat";
    var chip = s.verified ? '<span class="chip ok">Tayyor</span>' : '<span class="chip ' + (s.must ? "warn" : "") + '">' + (s.must ? "Majburiy" : "Afzallik") + "</span>";
    var body = open
      ? '<div class="stage-body"><p>' + esc(s.why) + "</p><h4>Qayerda o'rganish</h4>" + s.resources.map(resHtml).join("") +
        "<h4>Topshiriqlar</h4>" + s.tasks.map(tkHtml).join("") + "</div>"
      : "";
    return '<article class="stage ' + state + (open ? " open" : "") + ' rise" style="--i:' + Math.min(i + 2, 8) + '">' +
      '<span class="node">' + (s.verified ? icon("check", 18) : i + 1) + "</span>" +
      '<div class="card stage-card"><button class="stage-head" data-act="toggle-stage" data-id="' + s.id + '" aria-expanded="' + open + '">' +
      '<span class="grow"><b>' + esc(s.skill.name) + "</b><span>" + sub + "</span></span>" + chip + icon("chevron", 20) + "</button>" + body + "</div></article>";
  }
  function finalStage(ev) {
    var st = A.state, inner;
    if (st.recommended) {
      inner = '<div class="row"><span class="tile lime">' + icon("shield", 22) + '</span><div class="grow"><b>Tavsiya ro\'yxatida</b><p class="muted small">Profilingiz ish beruvchilarga ko\'rsatishga tayyor.</p></div></div>';
    } else if (ev.ready) {
      inner = '<div class="row"><span class="tile lime">' + icon("shield", 22) + '</span><div class="grow"><b>Siz tayyorsiz!</b><p class="muted small">Majburiy ko\'nikmalar tasdiqlandi. Tavsiyaga qo\'shilishingiz mumkin.</p></div></div>' +
        '<button class="btn lime block" style="margin-top:14px" data-act="recommend">Tavsiya ro\'yxatiga qo\'shilish</button>';
    } else {
      inner = '<div class="row"><span class="tile">' + icon("lock", 22) + '</span><div class="grow"><b>Ish beruvchiga tavsiya</b><p class="muted small">Majburiy ko\'nikmalar tasdiqlangach ochiladi. Qoldi: ' + ev.missingMust.length + " ta.</p></div></div>";
    }
    return '<article class="stage final ' + (ev.ready ? "ready" : "") + ' rise" style="--i:8"><span class="node">' + icon(ev.ready ? "check" : "lock", 16) +
      '</span><div class="card">' + inner + "</div></article>";
  }

  S.plan = function (ctx) {
    var st = A.state, ev = E.evaluate(st);
    if (!ev) {
      return {
        html: '<h1 class="h1 rise">O\'sish rejasi</h1>' + emptyCard("route", "Reja hali yo'q",
          "Vakansiya yuboring: yetishmayotgan ko'nikmalar uchun bosqichma-bosqich reja tuzamiz.",
          '<button class="btn block" style="margin-top:16px" data-act="go" data-to="/analyze">' + icon("sparkles") + " Vakansiya tahlili</button>")
      };
    }
    var taskPct = ev.allTasks ? Math.round(100 * ev.doneTasks / ev.allTasks) : 100;
    var closed = ev.stages.filter(function (s) { return s.verified; }).length;
    var skillPct = ev.stages.length ? Math.round(100 * closed / ev.stages.length) : 100;
    var anim = ctx.entering;
    var h = '<div class="rise"><h1 class="h1">O\'sish rejasi</h1><p class="muted" style="margin-top:6px">' + esc(st.target.title) + "</p></div>" +
      '<section class="card plan-sum rise" style="--i:1;margin-top:16px"><div class="row">' +
      U.ring(ev.score, { size: 96, stroke: 9, cls: "surf", sub: "tayyorlik", animate: anim }) +
      '<div class="grow"><div class="row between small"><span class="muted">Topshiriqlar</span><b>' + ev.doneTasks + "/" + ev.allTasks + "</b></div>" + U.bar(taskPct, anim ? undefined : false) +
      '<div class="row between small" style="margin-top:12px"><span class="muted">Ko\'nikmalar</span><b>' + closed + "/" + ev.stages.length + "</b></div>" + U.bar(skillPct, anim ? undefined : false) +
      "</div></div></section>";
    if (!ev.stages.length) {
      h += emptyCard("check", "Rezyumeingiz hamma talabni qoplaydi", "Bu vakansiya uchun yetishmayotgan ko'nikma yo'q.");
    } else {
      h += '<div class="path">' + ev.stages.map(function (s, i) { return stageHtml(ev, i); }).join("") + finalStage(ev) + "</div>";
    }
    return { html: h };
  };

  ACT["toggle-stage"] = function (el) {
    var ev = E.evaluate(A.state), id = el.dataset.id, idx = -1;
    ev.stages.forEach(function (s, i) { if (s.id === id) idx = i; });
    A.open[id] = !isOpen(ev, idx);
    T.haptic("light");
    A.rerender();
  };
  ACT.recommend = function () {
    A.state.recommended = true;
    A.save();
    T.haptic("success");
    U.burst();
    U.toast("Profilingiz tavsiya ro'yxatiga qo'shildi");
    A.rerender();
  };
  ACT.unrecommend = function () {
    A.state.recommended = false;
    A.save();
    A.rerender();
  };

  /* ======================================================================
     TOPSHIRIQ
     ====================================================================== */
  function critItems(t, res) {
    return t.criteria.map(function (c, i) {
      var r = res && res[i];
      var cls = r ? (r.ok ? "ok" : "bad") : "";
      return '<li class="' + cls + '"><span class="mark">' + (r ? icon(r.ok ? "check" : "x", 14) : "") + "</span><span>" + rich(c.t) +
        (r && !r.ok && r.hint ? "<small>" + esc(r.hint) + "</small>" : "") + "</span></li>";
    }).join("");
  }
  function resultPanel(ok, gainHtml) {
    if (ok) {
      return '<section class="card result pass"><div class="row"><span class="tile ok">' + icon("shield", 22) + '</span><div class="grow"><h3 class="h3">Topshiriq tasdiqlandi</h3>' +
        '<p class="muted small">Natija profilingizdagi tasdiqlangan tajribaga qo\'shildi.</p></div></div>' + (gainHtml || "") + "</section>";
    }
    return '<section class="card result fail"><div class="row"><span class="tile warn">' + icon("alert", 22) + '</span><div class="grow"><h3 class="h3">Hali tayyor emas</h3>' +
      '<p class="muted small">Qizil belgilangan mezonlarni to\'ldirib, qayta yuboring. Har birining ostida maslahat bor.</p></div></div></section>';
  }
  function taskDock(id, done) {
    if (done) {
      var nt = E.nextTask(A.state);
      if (nt) {
        return '<div class="dock-in stack"><button class="btn block" data-act="go" data-to="/task/' + nt.task.id + '">Keyingi topshiriq ' + icon("arrowRight") +
          '</button><button class="btn ghost block" data-act="go" data-to="/plan">Rejaga qaytish</button></div>';
      }
      return '<div class="dock-in"><button class="btn block" data-act="go" data-to="/plan">Rejaga qaytish</button></div>';
    }
    var f = E.findTask(id), v = (A.draft["task:" + id] || "").trim();
    return '<div class="dock-in"><button id="checkbtn" class="btn block" data-act="check-task" data-id="' + id + '"' +
      (v.length >= (f.task.min || 10) ? "" : " disabled") + ">" + icon("check") + ' Tekshirish</button>' +
      '<p class="dock-cap">Namuna rejim: javob hozircha kalit so\'zlar bo\'yicha tekshiriladi</p></div>';
  }

  S.task = function (ctx) {
    var id = ctx.params[0], f = E.findTask(id);
    if (!f) return { redirect: "/plan" };
    var t = f.task, d = A.state.done[id], done = !!d;
    var val = done ? d.answer : (A.draft["task:" + id] || "");
    var ro = done ? " readonly" : "";
    var ph = t.ph || (t.type === "code" ? "Kodni shu yerga yozing…" : "Javobingizni yozing…");
    var field = t.type === "link"
      ? '<input id="ans" type="url" inputmode="url" autocapitalize="off" autocomplete="off" spellcheck="false" data-field="task:' + id + '" placeholder="' + esc(ph) + '" value="' + esc(val) + '"' + ro + ">"
      : '<textarea id="ans" class="' + (t.type === "code" ? "code" : "") + '" rows="' + (t.type === "code" ? 9 : 6) + '" spellcheck="false" autocapitalize="off" data-field="task:' + id + '" placeholder="' + esc(ph) + '"' + ro + ">" + esc(val) + "</textarea>";
    var typeLabel = t.type === "link" ? "Havola" : (t.type === "code" ? "Kod yozish" : "Matnli javob");
    var allOk = done ? t.criteria.map(function (c) { return { ok: true, hint: "" }; }) : null;
    return {
      title: "Topshiriq", back: "/plan",
      html: '<div class="task-head rise"><div class="chips"><span class="chip brand">' + esc(f.skill.name) + '</span><span class="chip">' + icon("clock", 14) + " ~" + t.mins +
        ' daqiqa</span><span class="chip">' + typeLabel + '</span></div><h1 class="h2" style="font-size:24px">' + esc(t.title) + "</h1></div>" +
        '<section class="card rise" style="--i:1;margin-top:14px"><h3 class="h3" style="margin-bottom:8px">Vazifa</h3><p class="brief">' + rich(t.brief) + "</p></section>" +
        '<section class="card rise" style="--i:2;margin-top:12px"><h3 class="h3">Tekshiruv mezonlari</h3><ul class="crit" id="crit">' + critItems(t, allOk) + "</ul></section>" +
        '<div class="field rise" style="--i:3;margin-top:16px"><label for="ans">Javobingiz</label>' + field + "</div>" +
        '<div id="cres">' + (done ? resultPanel(true) : "") + "</div>",
      dock: taskDock(id, done),
      after: function () {
        A.onInput["task:" + id] = function (val2) {
          var b = $("#checkbtn");
          if (b) b.disabled = val2.trim().length < (t.min || 10);
        };
      }
    };
  };

  ACT["check-task"] = function (el) {
    var id = el.dataset.id, f = E.findTask(id);
    if (!f) return;
    var ans = (A.draft["task:" + id] || "").trim();
    var btn = $("#checkbtn");
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Tekshirilmoqda…';
    setTimeout(function () {
      if (!$("#cres")) return; // foydalanuvchi ketib qolgan
      var r = E.check(f.task, ans);
      $("#crit").innerHTML = critItems(f.task, r.res);
      if (r.passed) {
        var before = E.evaluate(A.state);
        A.state.done[id] = { at: new Date().toISOString(), answer: ans };
        A.save();
        var after = E.evaluate(A.state);
        var gain = "";
        if (before && after && after.score !== before.score) {
          gain = '<span class="chip lime gain">Tayyorlik ' + before.score + "% → " + after.score + "%</span>";
        }
        var stg = after && after.stages.filter(function (s) { return s.id === f.skill.id; })[0];
        if (stg && stg.verified) gain += ' <span class="chip ok gain">' + icon("check", 14) + " " + esc(f.skill.name) + " tasdiqlandi</span>";
        $("#cres").innerHTML = resultPanel(true, gain);
        $("#ans").readOnly = true;
        A.setDock(taskDock(id, true));
        T.haptic("success");
        U.burst();
        $("#cres").scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        $("#cres").innerHTML = resultPanel(false);
        btn.disabled = false;
        btn.innerHTML = icon("refresh") + " Qayta tekshirish";
        T.haptic("error");
        $("#crit").scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 900);
  };

  /* ======================================================================
     REAL TOPSHIRIQLAR
     ====================================================================== */
  S.jobs = function () {
    var st = A.state;
    var list = D.JOBS.map(function (j, i) {
      var chips = '<span class="chip">' + icon("clock", 14) + " " + j.hours + ' soat</span><span class="chip">' + esc(j.level) + "</span>" +
        j.skills.map(function (id) { return '<span class="chip brand">' + esc(skillName(id)) + "</span>"; }).join("") + statusChip(st.jobs[j.id]);
      return '<button class="card job rise" style="--i:' + (i + 2) + '" data-act="go" data-to="/job/' + j.id + '"><div class="row">' +
        '<span class="logo" style="--c1:' + j.c1 + ";--c2:" + j.c2 + '">' + j.initial + '</span><div class="grow"><b>' + esc(j.title) +
        '</b><span class="muted small">' + esc(j.company) + '</span></div></div><div class="chips">' + chips + "</div></button>";
    }).join("");
    return {
      html: '<div class="rise"><h1 class="h1">Real topshiriqlar</h1><p class="muted" style="margin-top:8px">Kompaniyalar bergan kichik vazifalar. Bajargan ishingiz profilingizda tasdiqlangan tajriba bo\'lib turadi.</p></div>' +
        '<div class="notice rise" style="--i:1;margin-top:16px"><span>' + icon("info", 18) + "</span><p>Hozircha bular namuna kompaniyalar. Haqiqiy hamkorlar keyingi bosqichda qo'shiladi.</p></div>" + list
    };
  };

  S.job = function (ctx) {
    var j = D.job(ctx.params[0]);
    if (!j) return { redirect: "/jobs" };
    var js = A.state.jobs[j.id];
    var val = A.draft["job:" + j.id] || "";
    var status = "", field = "", dock;
    if (js && js.status === "verified") {
      status = '<section class="card result pass rise" style="--i:3;margin-top:14px"><div class="row"><span class="tile ok">' + icon("shield", 22) + '</span><div class="grow"><h3 class="h3">Tasdiqlangan tajriba</h3>' +
        '<p class="muted small">Kompaniya ishingizni qabul qildi. ' + esc(j.skills.map(skillName).join(", ")) + " ko'nikmasi tasdiqlandi.</p></div></div></section>";
      dock = '<div class="dock-in"><button class="btn block" data-act="go" data-to="/jobs" data-replace="1">Barcha topshiriqlar</button></div>';
    } else if (js) {
      status = '<section class="card result fail rise" style="--i:3;margin-top:14px"><div class="row"><span class="tile warn">' + icon("clock", 22) + '</span><div class="grow"><h3 class="h3">Kompaniya ko\'rib chiqmoqda</h3>' +
        '<p class="muted small">Yuborilgan havola: ' + esc(js.link) + "</p></div></div>" +
        '<p class="hint small" style="margin-top:10px">Namuna rejim: kompaniya tomoni hali ulanmagan, shuning uchun natija o\'z-o\'zidan kelmaydi.</p></section>';
      dock = '<div class="dock-in"><button class="btn block" data-act="go" data-to="/jobs" data-replace="1">Barcha topshiriqlar</button></div>';
    } else {
      field = '<div class="field rise" style="--i:3;margin-top:16px"><label for="jl">Natija havolasi</label>' +
        '<input id="jl" type="url" inputmode="url" autocapitalize="off" autocomplete="off" spellcheck="false" data-field="job:' + j.id + '" placeholder="https://github.com/foydalanuvchi/loyiha" value="' + esc(val) + '"></div>';
      dock = '<div class="dock-in"><button id="jobbtn" class="btn block" data-act="submit-job" data-id="' + j.id + '"' + (D.util.repoUrl(val) ? "" : " disabled") + ">" + icon("send") + " Yuborish</button></div>";
    }
    return {
      title: "Real topshiriq", back: "/jobs",
      html: '<div class="row rise"><span class="logo" style="--c1:' + j.c1 + ";--c2:" + j.c2 + '">' + j.initial + '</span><div class="grow"><b>' + esc(j.company) +
        '</b><div class="chips" style="margin-top:4px"><span class="chip warn">Namuna kompaniya</span></div></div></div>' +
        '<h1 class="h2 rise" style="--i:1;font-size:24px;margin-top:16px">' + esc(j.title) + "</h1>" +
        '<div class="chips rise" style="--i:1;margin-top:12px"><span class="chip">' + icon("clock", 14) + " " + j.hours + ' soat</span><span class="chip">' + esc(j.level) + "</span>" +
        j.skills.map(function (id) { return '<span class="chip brand">' + esc(skillName(id)) + "</span>"; }).join("") + "</div>" +
        '<section class="card rise" style="--i:2;margin-top:16px"><h3 class="h3" style="margin-bottom:8px">Vazifa</h3><p class="brief">' + esc(j.brief) + "</p>" +
        '<h3 class="h3" style="margin:16px 0 4px">Topshirish kerak</h3><ul class="deliver">' + j.deliver.map(function (x) { return "<li>" + icon("check", 18) + "<span>" + esc(x) + "</span></li>"; }).join("") + "</ul></section>" +
        status + field,
      dock: dock,
      after: function () {
        A.onInput["job:" + j.id] = function (v) {
          var b = $("#jobbtn");
          if (b) b.disabled = !D.util.repoUrl(v);
        };
      }
    };
  };

  ACT["submit-job"] = function (el) {
    var id = el.dataset.id, link = (A.draft["job:" + id] || "").trim();
    if (!D.util.repoUrl(link)) { U.toast("To'g'ri GitHub havolasini kiriting"); T.haptic("error"); return; }
    A.state.jobs[id] = { status: "review", at: new Date().toISOString(), link: link };
    A.save();
    T.haptic("success");
    U.toast("Yuborildi. Kompaniya ko'rib chiqadi.");
    A.rerender();
  };

  /* ======================================================================
     PROFIL
     ====================================================================== */
  S.me = function (ctx) {
    var st = A.state, ev = E.evaluate(st), who = A.me(), hist = E.history(st), r = st.resume;
    var track = null, lv = null;
    D.TRACKS.forEach(function (t) { if (r && t.id === r.track) track = t; });
    D.LEVELS.forEach(function (l) { if (r && l.v === r.years) lv = l; });

    var h = '<section class="prof rise">' + U.avatar(who, 84) + '<h1 class="h1">' + esc(who.name) + '</h1><div class="chips">' +
      (who.username ? '<span class="chip">@' + esc(who.username) + "</span>" : "") +
      (track ? '<span class="chip brand">' + esc(track.name) + "</span>" : "") +
      (lv ? '<span class="chip">' + esc(lv.t) + "</span>" : "") + "</div></section>";

    if (!ev) {
      h += '<section class="card rise" style="--i:1;margin-top:18px"><div class="row"><span class="tile brand">' + icon("target", 22) +
        '</span><div class="grow"><b>Tayyorlik hisoblanmagan</b><p class="muted small">Vakansiya yuboring, darajangizni hisoblaymiz.</p></div></div>' +
        '<button class="btn block" style="margin-top:14px" data-act="go" data-to="/analyze">Vakansiya yuborish</button></section>';
    } else {
      var reco;
      if (st.recommended) {
        reco = '<div class="row between" style="margin-top:14px"><span class="chip ok">' + icon("check", 14) + ' Tavsiya ro\'yxatida</span><button class="link" data-act="unrecommend">Bekor qilish</button></div>' +
          '<p class="hint small" style="margin-top:6px">Ish beruvchi tomoni keyingi bosqichda ulanadi.</p>';
      } else if (ev.ready) {
        reco = '<button class="btn lime block" style="margin-top:14px" data-act="recommend">Tavsiya ro\'yxatiga qo\'shilish</button>';
      } else {
        reco = '<button class="btn soft block" style="margin-top:14px" data-act="go" data-to="/plan" data-replace="1">Rejani davom ettirish</button>';
      }
      h += '<section class="card rise" style="--i:1;margin-top:18px"><div class="row">' +
        U.ring(ev.score, { size: 84, stroke: 8, cls: "surf", animate: ctx.entering }) +
        '<div class="grow"><b>' + esc(st.target.title) + '</b><p class="muted small" style="margin-top:2px">' +
        (ev.ready ? "Majburiy ko'nikmalar tayyor" : "Yana " + ev.missingMust.length + " ta majburiy ko'nikma qoldi") + "</p></div></div>" + reco + "</section>";
    }

    h += '<div class="rise" style="--i:2">' + sec("Tasdiqlangan tajriba", hist.length ? '<span class="count">' + hist.length + "</span>" : "");
    if (hist.length) {
      h += '<section class="card"><ul class="xp">' + hist.map(function (x) {
        return '<li><span class="tile ' + (x.kind === "job" ? "lime" : "ok") + '">' + icon(x.kind === "job" ? "briefcase" : "shield", 20) + '</span><div class="grow"><b>' + esc(x.title) +
          "</b><span>" + (x.kind === "job" ? "Real topshiriq · " : "Amaliy topshiriq · ") + esc(x.sub) + " · " + U.fmtDate(x.at) + '</span></div><span class="chip ok">' + icon("check", 14) + "</span></li>";
      }).join("") + "</ul></section>";
    } else {
      h += '<section class="card flat"><p class="muted">Hali topshiriq bajarilmagan. Birinchi topshiriqni bajaring: u shu yerda tasdiqlangan tajriba bo\'lib turadi.</p></section>';
    }
    h += "</div>";

    var verified = ev ? ev.stages.filter(function (s) { return s.verified; }).map(function (s) { return s.id; }) : [];
    var missing = ev ? ev.missing.map(function (i) { return i.id; }) : [];
    var own = r ? r.skills : [];
    var chips = verified.map(function (id) { return '<span class="chip ok">' + icon("check", 14) + " " + esc(skillName(id)) + "</span>"; }).join("") +
      own.map(function (id) { return '<span class="chip brand">' + esc(skillName(id)) + "</span>"; }).join("") +
      missing.map(function (id) { return '<span class="chip outline">' + esc(skillName(id)) + "</span>"; }).join("");
    if (chips) {
      h += '<div class="rise" style="--i:3">' + sec("Ko'nikmalar") + '<div class="chips">' + chips + "</div>" +
        '<p class="hint xs" style="margin-top:10px">Yashil — tasdiqlangan · ko\'k — rezyumeda · punktir — hali yetishmayapti</p></div>';
    }

    h += '<section class="card rows rise" style="--i:4;margin-top:24px">' +
      '<button class="rowitem" data-act="go" data-to="/resume"><span class="tile">' + icon("file", 20) + '</span><span class="grow"><b>Rezyume</b><span>' + (r ? r.skills.length + " ta ko'nikma · tahrirlash" : "Yaratilmagan") + "</span></span>" + icon("chevron", 18) + "</button>" +
      '<button class="rowitem" data-act="go" data-to="/analyze"><span class="tile">' + icon("target", 20) + '</span><span class="grow"><b>Vakansiyani almashtirish</b><span>Yangi e\'lonni tahlil qilish</span></span>' + icon("chevron", 18) + "</button>" +
      '<button class="rowitem danger" data-act="reset"><span class="tile">' + icon("trash", 20) + '</span><span class="grow"><b>Ma\'lumotlarni tozalash</b><span>Barcha natijalar o\'chiriladi</span></span></button></section>' +
      '<p class="foot-note">' + esc(D.APP.name) + " " + D.APP.version + " · namuna rejim. Ma'lumotlar faqat shu qurilmada saqlanadi.</p>";
    return { html: h };
  };

  /* ======================================================================
     REZYUME: tanlov -> (matn | savol-javob) -> tekshiruv
     ====================================================================== */
  var TRACK_BY = {};
  D.TRACKS.forEach(function (t) { TRACK_BY[t.id] = t; });

  function rsInit(mode) {
    var r = A.state.resume, u = T.user();
    A.rs = {
      mode: mode, step: 0, log: [], busy: false, typing: false, sel: null,
      name: r ? r.name : (u ? u.first : ""), track: r ? r.track : "", years: r ? r.years : null,
      skills: r ? r.skills.slice() : [], about: r ? r.about : "", source: r ? r.source : "", text: r ? (r.text || "") : ""
    };
    A.draft["rs.name"] = A.rs.name;
    A.draft["rs.about"] = A.rs.about;
    A.draft["rs.paste"] = "";
    A.draft.chat = "";
  }

  var CHAT = [
    { key: "name", kind: "text", ph: "Ismingiz", ask: function () { return "Salom! Men rezyumeingizni birga tuzaman. Avval tanishib olaylik: ismingiz nima?"; } },
    { key: "track", kind: "single", ask: function (rs) { return rs.name + ", qaysi yo'nalishda ishlamoqchisiz?"; },
      opts: function () { return D.TRACKS.map(function (t) { return { v: t.id, t: t.name }; }); } },
    { key: "skills", kind: "multi", ask: function () { return "Qaysi texnologiyalarni bilasiz? Bir nechtasini tanlashingiz mumkin."; },
      opts: function (rs) { return (TRACK_BY[rs.track] || TRACK_BY.backend).skills.map(function (id) { return { v: id, t: skillName(id) }; }); } },
    { key: "years", kind: "single", ask: function () { return "Qancha amaliy tajribangiz bor? O'quv va shaxsiy loyihalar ham hisobga olinadi."; },
      opts: function () { return D.LEVELS.map(function (l) { return { v: l.v, t: l.t }; }); } },
    { key: "about", kind: "text", optional: true, long: true, ph: "Masalan: 3-kurs talabasiman, Telegram bot yozganman…",
      ask: function () { return "Oxirgi savol: qilgan loyihalaringiz yoki o'qigan joyingiz haqida qisqacha yozing. Xohlamasangiz, o'tkazib yuboring."; } }
  ];

  function chatHtml() {
    var rs = A.rs;
    return rs.log.map(function (m) { return '<div class="msg ' + m.who + '">' + esc(m.text) + "</div>"; }).join("") +
      (rs.typing ? '<div class="msg bot typing"><i></i><i></i><i></i></div>' : "");
  }
  function chatDock() {
    var rs = A.rs;
    if (rs.busy || rs.step >= CHAT.length) return "";
    var q = CHAT[rs.step];
    if (q.kind === "text") {
      var v = A.draft.chat || "";
      var input = q.long
        ? '<textarea id="chat-in" rows="2" data-field="chat" placeholder="' + esc(q.ph) + '">' + esc(v) + "</textarea>"
        : '<input id="chat-in" type="text" data-field="chat" autocomplete="off" placeholder="' + esc(q.ph) + '" value="' + esc(v) + '">';
      return '<div class="dock-in"><div class="composer">' + input + '<button class="send" id="chat-send" data-act="chat-send" aria-label="Yuborish"' +
        (q.optional || v.trim() ? "" : " disabled") + ">" + icon("send", 22) + "</button></div>" +
        (q.optional ? '<button class="link" style="margin-top:8px" data-act="chat-skip">O\'tkazib yuborish</button>' : "") + "</div>";
    }
    var opts = q.opts(rs);
    if (q.kind === "single") {
      return '<div class="dock-in"><div class="chips dock-chips">' + opts.map(function (o) {
        return '<button class="chip" data-act="chat-pick" data-v="' + esc(o.v) + '" data-t="' + esc(o.t) + '">' + esc(o.t) + "</button>";
      }).join("") + "</div></div>";
    }
    var sel = rs.sel || [];
    return '<div class="dock-in"><div class="chips dock-chips">' + opts.map(function (o) {
      return '<button class="chip" data-act="chat-toggle" data-v="' + esc(o.v) + '" aria-pressed="' + (sel.indexOf(o.v) !== -1) + '">' + esc(o.t) + "</button>";
    }).join("") + '</div><button class="btn block" data-act="chat-done">' + (sel.length ? "Davom etish · " + sel.length + " ta" : "Hozircha hech biri") + "</button></div>";
  }
  function refreshChat() {
    var c = $("#chat");
    if (!c) return;
    c.innerHTML = chatHtml();
    A.setDock(chatDock());
    window.scrollTo(0, document.body.scrollHeight);
    var inp = $("#chat-in");
    if (inp) { try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); } }
  }
  function botSay(i) {
    var rs = A.rs, q = CHAT[i];
    rs.busy = true; rs.typing = true;
    refreshChat();
    setTimeout(function () {
      if (A.rs !== rs) return;
      rs.typing = false; rs.busy = false;
      rs.log.push({ who: "bot", text: q.ask(rs) });
      rs.sel = q.kind === "multi" ? rs.skills.slice() : null;
      refreshChat();
    }, 650);
  }
  function chatStart() {
    var rs = A.rs;
    rs.mode = "chat"; rs.step = 0; rs.log = []; rs.name = ""; rs.skills = []; rs.track = ""; rs.years = null; rs.about = "";
    A.draft.chat = "";
    botSay(0);
    A.rerender({ fresh: true });
  }
  function finishChat() {
    var rs = A.rs;
    rs.busy = true; rs.typing = true;
    refreshChat();
    setTimeout(function () {
      if (A.rs !== rs) return;
      rs.typing = false;
      rs.log.push({ who: "bot", text: "Rahmat, " + rs.name + "! Rezyumeingiz tayyor. Ko'nikmalarni tekshirib, saqlang." });
      refreshChat();
      setTimeout(function () {
        if (A.rs !== rs) return;
        rs.mode = "review"; rs.source = "chat";
        A.draft["rs.name"] = rs.name; A.draft["rs.about"] = rs.about || "";
        A.rerender({ fresh: true });
      }, 1100);
    }, 650);
  }
  function answer(q, value, label) {
    var rs = A.rs;
    rs[q.key] = value;
    rs.log.push({ who: "me", text: label });
    A.draft.chat = "";
    rs.step++;
    T.haptic("light");
    if (rs.step < CHAT.length) botSay(rs.step); else finishChat();
  }

  ACT["chat-send"] = function () {
    var rs = A.rs;
    if (!rs || rs.busy || rs.mode !== "chat") return;
    var q = CHAT[rs.step], v = (A.draft.chat || "").trim();
    if (!v && !q.optional) return;
    answer(q, v, v || "O'tkazib yuborish");
  };
  ACT["chat-skip"] = function () { if (A.rs && !A.rs.busy) answer(CHAT[A.rs.step], "", "O'tkazib yuborish"); };
  ACT["chat-pick"] = function (el) {
    var q = CHAT[A.rs.step], v = el.dataset.v;
    if (q.key === "years") v = parseFloat(v);
    answer(q, v, el.dataset.t);
  };
  ACT["chat-toggle"] = function (el) {
    var rs = A.rs, v = el.dataset.v, i = rs.sel.indexOf(v);
    if (i === -1) rs.sel.push(v); else rs.sel.splice(i, 1);
    T.haptic("select");
    A.setDock(chatDock());
  };
  ACT["chat-done"] = function () {
    var rs = A.rs, names = rs.sel.map(skillName);
    answer(CHAT[rs.step], rs.sel.slice(), names.length ? names.join(", ") : "Hozircha hech biri");
  };
  A.onInput.chat = function (val) {
    var b = $("#chat-send");
    if (b && A.rs && CHAT[A.rs.step]) b.disabled = !val.trim() && !CHAT[A.rs.step].optional;
  };
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target && e.target.id === "chat-in" && e.target.tagName === "INPUT") {
      e.preventDefault();
      ACT["chat-send"]();
    }
  });

  function resumeChoose() {
    return {
      title: "Rezyume",
      html: '<div class="rise"><h1 class="h1">Rezyumeingiz bormi?</h1><p class="muted" style="margin-top:8px">Rezyume bo\'lmasa ham muammo yo\'q: bir necha savol bilan uni birga tuzamiz.</p></div>' +
        '<button class="card choice rise" style="--i:1;margin-top:22px" data-act="rs-mode" data-m="paste"><span class="tile brand">' + icon("file", 24) +
        '</span><span class="grow"><b>Rezyumem bor</b><span>Matnni joylashtiring yoki fayl yuklang</span></span>' + icon("chevron", 20) + "</button>" +
        '<button class="card choice rise" style="--i:2" data-act="rs-mode" data-m="chat"><span class="tile lime">' + icon("sparkles", 24) +
        '</span><span class="grow"><b>Yo\'q, savollar bering</b><span>5 ta qisqa savol: rezyume tayyor</span></span>' + icon("chevron", 20) + "</button>"
    };
  }

  function resumePaste() {
    var v = A.draft["rs.paste"] || "";
    return {
      title: "Rezyume",
      html: '<div class="rise"><h1 class="h1">Rezyume matni</h1><p class="muted" style="margin-top:8px">Rezyumeingiz matnini joylashtiring yoki .txt fayl yuklang. Ko\'nikmalaringizni o\'zimiz topamiz.</p></div>' +
        '<div class="field rise" style="--i:1;margin-top:18px"><label for="rs-paste">Matn</label>' +
        '<textarea id="rs-paste" rows="12" data-field="rs.paste" placeholder="Ism, ta\'lim, ko\'nikmalar, loyihalar…">' + esc(v) + "</textarea>" +
        '<div class="field-foot"><label class="link" for="rs-file" style="cursor:pointer">' + icon("upload", 16) + ' Fayl yuklash</label><span class="hint small" id="rs-n">' + v.length + " belgi</span></div>" +
        '<input id="rs-file" type="file" accept=".txt,.md,.pdf,.doc,.docx" hidden></div>',
      dock: '<div class="dock-in"><button id="rs-next" class="btn block" data-act="rs-paste-next"' + (v.trim().length >= 30 ? "" : " disabled") + ">Davom etish " + icon("arrowRight") + "</button></div>",
      after: function () {
        function upd(val) {
          var n = $("#rs-n"), b = $("#rs-next");
          if (n) n.textContent = val.length + " belgi";
          if (b) b.disabled = val.trim().length < 30;
        }
        A.onInput["rs.paste"] = upd;
        var fi = $("#rs-file");
        if (fi) fi.addEventListener("change", function (e) {
          var f = e.target.files && e.target.files[0];
          if (!f) return;
          if (/\.(txt|md)$/i.test(f.name)) {
            var fr = new FileReader();
            fr.onload = function () {
              var t = String(fr.result || "").slice(0, 8000);
              $("#rs-paste").value = t;
              A.draft["rs.paste"] = t;
              upd(t);
            };
            fr.readAsText(f);
          } else {
            U.toast("PDF va Word fayllarni o'qish serverga ulangach ishlaydi. Hozircha matnni nusxalab joylashtiring.");
          }
          e.target.value = "";
        });
      }
    };
  }

  // Yo'nalishni taxmin qilish: avval matndagi aniq so'z, so'ng ko'nikmalar kesishmasi
  function guessTrack(skills, text) {
    var t = String(text || "").toLowerCase();
    var words = [
      ["fullstack", /full[\s-]?stack/], ["frontend", /front[\s-]?end|frontend/], ["backend", /back[\s-]?end|backend/],
      ["mobile", /mobil|android|\bios\b/], ["data", /data\s+(scien|analy|eng)|ma'lumotlar tahlil|sun'iy intellekt/], ["qa", /\bqa\b|tester|testlovchi/]
    ];
    for (var i = 0; i < words.length; i++) { if (words[i][1].test(t)) return words[i][0]; }
    var best = "", bestN = 0;
    D.TRACKS.forEach(function (tr) {
      var n = 0;
      tr.skills.forEach(function (id) { if (skills.indexOf(id) !== -1) n++; });
      if (n > bestN) { bestN = n; best = tr.id; }
    });
    return best;
  }

  function guessName(text) {
    var first = String(text || "").split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean)[0] || "";
    if (first.length <= 40 && first.split(/\s+/).length <= 4 && !/[\d@:\/]/.test(first)) return first;
    return "";
  }

  ACT["rs-mode"] = function (el) {
    if (el.dataset.m === "chat") chatStart();
    else { A.rs.mode = "paste"; A.rerender({ fresh: true }); }
  };
  ACT["rs-paste-next"] = function () {
    var rs = A.rs, text = A.draft["rs.paste"] || "";
    rs.skills = E.detectIds(text);
    rs.years = nearestLevel(E.years(text));
    rs.track = guessTrack(rs.skills, text);
    rs.source = "paste"; rs.text = text.slice(0, 8000);
    var u = T.user();
    A.draft["rs.name"] = guessName(text) || (u ? u.first : "");
    A.draft["rs.about"] = "";
    rs.mode = "review";
    A.rerender({ fresh: true });
  };

  function resumeReview() {
    var rs = A.rs, chosen = rs.skills;
    var list = D.COMMON.concat(chosen.filter(function (id) { return D.COMMON.indexOf(id) === -1; }));
    return {
      title: "Rezyume",
      html: '<div class="rise"><h1 class="h1">' + (rs.source === "chat" ? "Rezyumeingiz tayyor" : "Rezyumeni tekshiring") + '</h1><p class="muted" style="margin-top:8px">Ma\'lumotlarni to\'g\'rilang va saqlang.</p></div>' +
        '<section class="card rise" style="--i:1;margin-top:16px">' +
        '<div class="rfield"><label for="rs-name">Ism</label><input id="rs-name" type="text" data-field="rs.name" autocomplete="off" value="' + esc(A.draft["rs.name"] || "") + '" placeholder="Ismingiz"></div>' +
        '<div class="rfield"><label>Yo\'nalish</label><div class="chips">' + D.TRACKS.map(function (t) {
          return '<button class="chip" data-act="rs-track" data-v="' + t.id + '" aria-pressed="' + (rs.track === t.id) + '">' + esc(t.name) + "</button>";
        }).join("") + "</div></div>" +
        '<div class="rfield"><label>Tajriba</label><div class="chips">' + D.LEVELS.map(function (l) {
          return '<button class="chip" data-act="rs-years" data-v="' + l.v + '" aria-pressed="' + (rs.years === l.v) + '">' + esc(l.t) + "</button>";
        }).join("") + "</div></div>" +
        '<div class="rfield"><label>Ko\'nikmalar · ' + chosen.length + '</label><div class="chips">' + list.map(function (id) {
          return '<button class="chip" data-act="rs-skill" data-v="' + id + '" aria-pressed="' + (chosen.indexOf(id) !== -1) + '">' + esc(skillName(id)) + "</button>";
        }).join("") + "</div></div>" +
        '<div class="rfield"><label for="rs-about">O\'zingiz haqingizda</label><textarea id="rs-about" rows="4" data-field="rs.about" placeholder="Ta\'lim, loyihalar, qiziqishlar…">' + esc(A.draft["rs.about"] || "") + "</textarea></div>" +
        "</section>" +
        '<div class="row rise" style="--i:2;margin-top:14px"><button class="btn ghost sm grow" data-act="rs-mode" data-m="chat">' + icon("sparkles", 16) + ' Savol-javob</button>' +
        '<button class="btn ghost sm grow" data-act="rs-mode" data-m="paste">' + icon("file", 16) + " Matndan olish</button></div>",
      dock: '<div class="dock-in"><button class="btn block" data-act="rs-save">' + icon("check") + " Saqlash</button></div>"
    };
  }

  ACT["rs-track"] = function (el) { A.rs.track = el.dataset.v; T.haptic("select"); A.rerender(); };
  ACT["rs-years"] = function (el) { A.rs.years = parseFloat(el.dataset.v); T.haptic("select"); A.rerender(); };
  ACT["rs-skill"] = function (el) {
    var s = A.rs.skills, v = el.dataset.v, i = s.indexOf(v);
    if (i === -1) s.push(v); else s.splice(i, 1);
    T.haptic("select");
    A.rerender();
  };
  ACT["rs-save"] = function () {
    var rs = A.rs, name = (A.draft["rs.name"] || "").trim();
    if (!name) { U.toast("Ismingizni kiriting"); T.haptic("error"); return; }
    var first = !A.state.onboarded || !A.state.target;
    A.state.resume = {
      name: name, track: rs.track || "backend", years: rs.years == null ? 0 : rs.years, skills: rs.skills.slice(),
      about: (A.draft["rs.about"] || "").trim(), text: rs.text || "", source: rs.source || "manual", updatedAt: new Date().toISOString()
    };
    A.state.onboarded = true;
    A.save();
    T.haptic("success");
    U.toast("Rezyume saqlandi");
    A.rs = null;
    A.go(first ? "/analyze" : "/me", { replace: true });
  };

  S.resume = function () {
    if (!A.rs) rsInit(A.state.resume ? "review" : "choose");
    var rs = A.rs, out;
    if (rs.mode === "choose") out = resumeChoose();
    else if (rs.mode === "paste") out = resumePaste();
    else if (rs.mode === "chat") out = { title: "Rezyume yaratish", html: '<div class="chat" id="chat">' + chatHtml() + "</div>", dock: chatDock(), after: function () { window.scrollTo(0, document.body.scrollHeight); } };
    else out = resumeReview();
    out.back = A.state.onboarded ? "/me" : "/welcome";
    return out;
  };
})();
