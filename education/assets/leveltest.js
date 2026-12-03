/* IKJON free English level test: everything runs on this page; nothing is sent anywhere */
(function () {
  var data = JSON.parse(document.getElementById("lt-data").textContent), N = data.a.length, pick = {};
  var bar = document.getElementById("ltBar"), cnt = document.getElementById("ltCount");
  var upd = function () { var n = Object.keys(pick).length; bar.style.width = (100 * n / N) + "%"; cnt.textContent = n + " / " + N; };
  document.querySelectorAll("#lt .q").forEach(function (q) { var i = +q.getAttribute("data-i");
    q.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { if (q.classList.contains("done")) return; q.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); pick[i] = +b.getAttribute("data-o"); upd(); }); }); });
  var res = document.getElementById("ltRes");
  document.getElementById("ltGo").addEventListener("click", function () {
    var n = 0, by = {}; data.a.forEach(function (a, i) { var ok = pick[i] === a; if (ok) { n++; by[data.lv[i]] = (by[data.lv[i]] || 0) + 1; }
      var q = document.querySelector('#lt .q[data-i="' + i + '"]'); q.classList.add("done"); q.querySelectorAll("button").forEach(function (b) { var o = +b.getAttribute("data-o"); if (o === a) b.classList.add("ok"); else if (o === pick[i]) b.classList.add("no"); }); });
    var lv = n >= 24 ? "C1" : n >= 19 ? "B2" : n >= 13 ? "B1" : n >= 7 ? "A2" : "A1";
    // a higher level also needs most of the questions below it right
    var need = { A2: ["A1"], B1: ["A1", "A2"], B2: ["A2", "B1"], C1: ["B1", "B2"] }; var order = ["A1", "A2", "B1", "B2", "C1"];
    while (lv !== "A1" && need[lv].some(function (x) { return (by[x] || 0) < 4; })) lv = order[order.indexOf(lv) - 1];
    document.getElementById("ltLv").textContent = lv; document.getElementById("ltSc").textContent = data.score.replace("{n}", n);
    document.getElementById("ltTx").textContent = data.levels[lv];
    var course = lv === "B2" || lv === "C1" ? "ielts" : "general";
    document.getElementById("ltApply").href = data.apply.replace("#apply", "?course=" + course + "&level=" + lv + "&src=level-test%20" + lv + "%20(" + n + "%2F30)#apply");
    res.hidden = false; res.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  document.getElementById("ltAgain").addEventListener("click", function () { pick = {}; document.querySelectorAll("#lt .q").forEach(function (q) { q.classList.remove("done"); q.querySelectorAll("button").forEach(function (b) { b.className = ""; }); }); res.hidden = true; upd(); window.scrollTo({ top: 0, behavior: "smooth" }); });
})();
