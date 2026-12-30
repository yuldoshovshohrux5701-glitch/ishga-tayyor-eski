/* ==========================================================================
   Ishga Tayyor — tahlil mexanizmi (engine)

   MUHIM: bu fayl HOZIRCHA sun'iy intellekt EMAS. U qurilmaning o'zida, oddiy
   qoidalar bilan ishlaydi:
     - vakansiya/rezyumedan ko'nikmalarni lug'at bo'yicha topadi,
     - mos kelish darajasini shaffof formula bilan hisoblaydi,
     - topshiriq javobini kalit so'zlar (mezonlar) bo'yicha tekshiradi.
   Keyingi bosqichda aynan shu funksiyalar serverdagi SI API chaqiruvlari bilan
   almashtiriladi; ekranlar o'zgarmaydi.

   Formula (Qodir AI modelidagi kabi, ball SI tomonidan emas, dastur tomonidan):
     moslik = 100 * (yopilgan mezonlar vazni) / (barcha mezonlar vazni)
     vazn: majburiy talab = 2, "afzallik/plus" = 1
   ========================================================================== */
(function () {
  "use strict";
  var A = window.App;
  var D = A.data;
  var E = (A.engine = {});

  /* ---------- matnni tayyorlash ---------- */
  function norm(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .replace(/[\u2018\u2019\u02bb\u02bc`\u00b4]/g, "'")
      .replace(/\u00a0/g, " ");
  }
  function dayKey(v) {
    var x = v instanceof Date ? v : new Date(v);
    return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2);
  }
  E.dayKey = dayKey;

  /* ---------- ko'nikmalarni topish ---------- */
  // O'zbekcha qo'shimchalar (Pythonni, SQLda, Gitdan ...) ham topiladi.
  var SUFFIX = "(?:'?(?:ni|ga|da|dan|ning|dagi|lar|larni|lardan|larda|ligi|li|ing|ingiz))?";
  var WORD_BEFORE = "(^|[^a-z0-9\\u0430-\\u044f\\u0451+#_.])";
  var WORD_AFTER = "(?=$|[^a-z0-9\\u0430-\\u044f\\u0451+#_])";
  var compiled = D.SKILLS.map(function (s) {
    return { id: s.id, re: new RegExp(WORD_BEFORE + "(?:" + s.al.join("|") + ")" + SUFFIX + WORD_AFTER, "i") };
  });

  E.skillsIn = function (line) {
    var out = [];
    for (var i = 0; i < compiled.length; i++) {
      if (compiled[i].re.test(line)) out.push(compiled[i].id);
    }
    return out;
  };

  var RE_NICE = /(afzallik|afzal|plus|nice[\s-]*to[\s-]*have|desirable|bonus|qo'shimcha|будет плюсом|желательно)/;
  var RE_MUST = /(talab|requirement|must[\s-]*have|требовани|kerak|shart|vazifa|responsib|duties|обязанност)/;
  var RE_PLUS = /(afzallik|\bplus\b|bo'lsa yaxshi|bo'lsa ajoyib|ustunlik|nice[\s-]*to[\s-]*have|desirable|preferred|будет плюсом|желательно|как плюс)/;

  /* Matndan ko'nikmalar va ularning vaznini topadi: { id: 2 (majburiy) | 1 (afzallik) } */
  E.detect = function (text) {
    var lines = norm(text).split(/\r?\n/);
    var section = "must";
    var out = {};
    lines.forEach(function (raw) {
      var line = raw.trim().replace(/^(?:[-•*·▪●]+|\d+[.)])\s*/, "");
      if (!line) return;
      var hits = E.skillsIn(line);
      if (!hits.length) {
        var colonHeader = /:\s*$/.test(line) && line.length <= 70;
        var shortHeader = line.length <= 24 && (RE_NICE.test(line) || RE_MUST.test(line));
        if (colonHeader || shortHeader) section = RE_NICE.test(line) ? "nice" : "must";
        return;
      }
      var nice = section === "nice" || RE_PLUS.test(line);
      var w = nice ? 1 : 2;
      hits.forEach(function (id) { if (!out[id] || out[id] < w) out[id] = w; });
    });
    return out;
  };

  E.detectIds = function (text) { return Object.keys(E.detect(text)); };

  /* Vakansiya sarlavhasi */
  E.title = function (text) {
    var lines = String(text || "").split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i].trim()
        .replace(/^[#\-•*\s]+/, "")
        .replace(/^(vakansiya|lavozim|position|вакансия|должность)\s*[:\-–]\s*/i, "")
        .replace(/[:\s]+$/, "");
      if (/^(vakansiya|lavozim|position|вакансия|должность)$/i.test(l)) continue;
      if (l.length >= 4) return l.length > 80 ? l.slice(0, 77).replace(/\s+\S*$/, "") + "…" : l;
    }
    return "Vakansiya";
  };

  /* Talab qilinadigan tajriba (yil) */
  E.years = function (text) {
    var lines = norm(text).split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if (!/(tajriba|experience|опыт|staj)/.test(l)) continue;
      var m = l.match(/(\d+(?:[.,]\d+)?)\s*(?:-|–|dan)\s*(\d+(?:[.,]\d+)?)\s*(?:yil|yillik|year|years|yrs|лет|года|год)/);
      if (m) return parseFloat(m[1].replace(",", "."));
      m = l.match(/(\d+(?:[.,]\d+)?)\s*\+?\s*(?:yil|yillik|year|years|yrs|лет|года|год)/);
      if (m) return parseFloat(m[1].replace(",", "."));
      m = l.match(/(\d+)\s*(?:oy|month|месяц)/);
      if (m) return Math.round(parseInt(m[1], 10) / 12 * 10) / 10;
    }
    return null;
  };

  /* Vakansiya matnini tahlil qiladi -> maqsad (target) */
  E.analyze = function (text) {
    var w = E.detect(text);
    var items = Object.keys(w).map(function (id) { return { id: id, w: w[id] }; });
    items.sort(function (a, b) { return (b.w - a.w) || (D.skill(a.id).rank - D.skill(b.id).rank); });
    return {
      title: E.title(text),
      years: E.years(text),
      items: items,
      createdAt: new Date().toISOString(),
      text: String(text || "").slice(0, 6000)
    };
  };

  /* ---------- topshiriqlar ---------- */
  E.tasksOf = function (skillId) {
    var k = D.KB[skillId];
    return k ? k.tasks : D.genericTasks(D.skill(skillId));
  };
  E.findTask = function (taskId) {
    var sid = String(taskId).split("-")[0];
    var list = E.tasksOf(sid);
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === taskId) return { task: list[i], skill: D.skill(sid) };
    }
    return null;
  };
  E.resourcesOf = function (skillId) {
    var k = D.KB[skillId];
    if (k) return k.resources;
    var s = D.skill(skillId);
    var list = [];
    if (s.doc) list.push({ t: s.name + " — rasmiy qo'llanma", u: s.doc, k: "Hujjat", l: "EN" });
    list.push({ t: "Yo'nalish xaritasi (roadmap.sh)", u: "https://roadmap.sh", k: "Xarita", l: "EN" });
    return list;
  };

  /* Javobni mezonlar bo'yicha tekshiradi */
  E.check = function (task, answer) {
    var a = String(answer || "").trim();
    var res = task.criteria.map(function (c) {
      var ok = false;
      try {
        if (c.fn) ok = !!c.fn(a);
        else if (c.all) ok = c.all.every(function (r) { return r.test(a); });
        else ok = c.re.test(a);
      } catch (e) { ok = false; }
      return { t: c.t, ok: ok, hint: c.hint || "" };
    });
    var passed = a.length >= (task.min || 10) && res.every(function (r) { return r.ok; });
    return { passed: passed, res: res };
  };

  /* ---------- reja va baho ---------- */
  function haveSet(st) { return st.resume && st.resume.skills ? st.resume.skills : []; }

  // Rezyumeda yo'q ko'nikmalar -> o'sish rejasi bosqichlari
  E.plan = function (st) {
    if (!st.target) return null;
    var have0 = haveSet(st);
    var stages = st.target.items.filter(function (it) { return have0.indexOf(it.id) === -1; }).map(function (it) {
      var sk = D.skill(it.id);
      var k = D.KB[it.id];
      var done = st.done || {};
      var tasks = E.tasksOf(it.id).map(function (t) {
        var c = {}; for (var p in t) c[p] = t[p];
        c.done = !!done[t.id];
        return c;
      });
      var doneCount = tasks.filter(function (t) { return t.done; }).length;
      var viaJob = D.JOBS.some(function (j) {
        return j.skills.indexOf(it.id) !== -1 && st.jobs && st.jobs[j.id] && st.jobs[j.id].status === "verified";
      });
      return {
        id: it.id, w: it.w, must: it.w >= 2, skill: sk,
        why: k ? k.why : sk.name + " bu vakansiyada so'ralgan, lekin rezyumeingizda ko'rinmayapti. Asoslarini o'rganib, kichik loyiha bilan isbotlang.",
        hours: k ? k.hours : 12,
        resources: E.resourcesOf(it.id),
        tasks: tasks, doneCount: doneCount, viaJob: viaJob,
        verified: viaJob || (tasks.length > 0 && doneCount === tasks.length)
      };
    });
    stages.sort(function (a, b) { return (Number(b.must) - Number(a.must)) || (a.skill.rank - b.skill.rank); });
    return stages;
  };

  // Moslik / tayyorlik hisobi
  E.evaluate = function (st) {
    if (!st || !st.target) return null;
    var have0 = haveSet(st);
    var stages = E.plan(st) || [];
    var verified = {};
    stages.forEach(function (s) { if (s.verified) verified[s.id] = true; });
    var total = 0, got = 0, have = [], missing = [];
    st.target.items.forEach(function (it) {
      total += it.w;
      if (have0.indexOf(it.id) !== -1 || verified[it.id]) { got += it.w; have.push(it); }
      else missing.push(it);
    });
    var missingMust = missing.filter(function (i) { return i.w >= 2; });
    var allTasks = 0, doneTasks = 0;
    stages.forEach(function (s) {
      allTasks += s.tasks.length;
      doneTasks += s.verified ? s.tasks.length : s.doneCount;
    });
    return {
      score: total ? Math.round(100 * got / total) : 0,
      have: have, missing: missing, missingMust: missingMust,
      ready: missingMust.length === 0,
      stages: stages, allTasks: allTasks, doneTasks: doneTasks
    };
  };

  E.nextTask = function (st) {
    var stages = E.plan(st) || [];
    for (var i = 0; i < stages.length; i++) {
      if (stages[i].verified) continue;
      for (var j = 0; j < stages[i].tasks.length; j++) {
        if (!stages[i].tasks[j].done) return { stage: stages[i], task: stages[i].tasks[j] };
      }
    }
    return null;
  };

  E.verdict = function (s) {
    if (s >= 85) return { t: "A'lo moslik", cls: "ok" };
    if (s >= 70) return { t: "Yaxshi moslik", cls: "ok" };
    if (s >= 40) return { t: "O'rtacha moslik", cls: "warn" };
    return { t: "Past moslik", cls: "bad" };
  };

  /* ---------- faollik ---------- */
  function activityDays(st) {
    var set = {};
    Object.keys(st.done || {}).forEach(function (id) { set[dayKey(st.done[id].at)] = true; });
    Object.keys(st.jobs || {}).forEach(function (id) { if (st.jobs[id].at) set[dayKey(st.jobs[id].at)] = true; });
    return set;
  }
  E.streak = function (st) {
    var set = activityDays(st);
    var d = new Date();
    if (!set[dayKey(d)]) d.setDate(d.getDate() - 1);
    var n = 0;
    while (set[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };
  E.verifiedJobs = function (st) {
    return Object.keys(st.jobs || {}).filter(function (id) { return st.jobs[id].status === "verified"; }).length;
  };

  // Profil uchun: tasdiqlangan tajriba ro'yxati (yangisi birinchi)
  E.history = function (st) {
    var out = [];
    Object.keys(st.done || {}).forEach(function (id) {
      var f = E.findTask(id);
      if (f) out.push({ kind: "task", title: f.task.title, sub: f.skill.name, at: st.done[id].at });
    });
    Object.keys(st.jobs || {}).forEach(function (id) {
      var j = st.jobs[id], jb = D.job(id);
      if (j.status === "verified" && jb) out.push({ kind: "job", title: jb.title, sub: jb.company, at: j.at });
    });
    out.sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
    return out;
  };
})();
