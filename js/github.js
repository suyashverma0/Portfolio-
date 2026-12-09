/* GitHub-style contribution calendar with a year selector (real snapshot data only). */
(function () {
  var D = window.GITHUB_DATA;
  if (!D) return;
  var years = Object.keys(D.years).sort().reverse();
  var els = { total: "gh-total", yrs: "gh-years", grid: "gh-grid", months: "gh-months", info: "gh-info", scroll: "gh-scroll", note: "gh-note" };
  Object.keys(els).forEach(function (k) { els[k] = document.getElementById(els[k]); });
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmt(d) { return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }); }

  function show(year) {
    var y = D.years[year], start = new Date(y.start + "T00:00:00Z"), lead = start.getUTCDay();
    var total = y.counts.reduce(function (a, b) { return a + b; }, 0);
    els.total.textContent = total.toLocaleString("en-US") + " contributions in " + year;
    var cols = [];
    for (var i = -lead; i < y.counts.length; i++) { var w = Math.floor((i + lead) / 7); (cols[w] = cols[w] || []).push(i); }
    var grid = "", months = "", prev = -1;
    cols.forEach(function (col) {
      var cells = "", label = "";
      col.forEach(function (i) {
        if (i < 0) { cells += '<i class="gap"></i>'; return; }
        var d = new Date(start.getTime() + i * 864e5), n = y.counts[i];
        if (!label && d.getUTCMonth() !== prev) { label = MONTHS[d.getUTCMonth()]; prev = d.getUTCMonth(); }
        var text = n + " contribution" + (n === 1 ? "" : "s") + " on " + fmt(d);
        cells += '<i class="l' + y.levels[i] + '" data-tip="' + text + '" title="' + text + '"></i>';
      });
      grid += '<div class="gh__col">' + cells + "</div>";
      months += "<span>" + label + "</span>";
    });
    els.grid.innerHTML = grid; els.months.innerHTML = months;
    els.scroll.scrollLeft = els.scroll.scrollWidth;
    els.yrs.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.textContent === year)); });
  }

  els.yrs.innerHTML = years.map(function (y) { return '<button type="button">' + y + "</button>"; }).join("");
  els.yrs.addEventListener("click", function (e) { if (e.target.tagName === "BUTTON") show(e.target.textContent); });
  els.grid.addEventListener("mouseover", function (e) { if (e.target.dataset.tip) els.info.textContent = e.target.dataset.tip; });
  els.note.innerHTML = 'Snapshot of the public contribution calendar for <a class="link" href="https://github.com/' + D.username + '" target="_blank" rel="noopener">@' + D.username + "</a>, taken " + D.snapshotDate + ".";
  show(years[0]);
})();
