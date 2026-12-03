/* IKJON practice quizzes: answers are checked on this page; nothing is sent anywhere */
(function () {
  document.querySelectorAll(".quiz").forEach(function (z) {
    var ans = JSON.parse(z.getAttribute("data-answers")), pick = {};
    z.querySelectorAll(".q").forEach(function (q) { var i = +q.getAttribute("data-i");
      q.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { if (q.classList.contains("done")) return; q.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); pick[i] = +b.getAttribute("data-o"); }); }); });
    z.querySelector(".qcheck").addEventListener("click", function () { var n = 0;
      z.querySelectorAll(".q").forEach(function (q) { var i = +q.getAttribute("data-i"), a = ans[i]; if (pick[i] === a) n++; q.classList.add("done");
        q.querySelectorAll("button").forEach(function (b) { var o = +b.getAttribute("data-o"); b.classList.remove("sel"); if (o === a) b.classList.add("ok"); else if (o === pick[i]) b.classList.add("no"); });
        var w = q.querySelector(".why"); if (w) w.hidden = false; });
      z.querySelector(".qres").textContent = z.getAttribute("data-score").replace("{n}", n); });
  });
})();
