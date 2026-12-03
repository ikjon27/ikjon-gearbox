/* IKJON IELTS and Multilevel calculators: everything is worked out on this page; nothing is sent anywhere */
(function () {
  var ic = document.getElementById("ic-data");
  if (ic) {
    var T = JSON.parse(ic.textContent);
    var band = function (tab, n) { if (n === "" || isNaN(n)) return null; n = Math.max(0, Math.min(40, Math.round(+n))); for (var i = 0; i < tab.length; i++) if (n >= tab[i][0]) return tab[i][1]; return 0; };
    // official rule: average rounded to the nearest half band; .25 → .5 and .75 → next whole band
    var overall = function (a) { var m = a.reduce(function (s, x) { return s + x; }, 0) / a.length; var w = Math.floor(m), f = m - w; return f < 0.25 ? w : f < 0.75 ? w + 0.5 : w + 1; };
    var $ = function (id) { return document.getElementById(id); }, fmt = function (b) { return b == null ? "–" : (b % 1 ? b.toFixed(1) : b.toFixed(1)); };
    var go = function () { var l = band(T.L, $("icL").value), r = band($("icT").value === "gt" ? T.RG : T.RA, $("icR").value), w = $("icW").value === "" ? null : +$("icW").value, s = $("icS").value === "" ? null : +$("icS").value;
      $("oL").textContent = fmt(l); $("oR").textContent = fmt(r); $("oW").textContent = fmt(w); $("oS").textContent = fmt(s);
      $("oO").textContent = l != null && r != null && w != null && s != null ? fmt(overall([l, r, w, s])) : "–"; };
    ["icL", "icR", "icT", "icW", "icS"].forEach(function (id) { $(id).addEventListener("input", go); $(id).addEventListener("change", go); });
  }
  var ml = document.getElementById("ml-data");
  if (ml) {
    var M = JSON.parse(ml.textContent);
    var run = function () { var v = []; document.querySelectorAll(".mlI").forEach(function (i) { if (i.value !== "" && !isNaN(i.value)) v.push(Math.max(0, Math.min(75, +i.value))); });
      if (!v.length) { document.getElementById("mlA").textContent = "–"; document.getElementById("mlL").textContent = "–"; return; }
      var a = v.reduce(function (s, x) { return s + x; }, 0) / v.length; var L = a >= 65 ? "C1" : a >= 51 ? "B2" : a >= 38 ? "B1" : M.below;
      document.getElementById("mlA").textContent = (Math.round(a * 10) / 10) + (v.length < 4 ? " *" : ""); document.getElementById("mlL").textContent = L; };
    document.querySelectorAll(".mlI").forEach(function (i) { i.addEventListener("input", run); });
  }
})();
