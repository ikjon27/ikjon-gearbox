/* IKJON languages: one language choice for the whole site.
   1. Uses our own Uzbek / Russian text where the page has it.
   2. For other languages, uses the translator built into the browser (the text stays on the device).
   3. Where neither exists, shows how to turn on the browser's own page translation.
   Options on the script tag:
     data-dict="/rehab/i18n/"  folder with uz.json / ru.json: { "English text": "translation" }
     data-own="en,uz,ru"       languages the page or app already offers by itself
     data-button="selector"    where to put the language button (default: a button at the end of the page)
     data-app                  an app: never offer the Google copy of the page, its saved data would be missing */
(function () {
  "use strict";
  var me = document.currentScript, doc = document, root = doc.documentElement, KEY = "ikjon-lang";
  var dictDir = me.getAttribute("data-dict"), own = (me.getAttribute("data-own") || "en").split(","), isApp = me.hasAttribute("data-app");
  var DICT = dictDir ? ["uz", "ru"] : [];
  var pageLang = (root.lang || "en").slice(0, 2);
  /* languages the browser's own translator knows (Chrome list, December 2026) plus others people can use through page translation */
  var NAMES = {en:"English",uz:"O‘zbekcha",ru:"Русский",ar:"العربية",az:"Azərbaycanca",bg:"Български",bn:"বাংলা",cs:"Čeština",da:"Dansk",de:"Deutsch",el:"Ελληνικά",es:"Español",et:"Eesti",fa:"فارسی",fi:"Suomi",fr:"Français",he:"עברית",hi:"हिन्दी",hr:"Hrvatski",hu:"Magyar",hy:"Հայերեն",id:"Bahasa Indonesia",it:"Italiano",ja:"日本語",ka:"ქართული",kk:"Қазақша",kn:"ಕನ್ನಡ",ko:"한국어",ky:"Кыргызча",lt:"Lietuvių",lv:"Latviešu",mn:"Монгол",mr:"मराठी",ms:"Bahasa Melayu",nl:"Nederlands",no:"Norsk",pl:"Polski",pt:"Português",ro:"Română",sk:"Slovenčina",sl:"Slovenščina",sq:"Shqip",sr:"Српски",sv:"Svenska",sw:"Kiswahili",ta:"தமிழ்",te:"తెలుగు",tg:"Тоҷикӣ",th:"ไทย",tk:"Türkmençe",tr:"Türkçe",uk:"Українська",ur:"اردو",vi:"Tiếng Việt",zh:"简体中文","zh-Hant":"繁體中文"};
  var NATIVE = {}; Object.keys(NAMES).forEach(function (k) { NATIVE[NAMES[k]] = 1; }); NATIVE["O'zbekcha"] = 1;
  var RTL = {ar:1, fa:1, he:1, ur:1};
  /* [question, yes, no, title, how to do it in the browser, machine translation note] */
  var T = {
    en:["Read this page in English?","Yes","No, thanks","Language","Open your browser menu (⋮, ⋯ or “aA”) and tap “Translate”. Then choose your language.","Machine translation. It can contain mistakes. For health questions, ask a doctor or physio."],
    uz:["Bu sahifani o‘zbekcha o‘qiysizmi?","Ha","Yo‘q, rahmat","Til","Brauzer menyusini (⋮, ⋯ yoki “aA”) oching va “Tarjima qilish” (Translate) ni bosing. Keyin tilingizni tanlang.","Mashina tarjimasi. Unda xatolar bo‘lishi mumkin. Sog‘liq bo‘yicha savollaringizni shifokorga bering."],
    ru:["Показать эту страницу на русском?","Да","Нет, спасибо","Язык","Откройте меню браузера (⋮, ⋯ или «aA») и нажмите «Перевести». Затем выберите язык.","Машинный перевод. В нём могут быть ошибки. С вопросами о здоровье обращайтесь к врачу."],
    tr:["Bu sayfayı Türkçe okumak ister misiniz?","Evet","Hayır","Dil","Tarayıcı menüsünü (⋮, ⋯ veya “aA”) açın ve “Çevir”e dokunun. Sonra dilinizi seçin.","Makine çevirisi. Hata içerebilir. Sağlık soruları için doktora danışın."],
    kk:["Бұл бетті қазақша оқисыз ба?","Иә","Жоқ, рақмет","Тіл","Браузер мәзірін (⋮, ⋯ немесе «aA») ашып, «Аудару» түймесін басыңыз. Содан кейін тілді таңдаңыз.","Машиналық аударма. Қателер болуы мүмкін. Денсаулық туралы сұрақтарды дәрігерге қойыңыз."],
    de:["Diese Seite auf Deutsch lesen?","Ja","Nein, danke","Sprache","Öffnen Sie das Browser-Menü (⋮, ⋯ oder „aA“) und tippen Sie auf „Übersetzen“. Wählen Sie dann Ihre Sprache.","Maschinelle Übersetzung. Sie kann Fehler enthalten. Fragen Sie bei Gesundheitsthemen einen Arzt."],
    fr:["Lire cette page en français ?","Oui","Non, merci","Langue","Ouvrez le menu du navigateur (⋮, ⋯ ou « aA ») et touchez « Traduire ». Choisissez ensuite votre langue.","Traduction automatique. Elle peut contenir des erreurs. Pour la santé, demandez à un médecin."],
    es:["¿Leer esta página en español?","Sí","No, gracias","Idioma","Abra el menú del navegador (⋮, ⋯ o «aA») y toque «Traducir». Después elija su idioma.","Traducción automática. Puede contener errores. Para dudas de salud, consulte a un médico."],
    pt:["Ler esta página em português?","Sim","Não, obrigado","Idioma","Abra o menu do navegador (⋮, ⋯ ou “aA”) e toque em “Traduzir”. Depois escolha o seu idioma.","Tradução automática. Pode conter erros. Para dúvidas de saúde, consulte um médico."],
    it:["Leggere questa pagina in italiano?","Sì","No, grazie","Lingua","Apri il menu del browser (⋮, ⋯ o “aA”) e tocca “Traduci”. Poi scegli la tua lingua.","Traduzione automatica. Può contenere errori. Per la salute, chiedi a un medico."],
    pl:["Czytać tę stronę po polsku?","Tak","Nie, dziękuję","Język","Otwórz menu przeglądarki (⋮, ⋯ lub „aA”) i wybierz „Przetłumacz”. Potem wybierz język.","Tłumaczenie maszynowe. Może zawierać błędy. W sprawach zdrowia zapytaj lekarza."],
    uk:["Показати цю сторінку українською?","Так","Ні, дякую","Мова","Відкрийте меню браузера (⋮, ⋯ або «aA») і натисніть «Перекласти». Потім виберіть мову.","Машинний переклад. Він може містити помилки. З питаннями про здоров’я звертайтеся до лікаря."],
    ar:["هل تريد قراءة هذه الصفحة بالعربية؟","نعم","لا، شكرًا","اللغة","افتح قائمة المتصفح (⋮ أو ⋯ أو «aA») واضغط على «ترجمة». ثم اختر لغتك.","ترجمة آلية قد تحتوي على أخطاء. اسأل الطبيب عن الأمور الصحية."],
    hi:["क्या आप यह पेज हिन्दी में पढ़ना चाहते हैं?","हाँ","नहीं, धन्यवाद","भाषा","ब्राउज़र मेनू (⋮, ⋯ या “aA”) खोलें और “अनुवाद करें” दबाएँ। फिर अपनी भाषा चुनें।","मशीन अनुवाद। इसमें गलतियाँ हो सकती हैं। स्वास्थ्य के सवाल डॉक्टर से पूछें।"],
    zh:["要用中文阅读此页面吗？","是","不用，谢谢","语言","打开浏览器菜单（⋮、⋯ 或“aA”），点“翻译”，然后选择您的语言。","机器翻译，可能有错误。健康问题请咨询医生。"],
    ja:["このページを日本語で読みますか？","はい","いいえ","言語","ブラウザのメニュー（⋮、⋯、または「aA」）を開き、「翻訳」をタップして言語を選んでください。","機械翻訳です。間違いを含むことがあります。健康については医師に相談してください。"],
    ko:["이 페이지를 한국어로 읽으시겠어요?","예","아니요","언어","브라우저 메뉴(⋮, ⋯ 또는 “aA”)를 열고 “번역”을 누른 다음 언어를 선택하세요.","기계 번역이며 오류가 있을 수 있습니다. 건강 문제는 의사에게 문의하세요."]
  };
  function code(l) { l = String(l || ""); if (/^zh[-_](hant|tw|hk|mo)/i.test(l)) return "zh-Hant"; l = l.slice(0, 2).toLowerCase(); if (l === "nb" || l === "nn") l = "no"; if (l === "iw") l = "he"; return NAMES[l] ? l : ""; }
  function get() { try { return code(localStorage.getItem(KEY)); } catch (e) { return ""; } }
  function put(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }
  function txt(l, i) { return (T[l === "zh-Hant" ? "zh" : l] || T.en)[i]; }
  var device = "", prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
  for (var i = 0; i < prefs.length && !device; i++) device = code(prefs[i]);
  device = device || "en";

  /* ---------- changing the words on the page ---------- */
  var active = "", map = null, tx = null, memo = {}, missing = new Set(), pats = [];
  var SKIP = {SCRIPT:1, STYLE:1, NOSCRIPT:1, TEXTAREA:1, CODE:1, PRE:1};
  var ATTR = ["placeholder", "aria-label", "title", "alt"];
  function norm(s) { return s.replace(/\s+/g, " ").trim(); }
  function fill(v, nums) { var n = 0; return v.replace(/\{(\d)\}|#/g, function (m, d) { return d ? nums[d - 1] : nums[n++]; }); }
  function look(s) {
    if (map[s] != null) return map[s];
    var nums = s.match(/\d+(?:[.,:]\d+)*/g);
    if (/^[a-z]/.test(s)) { var up = look(s.charAt(0).toUpperCase() + s.slice(1)); if (up != null) return up.charAt(0).toLowerCase() + up.slice(1); }
    if (nums) { var k = s.replace(/\d+(?:[.,:]\d+)*/g, "#"); if (map[k] != null) return fill(map[k], nums); }
    return null;
  }
  function word(s) {                                     /* s is normalised; returns null when nothing is known */
    var r = look(s), m, j;
    if (r != null) return r;
    if (!/[A-Za-z]{2}/.test(s)) return s;
    for (j = 0; j < pats.length; j++) if ((m = s.match(pats[j][0]))) {
      var ok = true, out = pats[j][1].replace(/\{([a-z])\}/g, function (_, c) { var v = word(m[pats[j][2].indexOf(c) + 1]); if (v == null) ok = false; return v; });
      if (ok) return out;
    }
    var seps = [" · ", " — ", " | ", " → ", ": ", "; ", ", ", " / "];
    for (j = 0; j < seps.length; j++) if (s.indexOf(seps[j]) > 0) {
      var ps = s.split(seps[j]).map(function (p) { return word(p.trim()); });
      if (ps.indexOf(null) < 0) return ps.join(seps[j]);
    }
    if ((m = s.match(/^([^A-Za-z0-9]*)([\s\S]*?)([^A-Za-z0-9)%]*)$/)) && (m[1] || m[3]) && m[2]) { r = word(m[2]); if (r != null) return m[1] + r + m[3]; }
    return null;
  }
  function tr(s) {
    if (!map || !s) return s;
    var k = norm(s); if (!k) return s;
    if (!(k in memo)) { memo[k] = word(k); if (memo[k] == null) missing.add(k); }
    return memo[k] == null ? s : s.match(/^\s*/)[0] + memo[k] + s.match(/\s*$/)[0];
  }
  var queue = new Map(), busy = false;
  async function pump() {
    if (busy) return; busy = true;
    while (queue.size) {
      var k = queue.keys().next().value, set = queue.get(k); queue.delete(k);
      try { memo[k] = await tx.translate(k); } catch (e) { memo[k] = k; }
      set.forEach(function (f) { f(memo[k]); });
    }
    busy = false;
  }
  function swap(read, write, box) {
    var now = read(); if (now == null || now === box.t) return;
    if (!/\p{L}/u.test(now)) return;
    box.o = now;
    if (map) { var r = tr(now); box.t = r; if (r !== now) write(r); return; }
    var k = norm(now); if (/^([A-Z]{2}|IKJON|BUILD • IMPROVE • GROW)$/.test(k) || NATIVE[k]) return;
    var wrap = function (v) { if (box.o !== now || read() !== now) return; box.t = now.match(/^\s*/)[0] + v + now.match(/\s*$/)[0]; write(box.t); };
    if (k in memo) { wrap(memo[k]); return; }
    if (!queue.has(k)) queue.set(k, []); queue.get(k).push(wrap); pump();
  }
  var boxes = new WeakMap();
  function box(n, a) { var b = boxes.get(n); if (!b) boxes.set(n, b = {}); return b[a] || (b[a] = {}); }
  function off(el, at) { return !el || (SKIP[el.nodeName.toUpperCase()] && !(at && el.nodeName === "TEXTAREA")) || (el.closest && el.closest('.notranslate,[translate="no"],#ikl' + (map ? ",.legal" : ""))); }
  function attrs(el) { ATTR.forEach(function (a) { if (el.hasAttribute(a)) swap(function () { return el.getAttribute(a); }, function (v) { el.setAttribute(a, v); }, box(el, a)); }); }
  function text(n) { if (n.nodeValue.trim()) swap(function () { return n.nodeValue; }, function (v) { n.nodeValue = v; }, box(n, "#")); }
  function walk(n) {
    if (n.nodeType === 3) { if (!off(n.parentElement)) text(n); return; }
    if (n.nodeType !== 1 || off(n, 1)) return;
    attrs(n); if (!off(n)) for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  function start() {
    walk(doc.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "childList") m.addedNodes.forEach(walk);
        else if (m.type === "characterData") { if (!off(m.target.parentElement)) text(m.target); }
        else if (!off(m.target, 1)) attrs(m.target);
      });
    }).observe(doc.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR});
    root.lang = active; if (RTL[active]) root.dir = "rtl";
  }
  async function useDict(l) {
    active = l; root.style.visibility = "hidden";
    var show = function () { root.style.visibility = ""; }, t = setTimeout(show, 2500);
    try {
      var d = await (await fetch(dictDir + l + ".json")).json(); map = d;
      Object.keys(d).forEach(function (k) {
        if (!/\{[a-z]\}/.test(k)) return;
        var names = [], re = k.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{([a-z])\}/g, function (_, c) { names.push(c); return "(.+?)"; });
        pats.push([new RegExp("^" + re + "$"), d[k], names]);
      });
      start();
      dispatchEvent(new CustomEvent("ikjon-lang"));
    } catch (e) { active = ""; map = null; }
    clearTimeout(t); show();
  }
  async function engine(l) {                              /* "available", "downloadable", "downloading" or "" */
    if (!("Translator" in self)) return "";
    try { var a = await Promise.race([Translator.availability({sourceLanguage: pageLang, targetLanguage: l}), new Promise(function (r) { setTimeout(r, 2500, "unavailable"); })]); return a === "unavailable" ? "" : a; } catch (e) { return ""; }
  }
  async function useBrowser(l, onProgress) {
    var moved = Date.now(), made = Translator.create({sourceLanguage: pageLang, targetLanguage: l, monitor: function (m) { m.addEventListener("downloadprogress", function (e) { moved = Date.now(); onProgress && onProgress(Math.round(e.loaded * 100)); }); }});
    /* give up when the download has stood still for 25 seconds */
    var stuck = new Promise(function (_, no) { var t = setInterval(function () { if (Date.now() - moved > 25000) { clearInterval(t); no(new Error("stuck")); } }, 1000); made.then(function () { clearInterval(t); }, function () { clearInterval(t); }); });
    tx = await Promise.race([made, stuck]);
    active = l; start(); note(l);
  }

  /* ---------- bar, button and language list ---------- */
  var ui;
  function el(tag, props, kids) { var x = doc.createElement(tag); Object.keys(props || {}).forEach(function (k) { if (k === "text") x.textContent = props[k]; else if (k === "on") x.addEventListener("click", props[k]); else x.setAttribute(k, props[k]); }); (kids || []).forEach(function (c) { x.appendChild(c); }); return x; }
  function host() {
    if (ui) return ui;
    doc.head.appendChild(el("style", {text:
      "#ikl{position:fixed;left:0;right:0;bottom:0;z-index:9999;font:16px/1.45 system-ui,sans-serif;pointer-events:none}#ikl>div{pointer-events:auto;box-sizing:border-box;max-width:560px;margin:0 auto 12px;width:calc(100% - 24px);background:#12304b;color:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.35)}" +
      "#ikl p{margin:0 0 10px;color:#fff;max-width:none}#ikl .r{display:flex;flex-wrap:wrap;gap:8px}#ikl button,#ikl a.b{font:700 16px system-ui,sans-serif;min-height:44px;padding:9px 16px;border-radius:10px;border:0;background:#f9fbb4;color:#12304b;cursor:pointer;text-decoration:none;box-sizing:border-box}#ikl button.g{background:transparent;color:#fff;border:1.5px solid #7f9bb0}" +
      "#ikl input{box-sizing:border-box;width:100%;min-height:44px;font:16px system-ui,sans-serif;border:0;border-radius:10px;padding:8px 12px;margin:0 0 10px;color:#12304b;background:#fff}#ikl .l{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-height:46vh;overflow:auto;margin-bottom:10px}#ikl .l button{background:#1f4868;color:#fff;text-align:start;font-weight:600}#ikl .l button[aria-pressed=true]{background:#f9fbb4;color:#12304b}#ikl :focus-visible,.ikl-b:focus-visible{outline:3px solid #ff9a3d;outline-offset:2px}" +
      ".ikl-b{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;min-width:40px;padding:6px 10px;font:700 15px system-ui,sans-serif;border:1.5px solid currentColor;border-radius:10px;background:transparent;color:inherit;cursor:pointer;flex:none}@media(max-width:480px){.langs a{padding-left:8px!important;padding-right:8px!important}.hr{gap:6px!important}.langs .ikl-b{min-width:32px!important}}.langs .ikl-b{border:0;padding:0;min-width:36px;min-height:32px;color:#fff}.nav .ikl-b span{font-weight:700}.ikl-f{display:block;text-align:center;padding:14px}@media print{#ikl,.ikl-b{display:none!important}}"}));
    ui = el("div", {id: "ikl", translate: "no", "class": "notranslate"}); doc.body.appendChild(ui); return ui;
  }
  function close() { if (ui) ui.textContent = ""; }
  function card(l, kids) { host(); close(); ui.appendChild(el("div", {role: "dialog", "aria-label": txt(l, 3), lang: l, dir: RTL[l] ? "rtl" : "ltr"}, kids)); }
  function note(l) {
    try { if (sessionStorage.getItem("ikl-note") === l) return; sessionStorage.setItem("ikl-note", l); } catch (e) {}
    card(l, [el("p", {text: txt(l, 5)}), el("div", {"class": "r"}, [el("button", {type: "button", text: "OK", on: close}), el("button", {type: "button", "class": "g", text: "English", on: function () { choose("en"); }})])]);
  }
  function links() { var o = {}; doc.querySelectorAll("a[hreflang],link[rel=alternate][hreflang]").forEach(function (a) { var c = code(a.getAttribute("hreflang")); if (c && !o[c]) o[c] = new URL(a.getAttribute("href"), location.href).pathname; }); return o; }
  function help(l) {
    var kids = [el("p", {text: txt(l, 4)})], r = [];
    if (!isApp && /^https/.test(location.protocol)) r.push(el("a", {"class": "b", rel: "noopener", target: "_blank", href: "https://translate.google.com/translate?sl=" + pageLang + "&tl=" + (l === "zh" ? "zh-CN" : l === "zh-Hant" ? "zh-TW" : l) + "&u=" + encodeURIComponent(location.origin + location.pathname), text: "Google Translate ↗"}));
    r.push(el("button", {type: "button", "class": r.length ? "g" : "", text: "OK", on: close}));
    kids.push(el("div", {"class": "r"}, r)); card(l, kids);
  }
  async function choose(l) {
    put(l);
    var ln = links();
    if (ln[l] && l !== pageLang) { location.href = ln[l]; return; }
    if (DICT.indexOf(l) >= 0 || l === "en") { if (own.indexOf(l) >= 0) setOwn(l); else location.reload(); return; }
    if (own.indexOf(l) >= 0) { setOwn(l); return; }
    var a = await engine(l);
    if (!a) { help(l); return; }
    if (active || map) { location.reload(); return; }
    var p = el("p", {text: NAMES[l] + " …"}); card(l, [p]);
    try { if (own.length > 1) setOwn("en", true); await useBrowser(l, function (n) { p.textContent = NAMES[l] + " … " + n + "%"; }); if (ui && ui.contains(p)) close(); } catch (e) { help(l); }
  }
  /* apps with their own language switch listen for this */
  function setOwn(l, stay) { var keep = get(); dispatchEvent(new CustomEvent("ikjon-set-lang", {detail: l})); if (stay) put(keep); if (!stay) { if (active && active !== l) location.reload(); else close(); } }
  function list() {
    var cur = active || get() || pageLang, l0 = T[device] ? device : "en", grid = el("div", {"class": "l"}), q = el("input", {type: "search", "aria-label": txt(l0, 3), placeholder: txt(l0, 3) + "…"});
    function draw() {
      grid.textContent = ""; var s = q.value.trim().toLowerCase(), first = ["uz", "ru", "en", device];
      var ks = Object.keys(NAMES).sort(function (a, b) { return (first.indexOf(b) >= 0) - (first.indexOf(a) >= 0) || NAMES[a].localeCompare(NAMES[b]); });
      ks.filter(function (k) { var en = ""; try { en = new Intl.DisplayNames(["en"], {type: "language"}).of(k); } catch (e) {} return !s || (NAMES[k] + " " + en + " " + k).toLowerCase().indexOf(s) >= 0; })
        .forEach(function (k) { grid.appendChild(el("button", {type: "button", lang: k, text: NAMES[k], "aria-pressed": String(k === cur), on: function () { choose(k); }})); });
    }
    q.addEventListener("input", draw); draw();
    card(l0, [q, grid, el("div", {"class": "r"}, [el("button", {type: "button", "class": "g", text: "✕", "aria-label": "Close", on: close})])]);
  }
  var btn;
  function mount() {                                      /* apps call this again after they redraw their header */
    var sel = me.getAttribute("data-button"), at = sel && doc.querySelector(sel);
    if (at) { if (at.matches("nav.nav") && !btn.querySelector("span")) btn.appendChild(el("span", {text: txt(device, 3)})); if (btn.parentNode !== at) at.appendChild(btn); return; }
    if (btn.isConnected) return;
    if (!btn.querySelector("span")) btn.appendChild(el("span", {text: txt(device, 3)}));
    (doc.querySelector("footer") || doc.body).appendChild(el("div", {"class": "ikl-f"}, [btn]));
  }
  function button() {
    var b = btn = el("button", {type: "button", "class": "ikl-b notranslate", translate: "no", "aria-label": "Language", on: list});
    b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>';
    mount();
  }
  function ask(l, yes) {
    card(l, [el("p", {text: txt(l, 0) + (T[l === "zh-Hant" ? "zh" : l] ? "" : " → " + NAMES[l])}), el("div", {"class": "r"}, [el("button", {type: "button", text: txt(l, 1), on: yes}), el("button", {type: "button", "class": "g", text: txt(l, 2), on: function () { put(pageLang); close(); }})])]);
  }
  async function boot() {
    host(); button();
    if (/translated-(ltr|rtl)/.test(root.className)) return;
    var saved = get(), want = saved || device, ln = links();
    if (want === pageLang && !DICT.length) return;
    if (DICT.indexOf(want) >= 0) { if (own.indexOf(want) < 0) await useDict(want); return; }
    if (own.indexOf(want) >= 0) { if (own.length > 1 && saved) dispatchEvent(new CustomEvent("ikjon-set-lang", {detail: saved})); return; }
    if (want === pageLang) return;
    if (ln[want]) { if (!saved) ask(want, function () { put(want); location.href = ln[want]; }); return; }
    if (saved && await engine(want) === "available") { try { if (own.length > 1) setOwn("en", true); await useBrowser(want); return; } catch (e) {} }
    if (!saved) ask(want, function () { choose(want); });
  }
  window.IKLANG = {tr: tr, lang: function () { return active || ""; }, missing: missing, open: list,
    mount: mount,
    /* speech: a list of short sentences; null when any of them has no translation */
    say: async function (a) { var s = [].concat(a); if (map) { var r = s.map(function (x) { return tr(x); }); return r.every(function (x, i) { return x !== s[i] || !/[A-Za-z]{2}/.test(x); }) ? r.join(" ") : null; } s = s.join(" "); if (tx) { try { return await tx.translate(s); } catch (e) {} } return null; }};
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot); else boot();
})();
