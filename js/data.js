/* ==========================================================================
   Ishga Tayyor — ma'lumotlar: ko'nikmalar lug'ati, o'quv rejalari, topshiriqlar.
   Hozircha hammasi shu faylda. Keyingi bosqichda serverga (baza) ko'chiriladi.
   Matnlarda {{kod}} belgisi <code> sifatida ko'rsatiladi.
   ========================================================================== */
(function () {
  "use strict";
  var A = (window.App = window.App || {});
  var D = (A.data = {});

  D.APP = { name: "Ishga Tayyor", version: "0.1" };

  D.LEVELS = [
    { v: 0, t: "Tajribam yo'q" },
    { v: 0.5, t: "6 oygacha" },
    { v: 1, t: "6 oy – 1 yil" },
    { v: 2, t: "1 – 3 yil" }
  ];

  D.TRACKS = [
    { id: "backend", name: "Backend", skills: ["python", "sql", "git", "rest", "linux", "docker", "nodejs", "english"] },
    { id: "frontend", name: "Frontend", skills: ["htmlcss", "javascript", "typescript", "react", "git", "rest", "english"] },
    { id: "fullstack", name: "Fullstack", skills: ["htmlcss", "javascript", "react", "nodejs", "sql", "git", "rest", "docker", "english"] },
    { id: "mobile", name: "Mobil", skills: ["kotlin", "swift", "flutter", "git", "rest", "english"] },
    { id: "data", name: "Data / SI", skills: ["python", "sql", "git", "linux", "algorithms", "english"] },
    { id: "qa", name: "QA", skills: ["testing", "sql", "git", "rest", "linux", "agile", "english"] }
  ];

  /* ---------- Ko'nikmalar lug'ati ----------
     al   — vakansiya/rezyume matnidan izlanadigan so'zlar (regex bo'laklari)
     rank — o'rganish tartibi (kichigi avval)
     doc  — o'quv rejasi tayyor bo'lmagan ko'nikma uchun rasmiy qo'llanma */
  D.SKILLS = [
    { id: "htmlcss", name: "HTML/CSS", rank: 1, al: ["html5?", "css3?", "sass", "scss", "верстк\\w*", "verstka", "vyorstka"] },
    { id: "git", name: "Git/GitHub", rank: 2, al: ["git", "github", "gitlab", "bitbucket"] },
    { id: "linux", name: "Linux", rank: 3, al: ["linux", "ubuntu", "bash", "unix", "terminal\\w*", "shell", "терминал\\w*", "buyruq qatori"] },
    { id: "python", name: "Python", rank: 4, al: ["python3?", "питон", "пайтон"] },
    { id: "javascript", name: "JavaScript", rank: 5, al: ["javascript", "java script", "js", "ecmascript", "es6", "жаваскрипт", "джаваскрипт"] },
    { id: "sql", name: "SQL", rank: 6, al: ["sql", "mysql", "postgres(?:ql)?", "sqlite", "mssql", "ms sql", "баз[аы] данных", "ma'lumotlar baza\\w*"] },
    { id: "rest", name: "REST API", rank: 7, al: ["rest(?:ful)?(?:\\s*api)?", "web\\s*api", "openapi", "swagger", "api", "graphql"] },
    { id: "typescript", name: "TypeScript", rank: 8, al: ["typescript", "тайпскрипт"] },
    { id: "react", name: "React", rank: 9, al: ["react(?:\\.?js)?", "реакт"] },
    { id: "nodejs", name: "Node.js", rank: 10, al: ["node(?:\\.?js)?", "express(?:\\.?js)?", "nest(?:\\.?js)?"] },
    { id: "docker", name: "Docker", rank: 11, al: ["docker(?:file|-compose)?", "konteyner\\w*", "контейнер\\w*"] },
    { id: "english", name: "Ingliz tili", rank: 12, al: ["english", "ingliz(?:\\s+tili)?", "inglizcha", "английск\\w*", "ielts", "toefl"] },
    { id: "vue", name: "Vue.js", rank: 9, al: ["vue(?:\\.?js)?"], doc: "https://vuejs.org/guide/introduction.html" },
    { id: "angular", name: "Angular", rank: 9, al: ["angular(?:js)?"], doc: "https://angular.dev/overview" },
    { id: "django", name: "Django", rank: 7, al: ["django"], doc: "https://docs.djangoproject.com/en/stable/intro/tutorial01/" },
    { id: "fastapi", name: "FastAPI", rank: 7, al: ["fastapi"], doc: "https://fastapi.tiangolo.com/tutorial/" },
    { id: "java", name: "Java", rank: 5, al: ["java", "spring(?:\\s*boot)?"], doc: "https://dev.java/learn/" },
    { id: "csharp", name: "C# / .NET", rank: 5, al: ["c#", "\\.net", "asp\\.net", "dotnet", "c sharp"], doc: "https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/" },
    { id: "php", name: "PHP", rank: 5, al: ["php", "laravel"], doc: "https://www.php.net/manual/en/getting-started.php" },
    { id: "kotlin", name: "Kotlin", rank: 6, al: ["kotlin"], doc: "https://kotlinlang.org/docs/getting-started.html" },
    { id: "swift", name: "Swift", rank: 6, al: ["swift", "swiftui", "ios"], doc: "https://docs.swift.org/swift-book/" },
    { id: "flutter", name: "Flutter", rank: 6, al: ["flutter", "dart"], doc: "https://docs.flutter.dev" },
    { id: "golang", name: "Go", rank: 5, al: ["golang"], doc: "https://go.dev/tour/" },
    { id: "cpp", name: "C++", rank: 5, al: ["c\\+\\+"], doc: "https://www.learncpp.com" },
    { id: "mongodb", name: "MongoDB", rank: 8, al: ["mongo(?:db)?"], doc: "https://learn.mongodb.com" },
    { id: "kubernetes", name: "Kubernetes", rank: 13, al: ["kubernetes", "k8s"], doc: "https://kubernetes.io/docs/tutorials/kubernetes-basics/" },
    { id: "aws", name: "Bulut (AWS/Azure)", rank: 13, al: ["aws", "azure", "gcp", "google cloud"], doc: "https://aws.amazon.com/getting-started/" },
    { id: "cicd", name: "CI/CD", rank: 12, al: ["ci\\/cd", "ci-cd", "jenkins", "github actions", "gitlab ci"], doc: "https://docs.github.com/en/actions/quickstart" },
    { id: "testing", name: "Testlash", rank: 10, al: ["testing", "unit[\\s-]?tests?", "pytest", "jest", "testlash", "тестирован\\w*", "qa"], doc: "https://docs.pytest.org/en/stable/getting-started.html" },
    { id: "agile", name: "Agile/Scrum", rank: 14, al: ["agile", "scrum", "kanban", "jira"], doc: "https://scrumguides.org" },
    { id: "algorithms", name: "Algoritmlar", rank: 8, al: ["algoritm\\w*", "data\\s+structures?", "ma'lumotlar\\s+tuzilma\\w*", "алгоритм\\w*", "leetcode"], doc: "https://visualgo.net" }
  ];
  D._byId = {};
  D.SKILLS.forEach(function (s) { D._byId[s.id] = s; });
  D.skill = function (id) { return D._byId[id] || { id: id, name: id, rank: 99, al: [] }; };

  /* Rezyume qurilganda taklif qilinadigan keng tarqalgan ko'nikmalar */
  D.COMMON = ["python", "javascript", "typescript", "react", "htmlcss", "sql", "git", "docker", "linux", "rest", "nodejs", "english",
    "django", "fastapi", "java", "csharp", "php", "kotlin", "swift", "flutter", "testing", "algorithms", "agile"];

  /* ---------- yordamchi tekshiruvlar ---------- */
  function sentences(a) { return (a.match(/[^.!?\n]+[.!?]+/g) || []).length; }
  function count(a, re) { return (a.match(re) || []).length; }
  function repoUrl(a) { return /^https?:\/\/(www\.)?(github\.com|gitlab\.com|bitbucket\.org)\/[\w.-]+\/[\w.-]+(\/\S*)?$/i.test(a.trim()); }
  D.util = { sentences: sentences, repoUrl: repoUrl };

  /* ---------- O'quv rejalari va topshiriqlar ----------
     type: code | text | link.  Mezonlar kalit so'zlar bo'yicha tekshiriladi (namuna rejim);
     keyingi bosqichda bu joyni SI tekshiruvi egallaydi. */
  D.KB = {

    python: {
      why: "Backend, avtomatlashtirish va ma'lumotlar bilan ishlash vakansiyalarining ko'pida Python so'raladi. Uni bilish eng ko'p eshiklarni ochadi.",
      hours: 20,
      resources: [
        { t: "Python rasmiy qo'llanmasi", u: "https://docs.python.org/3/tutorial/", k: "Hujjat", l: "EN" },
        { t: "CS50P — Python kursi (Harvard)", u: "https://cs50.harvard.edu/python/", k: "Video kurs", l: "EN" }
      ],
      tasks: [
        {
          id: "python-1", title: "Unli harflarni sanash", mins: 15, type: "code", min: 30,
          brief: "{{count_vowels(text)}} funksiyasini yozing. U matndagi unli harflar (a, e, i, o, u) sonini qaytarsin. Katta va kichik harflar farqlanmasin.\nMasalan: {{count_vowels('Salom Dunyo')}} natijasi 4 bo'lishi kerak.",
          criteria: [
            { t: "Funksiya {{count_vowels}} nomi bilan e'lon qilingan", re: /def\s+count_vowels\s*\(/i, hint: "def count_vowels(text): ko'rinishida boshlang." },
            { t: "Unli harflar to'plami ishlatilgan", re: /aeiou|['"]a['"]\s*,\s*['"]e['"]/i, hint: "Unlilarni \"aeiou\" kabi qatorda saqlang." },
            { t: "Katta-kichik harf farqlanmaydi", re: /\.(lower|upper|casefold)\s*\(/, hint: "text.lower() dan foydalaning." },
            { t: "Natija {{return}} bilan qaytariladi", re: /\breturn\b/, hint: "Hisoblangan sonni return qiling." }
          ]
        },
        {
          id: "python-2", title: "So'zlar chastotasi", mins: 20, type: "code", min: 40,
          brief: "{{word_count(text)}} funksiyasini yozing: matndagi har bir so'z necha marta uchrashini lug'at (dict) ko'rinishida qaytarsin.\nMasalan, 'a b a' matni uchun 'a' — 2 marta, 'b' — 1 marta.",
          criteria: [
            { t: "Funksiya {{word_count}} nomi bilan e'lon qilingan", re: /def\s+word_count\s*\(/i, hint: "def word_count(text): ko'rinishida boshlang." },
            { t: "Matn so'zlarga ajratilgan ({{split}})", re: /\.split\s*\(/, hint: "text.split() so'zlar ro'yxatini beradi." },
            { t: "Natija lug'atda saqlanadi", re: /\{\s*\}|dict\s*\(|Counter|defaultdict/i, hint: "counts = {} kabi bo'sh lug'at yarating." },
            { t: "Natija {{return}} bilan qaytariladi", re: /\breturn\b/, hint: "Lug'atni return qiling." }
          ]
        }
      ]
    },

    javascript: {
      why: "Veb va hatto server tomonida ham eng keng tarqalgan til. Frontend vakansiyalarining deyarli hammasida shart.",
      hours: 25,
      resources: [
        { t: "JavaScript.info — zamonaviy qo'llanma", u: "https://javascript.info", k: "Darslik", l: "EN" },
        { t: "MDN: JavaScript Guide", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", k: "Hujjat", l: "EN" }
      ],
      tasks: [
        {
          id: "javascript-1", title: "Massiv yig'indisi", mins: 15, type: "code", min: 25,
          brief: "{{sum(arr)}} funksiyasini yozing: massivdagi barcha sonlar yig'indisini qaytarsin.\nMasalan: {{sum([1, 2, 3])}} natijasi 6 bo'lishi kerak.",
          criteria: [
            { t: "Funksiya {{sum}} nomi bilan yozilgan", re: /(function\s+sum\s*\(|(const|let|var)\s+sum\s*=)/, hint: "function sum(arr) { ... } ko'rinishida boshlang." },
            { t: "Yig'indi hisoblangan ({{reduce}} yoki sikl)", re: /(\.reduce\s*\(|\bfor\s*\(|\bfor\s+of\b|\bwhile\s*\(|forEach|\+=)/, hint: "arr.reduce(...) yoki for sikli ishlating." },
            { t: "Natija qaytariladi", re: /(\breturn\b|=>\s*[^{\s])/, hint: "Natijani return qiling." }
          ]
        },
        {
          id: "javascript-2", title: "Takrorlarni olib tashlash", mins: 20, type: "code", min: 30,
          brief: "{{unique(arr)}} funksiyasini yozing: massivdan takrorlanuvchi elementlarni olib tashlab, yangi massiv qaytarsin.\nMasalan: {{unique([1, 2, 2, 3, 1])}} natijasi [1, 2, 3] bo'lishi kerak.",
          criteria: [
            { t: "Funksiya {{unique}} nomi bilan yozilgan", re: /(function\s+unique\s*\(|(const|let|var)\s+unique\s*=)/, hint: "function unique(arr) { ... } ko'rinishida boshlang." },
            { t: "Takrorlar {{Set}} yoki {{filter}} bilan yo'qotilgan", re: /(new\s+Set|\.filter\s*\(|indexOf|includes\s*\()/, hint: "[...new Set(arr)] eng qisqa yo'l." },
            { t: "Natija qaytariladi", re: /(\breturn\b|=>\s*[^{\s])/, hint: "Natijani return qiling." }
          ]
        }
      ]
    },

    typescript: {
      why: "Katta jamoalar JavaScript o'rniga tobora ko'proq TypeScript tanlamoqda: xatolar kod yozilayotganda topiladi.",
      hours: 12,
      resources: [
        { t: "TypeScript Handbook", u: "https://www.typescriptlang.org/docs/handbook/intro.html", k: "Hujjat", l: "EN" },
        { t: "5 daqiqada TypeScript", u: "https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html", k: "Tezkor kirish", l: "EN" }
      ],
      tasks: [
        {
          id: "typescript-1", title: "Interfeys yozish", mins: 20, type: "code", min: 60,
          brief: "{{User}} interfeysini yozing: {{id}} (number), {{name}} (string) va ixtiyoriy {{email}} (string).\nSo'ng {{User[]}} qabul qilib, ismlar massivini ({{string[]}}) qaytaradigan {{getNames}} funksiyasini yozing.",
          criteria: [
            { t: "{{User}} interfeysi yoki turi e'lon qilingan", re: /(interface|type)\s+User\b/, hint: "interface User { ... } ko'rinishida yozing." },
            { t: "{{email}} ixtiyoriy qilib belgilangan", re: /email\s*\?\s*:\s*string/, hint: "Ixtiyoriy maydon uchun email?: string." },
            { t: "{{getNames}} massiv turini qabul qiladi", re: /getNames\s*\(\s*\w+\s*:\s*User\s*\[\s*\]/, hint: "getNames(users: User[]) deb yozing." },
            { t: "Qaytish turi {{string[]}}", re: /\)\s*:\s*string\s*\[\s*\]/, hint: "Funksiya qavsidan keyin : string[] yozing." }
          ]
        },
        {
          id: "typescript-2", title: "Generic funksiya", mins: 20, type: "code", min: 40,
          brief: "{{first}} generic funksiyasini yozing: {{T[]}} massivini qabul qilib, birinchi elementni qaytarsin. Massiv bo'sh bo'lsa {{undefined}} qaytarsin.",
          criteria: [
            { t: "{{first<T>}} generic sifatida e'lon qilingan", re: /(function\s+first\s*<\s*T\s*>|first\s*=\s*<\s*T\s*>)/, hint: "function first<T>(arr: T[]) ... " },
            { t: "Parametr turi {{T[]}}", re: /\bT\s*\[\s*\]/, hint: "arr: T[] deb yozing." },
            { t: "Bo'sh massiv uchun {{undefined}} nazarda tutilgan", re: /undefined/, hint: "Qaytish turi T | undefined bo'lsin." },
            { t: "Natija qaytariladi", re: /(\breturn\b|=>)/, hint: "Natijani return qiling." }
          ]
        }
      ]
    },

    react: {
      why: "Frontend vakansiyalarida React eng ko'p so'raladigan kutubxona. Komponent va holat tushunchasini bilish yetarli boshlang'ich.",
      hours: 20,
      resources: [
        { t: "React rasmiy darslari", u: "https://react.dev/learn", k: "Hujjat", l: "EN" },
        { t: "React'da o'ylash usuli", u: "https://react.dev/learn/thinking-in-react", k: "Maqola", l: "EN" }
      ],
      tasks: [
        {
          id: "react-1", title: "Hisoblagich komponenti", mins: 20, type: "code", min: 60,
          brief: "{{Counter}} komponentini yozing: tugma bosilganda ko'rsatilgan son 1 taga oshsin. Holat uchun {{useState}} dan foydalaning.",
          criteria: [
            { t: "{{Counter}} komponenti e'lon qilingan", re: /(function\s+Counter|const\s+Counter\s*=)/, hint: "function Counter() { ... }" },
            { t: "{{useState}} ishlatilgan", re: /useState\s*\(/, hint: "const [count, setCount] = useState(0);" },
            { t: "Tugmada {{onClick}} bor", re: /onClick\s*=/, hint: "<button onClick={...}> ko'rinishida." },
            { t: "Holat {{setCount}} kabi funksiya bilan yangilanadi", re: /\bset[A-Z]\w*\s*\(/, hint: "setCount(count + 1) deb yozing." }
          ]
        },
        {
          id: "react-2", title: "Ro'yxatni ko'rsatish", mins: 20, type: "code", min: 60,
          brief: "{{NameList}} komponenti props orqali {{names}} massivini olsin va uni {{<ul>}} ichida {{<li>}} elementlari sifatida ko'rsatsin. Har bir element uchun {{key}} bering.",
          criteria: [
            { t: "{{NameList}} komponenti yozilgan", re: /NameList/, hint: "function NameList({ names }) { ... }" },
            { t: "Massiv {{map}} bilan aylantirilgan", re: /\.map\s*\(/, hint: "names.map(name => <li>...</li>)" },
            { t: "{{<ul>}} va {{<li>}} ishlatilgan", all: [/<ul/, /<li/], hint: "Ro'yxat <ul> ichida, elementlar <li> bo'lsin." },
            { t: "Har bir elementda {{key}} bor", re: /key\s*=/, hint: "<li key={name}> ko'rinishida." }
          ]
        }
      ]
    },

    htmlcss: {
      why: "Veb sahifaning asosi. Frontend ishga kirishdan oldin HTML va CSS'ni mustahkam bilish kerak.",
      hours: 15,
      resources: [
        { t: "MDN: veb dasturlashni o'rganish", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development", k: "Darslik", l: "EN" },
        { t: "web.dev: CSS kursi", u: "https://web.dev/learn/css", k: "Kurs", l: "EN" }
      ],
      tasks: [
        {
          id: "htmlcss-1", title: "Moslashuvchan karta", mins: 25, type: "code", min: 80,
          brief: "Karta yarating: rasm, sarlavha va qisqa matn. Telefonda to'liq kenglikda, katta ekranda esa eng ko'pi bilan 360px kenglikda bo'lsin. HTML va CSS kodini birga yozing.",
          criteria: [
            { t: "Rasm ({{<img>}}) bor", re: /<img\b/i, hint: "<img src=\"...\" alt=\"...\"> qo'shing." },
            { t: "Sarlavha ({{<h1>–<h6>}}) bor", re: /<h[1-6]\b/i, hint: "Karta uchun <h2> ishlating." },
            { t: "Kenglik cheklangan yoki {{@media}} ishlatilgan", re: /(max-width|@media)/i, hint: "max-width: 360px; width: 100%;" },
            { t: "CSS qoidalari yozilgan", re: /\{[^}]*:[^}]*\}/, hint: ".card { ... } kabi qoida yozing." }
          ]
        },
        {
          id: "htmlcss-2", title: "Flexbox bilan tugmalar", mins: 20, type: "code", min: 60,
          brief: "Uchta tugmani bir qatorda, orasi 12px va gorizontal markazda joylashtiring ({{flexbox}}). HTML va CSS kodini yozing.",
          criteria: [
            { t: "{{display: flex}} ishlatilgan", re: /display\s*:\s*flex/i, hint: "Konteynerga display: flex bering." },
            { t: "Oraliq {{gap: 12px}}", re: /gap\s*:\s*12px/i, hint: "gap: 12px;" },
            { t: "Markazga {{justify-content: center}}", re: /justify-content\s*:\s*center/i, hint: "justify-content: center;" },
            { t: "Uchta {{<button>}} bor", fn: function (a) { return count(a, /<button\b/gi) >= 3; }, hint: "Uchta <button> yozing." }
          ]
        }
      ]
    },

    sql: {
      why: "Deyarli har bir backend va tahlil vakansiyasida ma'lumotlar bazasi bilan ishlash talab qilinadi. SQL bir marta o'rganilib, yillar davomida ishlatiladi.",
      hours: 14,
      resources: [
        { t: "SQLBolt — interaktiv darslar", u: "https://sqlbolt.com", k: "Interaktiv", l: "EN" },
        { t: "PostgreSQL Tutorial", u: "https://www.postgresqltutorial.com", k: "Darslik", l: "EN" }
      ],
      tasks: [
        {
          id: "sql-1", title: "Buyurtmalarni sanash", mins: 20, type: "code", min: 40,
          brief: "{{orders(id, customer_id, total)}} jadvali berilgan. Har bir mijoz bo'yicha buyurtmalar sonini va umumiy summasini chiqaring. Natija umumiy summa bo'yicha kamayish tartibida bo'lsin.",
          criteria: [
            { t: "Buyurtmalar soni {{COUNT(...)}} bilan hisoblangan", re: /count\s*\(/i, hint: "COUNT(*) dan foydalaning." },
            { t: "Umumiy summa {{SUM(total)}} bilan hisoblangan", re: /sum\s*\(/i, hint: "SUM(total)" },
            { t: "Mijoz bo'yicha {{GROUP BY customer_id}}", re: /group\s+by\s+customer_id/i, hint: "GROUP BY customer_id" },
            { t: "Kamayish tartibida {{ORDER BY ... DESC}}", re: /order\s+by[\s\S]*\bdesc\b/i, hint: "ORDER BY ... DESC" }
          ]
        },
        {
          id: "sql-2", title: "Jadvallarni bog'lash", mins: 25, type: "code", min: 40,
          brief: "{{customers(id, name)}} va {{orders(id, customer_id, total)}} jadvallari berilgan. Har bir mijozning ismini va buyurtma summasini chiqaring. Buyurtmasi yo'q mijozlar ham ro'yxatda bo'lsin.",
          criteria: [
            { t: "{{LEFT JOIN}} ishlatilgan", re: /left\s+join/i, hint: "Buyurtmasiz mijozlar uchun LEFT JOIN kerak." },
            { t: "{{ON}} sharti yozilgan", re: /\bon\b[\s\S]*customer_id/i, hint: "ON customers.id = orders.customer_id" },
            { t: "{{name}} va {{total}} ustunlari tanlangan", all: [/name/i, /total/i], hint: "SELECT customers.name, orders.total" }
          ]
        }
      ]
    },

    git: {
      why: "Jamoada kod bilan ishlashning umumiy tili. Git bilmaydigan dasturchi ishga olinmaydi.",
      hours: 8,
      resources: [
        { t: "Pro Git kitobi", u: "https://git-scm.com/book/en/v2", k: "Kitob", l: "EN" },
        { t: "Learn Git Branching — o'yin shaklida", u: "https://learngitbranching.js.org", k: "Interaktiv", l: "EN" }
      ],
      tasks: [
        {
          id: "git-1", title: "Birinchi repozitoriy", mins: 15, type: "code", min: 30,
          brief: "Yangi repozitoriy yarating, {{README.md}} faylini qo'shing, commit qiling va GitHub'dagi masofaviy repozitoriyga yuboring. Buyruqlarni tartib bilan, har birini yangi qatordan yozing.",
          criteria: [
            { t: "Repozitoriy yaratilgan ({{git init}})", re: /git\s+init/, hint: "git init" },
            { t: "Fayl qo'shilgan ({{git add}})", re: /git\s+add/, hint: "git add README.md" },
            { t: "Commit qilingan ({{git commit}})", re: /git\s+commit/, hint: "git commit -m \"Birinchi commit\"" },
            { t: "Masofaviy manzil ulangan ({{git remote add}})", re: /git\s+remote\s+add/, hint: "git remote add origin <manzil>" },
            { t: "Yuborilgan ({{git push}})", re: /git\s+push/, hint: "git push -u origin main" }
          ]
        },
        {
          id: "git-2", title: "Branch va merge", mins: 20, type: "code", min: 40,
          brief: "{{feature/login}} nomli branch yarating, unda o'zgarish qilib commit qiling va uni {{main}} ga birlashtiring (merge). Buyruqlarni tartib bilan yozing.",
          criteria: [
            { t: "Branch nomi {{feature/login}}", re: /feature\/login/, hint: "Branch nomini aynan shunday yozing." },
            { t: "Branch yaratilgan", re: /git\s+(checkout\s+-b|switch\s+-c|branch)\b/, hint: "git switch -c feature/login" },
            { t: "Commit qilingan", re: /git\s+commit/, hint: "git commit -m \"...\"" },
            { t: "{{main}} ga qaytilgan", re: /git\s+(checkout|switch)\s+main/, hint: "git switch main" },
            { t: "Birlashtirilgan ({{git merge}})", re: /git\s+merge/, hint: "git merge feature/login" }
          ]
        }
      ]
    },

    docker: {
      why: "Ilovani istalgan kompyuterda bir xil ishga tushirish uchun. Ko'p kompaniyalar Docker'siz joylashtirishni tasavvur ham qilmaydi.",
      hours: 10,
      resources: [
        { t: "Docker: Get Started", u: "https://docs.docker.com/get-started/", k: "Hujjat", l: "EN" },
        { t: "Play with Docker — brauzerda mashq", u: "https://labs.play-with-docker.com", k: "Interaktiv", l: "EN" }
      ],
      tasks: [
        {
          id: "docker-1", title: "Dockerfile yozish", mins: 25, type: "code", min: 50,
          brief: "Python ilovasi uchun {{Dockerfile}} yozing: {{python:3.12-slim}} asosida, {{requirements.txt}} dagi kutubxonalar o'rnatilsin va {{app.py}} ishga tushsin.",
          criteria: [
            { t: "Asos tasvir ({{FROM python}}) ko'rsatilgan", re: /^\s*FROM\s+python/im, hint: "FROM python:3.12-slim" },
            { t: "Fayllar nusxalangan ({{COPY}})", re: /^\s*COPY\b/im, hint: "COPY . /app" },
            { t: "Kutubxonalar o'rnatilgan ({{pip install}})", re: /pip\s+install/, hint: "RUN pip install -r requirements.txt" },
            { t: "Ishga tushirish buyrug'i ({{CMD}})", re: /^\s*(CMD|ENTRYPOINT)\b/im, hint: "CMD [\"python\", \"app.py\"]" }
          ]
        },
        {
          id: "docker-2", title: "Docker Compose", mins: 25, type: "code", min: 60,
          brief: "Ilova va PostgreSQL xizmatlari uchun {{docker-compose.yml}} yozing. Ma'lumotlar {{volume}} da saqlansin.",
          criteria: [
            { t: "{{services}} bo'limi bor", re: /services\s*:/i, hint: "services: bilan boshlang." },
            { t: "{{postgres}} xizmati bor", re: /postgres/i, hint: "image: postgres:16" },
            { t: "Ma'lumotlar {{volumes}} da saqlanadi", re: /volumes\s*:/i, hint: "volumes: bo'limini qo'shing." },
            { t: "{{ports}} yoki {{depends_on}} ko'rsatilgan", re: /(ports|depends_on)\s*:/i, hint: "ports: yoki depends_on: yozing." }
          ]
        }
      ]
    },

    linux: {
      why: "Serverlarning deyarli hammasi Linux'da ishlaydi. Terminalda erkin ishlay olish backend dasturchining kundalik ko'nikmasi.",
      hours: 10,
      resources: [
        { t: "The Linux Command Line — kitob", u: "https://linuxcommand.org/tlcl.php", k: "Kitob", l: "EN" },
        { t: "freeCodeCamp — o'quv materiallari", u: "https://www.freecodecamp.org", k: "Kurslar", l: "EN" }
      ],
      tasks: [
        {
          id: "linux-1", title: "Fayl va papkalar", mins: 15, type: "code", min: 30,
          brief: "Home papkangizda {{proyekt}} papkasini yarating, ichida {{notes.txt}} faylini yarating va unga {{salom}} so'zini yozing, so'ng fayl mazmunini ekranga chiqaring. Buyruqlarni yozing.",
          criteria: [
            { t: "{{proyekt}} papkasi yaratilgan ({{mkdir}})", re: /mkdir\s+(-p\s+)?\S*proyekt/i, hint: "mkdir proyekt" },
            { t: "{{notes.txt}} yaratilib, matn yozilgan", all: [/notes\.txt/, /(echo|printf|touch|tee|cat\s*>)/], hint: "echo salom > notes.txt" },
            { t: "Mazmun ko'rsatilgan ({{cat}})", re: /\bcat\s+\S*notes\.txt/i, hint: "cat notes.txt" }
          ]
        },
        {
          id: "linux-2", title: "Qidirish va filtrlash", mins: 15, type: "code", min: 20,
          brief: "{{app.log}} faylidan {{ERROR}} so'zi bor qatorlarni toping va ularning sonini chiqaring. Buyruqni yozing.",
          criteria: [
            { t: "Qidirish ({{grep}}) ishlatilgan", re: /\bgrep\b/, hint: "grep ERROR app.log" },
            { t: "{{ERROR}} so'zi qidirilgan", re: /ERROR/, hint: "Qidiruv so'zi ERROR bo'lsin." },
            { t: "Qatorlar soni hisoblangan ({{wc -l}} yoki {{-c}})", re: /(wc\s+-l|-c\b)/, hint: "| wc -l yoki grep -c" }
          ]
        }
      ]
    },

    rest: {
      why: "Frontend, mobil ilova va boshqa xizmatlar server bilan aynan REST API orqali gaplashadi. Uni loyihalash va ulashni bilish shart.",
      hours: 10,
      resources: [
        { t: "MDN: HTTP'ga umumiy nazar", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", k: "Hujjat", l: "EN" },
        { t: "REST API darsligi", u: "https://restfulapi.net", k: "Darslik", l: "EN" }
      ],
      tasks: [
        {
          id: "rest-1", title: "Endpoint'larni loyihalash", mins: 15, type: "text", min: 40,
          brief: "Vazifalar (tasks) ro'yxati uchun REST endpoint'larni yozing: ro'yxat, bitta vazifa, yaratish, yangilash va o'chirish. Har biriga HTTP metodini ko'rsating.",
          ph: "Masalan:\nGET /tasks\n...",
          criteria: [
            { t: "Ro'yxat va bitta vazifa uchun {{GET}}", re: /GET/, hint: "GET /tasks va GET /tasks/{id}" },
            { t: "Yaratish uchun {{POST}}", re: /POST/, hint: "POST /tasks" },
            { t: "Yangilash uchun {{PUT}} yoki {{PATCH}}", re: /(PUT|PATCH)/, hint: "PUT /tasks/{id}" },
            { t: "O'chirish uchun {{DELETE}}", re: /DELETE/, hint: "DELETE /tasks/{id}" },
            { t: "Manzil {{/tasks}} dan boshlanadi", re: /\/tasks/, hint: "Resurs nomini ko'plikda yozing: /tasks" }
          ]
        },
        {
          id: "rest-2", title: "HTTP status kodlari", mins: 10, type: "text", min: 20,
          brief: "Quyidagi holatlarga mos HTTP status kodlarini yozing:\n1) yangi yozuv yaratildi\n2) yozuv topilmadi\n3) so'rov noto'g'ri\n4) avtorizatsiya talab qilinadi",
          ph: "1) ...\n2) ...",
          criteria: [
            { t: "Yaratildi: {{201}}", re: /201/, hint: "Muvaffaqiyatli yaratish kodi 201." },
            { t: "Topilmadi: {{404}}", re: /404/, hint: "Topilmadi — 404." },
            { t: "Noto'g'ri so'rov: {{400}}", re: /400/, hint: "Noto'g'ri so'rov — 400." },
            { t: "Avtorizatsiya: {{401}}", re: /401/, hint: "Avtorizatsiya talab qilinadi — 401." }
          ]
        }
      ]
    },

    nodejs: {
      why: "JavaScript'ni server tomonida ishlatish imkonini beradi. Frontend va backend uchun bitta til — fullstack yo'lining qisqa yo'li.",
      hours: 15,
      resources: [
        { t: "Node.js: o'rganish bo'limi", u: "https://nodejs.org/en/learn", k: "Hujjat", l: "EN" },
        { t: "Express.js rasmiy sayti", u: "https://expressjs.com", k: "Hujjat", l: "EN" }
      ],
      tasks: [
        {
          id: "nodejs-1", title: "Oddiy Express server", mins: 20, type: "code", min: 60,
          brief: "Express yordamida {{GET /health}} so'roviga JSON ko'rinishida {{status}} maydoni {{ok}} bo'lgan javob qaytaradigan server yozing va uni 3000-portda ishga tushiring.",
          criteria: [
            { t: "{{express}} ulangan", re: /(require\(\s*['"]express['"]\s*\)|from\s+['"]express['"])/, hint: "const express = require('express');" },
            { t: "{{app.get}} bilan marshrut yozilgan", re: /app\.get\s*\(/, hint: "app.get('/health', (req, res) => ...)" },
            { t: "Manzil {{/health}}", re: /\/health/, hint: "Manzil '/health' bo'lsin." },
            { t: "Server {{listen}} bilan ishga tushirilgan", re: /listen\s*\(/, hint: "app.listen(3000)" }
          ]
        },
        {
          id: "nodejs-2", title: "Middleware", mins: 20, type: "code", min: 60,
          brief: "Har bir so'rovning metodini va yo'lini konsolga chiqaradigan {{middleware}} yozing va uni ilovaga ulang.",
          criteria: [
            { t: "{{app.use}} bilan ulangan", re: /app\.use\s*\(/, hint: "app.use((req, res, next) => ...)" },
            { t: "{{next()}} chaqirilgan", re: /\bnext\s*\(\s*\)/, hint: "Oxirida next() ni chaqiring." },
            { t: "{{console.log}} ishlatilgan", re: /console\.log/, hint: "console.log(...)" },
            { t: "Metod yoki yo'l chiqarilgan", re: /(req\.method|req\.url|req\.path)/, hint: "req.method va req.url dan foydalaning." }
          ]
        }
      ]
    },

    english: {
      why: "Texnik hujjatlar, xatolar tavsifi va ko'p vakansiyalar ingliz tilida. O'qiy olish — eng muhim, so'ng yozish va gapirish.",
      hours: 30,
      resources: [
        { t: "BBC Learning English", u: "https://www.bbc.co.uk/learningenglish", k: "Kurs", l: "EN" },
        { t: "Cambridge Dictionary", u: "https://dictionary.cambridge.org", k: "Lug'at", l: "EN" }
      ],
      tasks: [
        {
          id: "english-1", title: "Texnik gapni tarjima qilish", mins: 10, type: "text", min: 20,
          brief: "Quyidagi gapni o'zbek tiliga tarjima qiling:\n“The function returns null if the user is not found.”",
          ph: "Tarjimangiz…",
          criteria: [
            { t: "«function» to'g'ri tarjima qilingan", re: /funksiya/i, hint: "function — funksiya." },
            { t: "{{null}} saqlangan", re: /null/i, hint: "null so'zi o'zgarmaydi." },
            { t: "Shart ma'nosi berilgan (topilmasa…)", re: /(topilmasa|topilmagan|topilmaydi|bo'lmasa|mavjud emas)/i, hint: "«…topilmasa» kabi shart gap tuzing." }
          ]
        },
        {
          id: "english-2", title: "O'zingiz haqingizda", mins: 15, type: "text", min: 60,
          brief: "Ingliz tilida o'zingiz va tanlagan yo'nalishingiz haqida kamida 3 ta gap yozing.",
          ph: "My name is … I want to work as …",
          criteria: [
            { t: "Kamida 3 ta gap", fn: function (a) { return sentences(a) >= 3; }, hint: "Har bir gapni nuqta bilan tugallang." },
            { t: "Matn ingliz tilida yozilgan", fn: function (a) { return count(a.toLowerCase(), /\b(the|and|my|i|am|is|are|want|to|in|with|learn|work|study)\b/g) >= 4; }, hint: "Gaplarni to'liq ingliz tilida yozing." }
          ]
        }
      ]
    }
  };

  /* O'quv rejasi tayyor bo'lmagan ko'nikmalar uchun umumiy topshiriqlar */
  var genCache = {};
  D.genericTasks = function (skill) {
    if (genCache[skill.id]) return genCache[skill.id];
    var nm = skill.name;
    var key = nm.toLowerCase().split(/[\/ ]/)[0];
    var list = [
      {
        id: skill.id + "-g1", title: nm + ": asosiy tushunchalar", mins: 20, type: "text", min: 200,
        brief: nm + " nima uchun ishlatilishini, qanday ishlashini va qayerlarda qo'llanishini o'z so'zlaringiz bilan yozing. Kamida 5 ta to'liq gap bo'lsin.",
        ph: "Fikrlaringizni shu yerga yozing…",
        criteria: [
          { t: "Kamida 5 ta gap yozilgan", fn: function (a) { return sentences(a) >= 5; }, hint: "Har bir fikrni nuqta bilan tugallang." },
          { t: "Mavzu nomi ({{" + nm + "}}) tilga olingan", fn: function (a) { return a.toLowerCase().indexOf(key) !== -1; }, hint: "Matnda mavzu nomini ishlating." }
        ]
      },
      {
        id: skill.id + "-g2", title: nm + ": mini-loyiha", mins: 60, type: "link", min: 10,
        brief: nm + " yordamida kichik loyiha yarating (masalan, vazifalar ro'yxati). Kodni GitHub'ga joylang va repozitoriy havolasini yuboring.",
        ph: "https://github.com/foydalanuvchi/loyiha",
        criteria: [
          { t: "To'g'ri GitHub repozitoriy havolasi", fn: repoUrl, hint: "Havola https://github.com/ism/repo ko'rinishida bo'lsin." }
        ]
      }
    ];
    genCache[skill.id] = list;
    return list;
  };

  /* ---------- Kompaniyalardan real topshiriqlar (NAMUNA kompaniyalar) ---------- */
  D.JOBS = [
    {
      id: "j1", company: "Namuna IT", initial: "N", c1: "#3355ff", c2: "#7c93ff",
      title: "Foydalanuvchilar ro'yxati uchun REST endpoint", skills: ["python", "rest"], hours: 3, level: "Boshlang'ich",
      brief: "Kichik loyihamiz uchun foydalanuvchilar ro'yxatini qaytaradigan va yangi foydalanuvchi qo'shadigan ikkita endpoint kerak. Ma'lumotlar vaqtincha xotirada (ro'yxatda) saqlansa bo'ladi.",
      deliver: ["GitHub repozitoriy havolasi", "README faylida ishga tushirish yo'riqnomasi", "Kamida bitta test"]
    },
    {
      id: "j2", company: "Demo Soft", initial: "D", c1: "#0e9f6e", c2: "#6ee7b7",
      title: "Mahsulot kartasi sahifasi", skills: ["htmlcss"], hours: 2, level: "Boshlang'ich",
      brief: "Maket asosida mahsulot kartasi sahifasini HTML va CSS bilan tayyorlang. Sahifa telefonda ham, kompyuterda ham to'g'ri ko'rinishi kerak.",
      deliver: ["GitHub repozitoriy havolasi", "Telefon va kompyuter ko'rinishining skrinshoti"]
    },
    {
      id: "j3", company: "Namuna Data", initial: "N", c1: "#f59e0b", c2: "#fcd34d",
      title: "Savdo hisobotini SQL bilan tayyorlash", skills: ["sql"], hours: 2, level: "O'rta",
      brief: "Buyurtmalar jadvalidan oylik savdo hisobotini (har bir oy bo'yicha buyurtmalar soni va umumiy summa) chiqaradigan SQL so'rov yozing.",
      deliver: ["SQL so'rov fayli (GitHub havolasi)", "Natijaning qisqa izohi"]
    }
  ];
  D.job = function (id) {
    for (var i = 0; i < D.JOBS.length; i++) { if (D.JOBS[i].id === id) return D.JOBS[i]; }
    return null;
  };

  /* ---------- Namuna vakansiya va namuna holat ---------- */
  D.SAMPLE_VACANCY = [
    "Junior Python dasturchi (Backend)",
    "Namuna IT jamoasiga backend yo'nalishida ishlaydigan junior dasturchi kerak.",
    "",
    "Talablar:",
    "- Python tilini yaxshi bilish",
    "- SQL va PostgreSQL bilan ishlash tajribasi",
    "- Git va GitHub'dan foydalana olish",
    "- REST API yaratish va ulash",
    "- Linux terminalida ishlay olish",
    "- Ingliz tilida texnik hujjatlarni o'qiy olish",
    "- Tajriba: kamida 1 yil yoki shunga teng loyihalar",
    "",
    "Afzallik:",
    "- Docker asoslarini bilish",
    "- Mustaqil o'rganishga qiziqish",
    "",
    "Biz taklif qilamiz:",
    "- Mentor yordami va qulay ish jadvali"
  ].join("\n");

  D.demoState = function (user) {
    var now = new Date();
    function ago(days, hour) {
      var x = new Date(now.getTime());
      x.setDate(x.getDate() - days);
      x.setHours(hour, 0, 0, 0);
      return x.toISOString();
    }
    return {
      v: 1, onboarded: true, demo: true, recommended: false,
      resume: {
        name: (user && user.first) || "Ali", track: "backend", years: 0.5,
        skills: ["python", "git", "htmlcss", "javascript"],
        about: "Universitetda 3-kurs talabasiman. Python'da Telegram bot va kichik veb-sayt yozganman.",
        source: "demo", updatedAt: now.toISOString()
      },
      target: A.engine.analyze(D.SAMPLE_VACANCY),
      done: {
        "linux-1": { at: ago(1, 10), answer: "mkdir ~/proyekt\ncd ~/proyekt\necho salom > notes.txt\ncat notes.txt" },
        "linux-2": { at: ago(1, 16), answer: "grep ERROR app.log | wc -l" },
        "rest-1": { at: ago(0, 9), answer: "GET /tasks\nGET /tasks/{id}\nPOST /tasks\nPUT /tasks/{id}\nDELETE /tasks/{id}" }
      },
      jobs: { j3: { status: "verified", at: ago(3, 15), link: "https://github.com/namuna/savdo-hisobot" } }
    };
  };
})();
