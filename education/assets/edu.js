/* IKJON Education: course application form (sends to the IKJON backend; nothing else is stored or tracked) */
(function () {
  var f = document.getElementById("applyForm"); if (!f) return;
  var api = document.body.getAttribute("data-api"), lang = document.body.getAttribute("data-lang") || "en";
  var q = new URLSearchParams(location.search);
  var set = function (n, v) { var el = f.elements[n]; if (el && v) { if (el.tagName === "SELECT") { for (var i = 0; i < el.options.length; i++) if (el.options[i].value === v) el.value = v; } else el.value = v; } };
  set("course", q.get("course")); set("level", q.get("level"));
  var src = q.get("src") || "";
  document.querySelectorAll("[data-course]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); set("course", a.getAttribute("data-course")); document.getElementById("apply").scrollIntoView(); setTimeout(function () { f.elements.name.focus(); }, 400); }); });
  var pr = document.getElementById("parentRow");
  var ageCheck = function () { var v = (f.querySelector("input[name=age]:checked") || {}).value; pr.hidden = v === "adult"; };
  f.querySelectorAll("input[name=age]").forEach(function (r) { r.addEventListener("change", ageCheck); }); ageCheck();
  var msg = document.getElementById("applyMsg"), btn = f.querySelector("button[type=submit]");
  var show = function (cls, t) { msg.innerHTML = ""; var d = document.createElement("div"); d.className = "msg " + cls; d.textContent = t; msg.appendChild(d); };
  f.addEventListener("submit", function (e) {
    e.preventDefault(); var v = function (n) { return (f.elements[n] && f.elements[n].value || "").trim(); };
    var radio = function (n) { return (f.querySelector("input[name=" + n + "]:checked") || {}).value || ""; };
    var args = { p_name: v("name"), p_age: radio("age"), p_parent: v("parent"), p_phone: v("phone"), p_telegram: v("telegram"), p_email: v("email"), p_course: v("course"), p_format: radio("format"),
      p_level: v("level"), p_purpose: v("purpose"), p_time: v("time"), p_message: v("message"), p_consent: f.elements.consent.checked, p_web: v("website"), p_lang: lang, p_source: (src ? src + " · " : "") + location.pathname };
    // friendly check in the browser first (same rules and words as the server), in the page language only
    var bad = function (en, uz, n) { show("err", lang === "uz" ? uz : en); var el = f.elements[n]; if (el && el.focus) el.focus(); return true; };
    var ph = args.p_phone.replace(/[^\d+]/g, ""), tg = args.p_telegram.replace(/^(https?:\/\/)?(www\.)?t\.me\//i, "").replace(/^@/, "");
    if (!args.p_web && (
      (args.p_name.length < 2 && bad("Please write your full name.", "Ism-familiyangizni yozing.", "name")) ||
      (!args.p_age && bad("Please choose an age group.", "Yosh guruhini tanlang.", "age")) ||
      (args.p_age && args.p_age !== "adult" && args.p_parent.length < 2 && bad("For students under 18, please write a parent\u2019s name.", "18 yoshdan kichiklar uchun ota-ona ismini yozing.", "parent")) ||
      (!ph && !tg && bad("Please give a phone number or Telegram so we can contact you.", "Telefon yoki Telegram yozing.", "phone")) ||
      (ph && !/^\+?\d{7,15}$/.test(ph) && bad("Please check the phone number.", "Telefon raqamini tekshiring.", "phone")) ||
      (tg && !/^[A-Za-z0-9_]{4,32}$/.test(tg) && bad("Please check the Telegram username.", "Telegram nomini tekshiring.", "telegram")) ||
      (args.p_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(args.p_email) && bad("Please check the email.", "Emailni tekshiring.", "email")) ||
      (!args.p_consent && bad("Please tick the consent box.", "Rozilik belgisini qo\u2018ying.", "consent")))) return;
    btn.disabled = true; btn.textContent = f.getAttribute("data-sending");
    fetch(api, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ fn: "ikj_apply", args: args }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) { var e2 = new Error(j.error || "error"); e2.server = true; throw e2; } f.querySelectorAll("input,select,textarea").forEach(function (el) { if (el.type !== "radio" && el.type !== "checkbox") el.value = ""; else if (el.type === "checkbox") el.checked = false; });
        show("ok", f.getAttribute("data-ok").replace("{ref}", (j.data && j.data.ref) || "")); msg.scrollIntoView({ block: "center" }); })
      .catch(function (err) {
        // server messages come as "English · O'zbekcha": show only the page language, without a trailing full stop
        var parts = String(err.message || "").split(" \u00b7 "), t = ((lang === "uz" && parts[1]) ? parts[1] : parts[0]).replace(/[.\s]+$/, "");
        if (!err.server) t = lang === "uz" ? "internet aloqasi yo\u2018q yoki server javob bermadi" : "there is no internet connection or the server did not answer";
        if (err.server) show("err", t + "."); else show("err", f.getAttribute("data-fail").replace("{e}", t)); })
      .then(function () { btn.disabled = false; btn.textContent = f.getAttribute("data-send") + " →"; });
  });
})();
