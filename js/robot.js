/* Yellow robot companion that travels down the portfolio with the scroll position.
   - Lives in document coordinates (not fixed to the viewport) and eases toward a target tied to scroll progress,
     so it walks there instead of jumping.
   - Starts at the bottom of the Hero section and ends at the bottom of Contact; scrolling up reverses the trip.
   - Stands in the empty side margin on wide screens; tucks to the right edge on narrow ones.
   - When it stops it settles into an idle pose and plays an action that depends on the section it is beside. */
(function () {
  if (window.__robotDestroy) window.__robotDestroy();
  document.querySelectorAll(".bot").forEach(function (n) { n.remove(); });

  var IDS = ["home", "experience", "projects", "skills", "achievements", "education", "github", "contact"];
  var ACTS = ["wave", "think", "hop", "dance", "cheer", "nod", "scan", "hello"];
  var secs = IDS.map(function (id) { return document.getElementById(id); });
  if (secs.some(function (s) { return !s; })) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var svg = '<svg viewBox="0 0 80 100" aria-hidden="true" focusable="false">' +
    '<ellipse class="bot__shadow" cx="40" cy="96.500" rx="23" ry="3.500" fill="rgba(0,0,0,.28)"/>' +
    '<g class="bot__leg bot__leg--l"><rect x="25" y="80" width="12" height="12" rx="5" fill="#d99a00"/><rect x="22" y="88" width="18" height="8" rx="4" fill="#33333a"/></g>' +
    '<g class="bot__leg bot__leg--r"><rect x="43" y="80" width="12" height="12" rx="5" fill="#d99a00"/><rect x="40" y="88" width="18" height="8" rx="4" fill="#33333a"/></g>' +
    '<g class="bot__body">' +
      '<g class="bot__arm bot__arm--l"><rect x="5" y="52" width="11" height="23" rx="5.500" fill="#f2b705"/><circle cx="10.500" cy="75" r="5.500" fill="#33333a"/></g>' +
      '<g class="bot__arm bot__arm--r"><rect x="64" y="52" width="11" height="23" rx="5.500" fill="#f2b705"/><circle cx="69.500" cy="75" r="5.500" fill="#33333a"/></g>' +
      '<rect x="19" y="54" width="42" height="32" rx="15" fill="#f7c623"/>' +
      '<rect x="19" y="78" width="42" height="8" rx="4" fill="#e0a800"/>' +
      '<circle cx="40" cy="69" r="7.500" fill="#1d1d22"/><circle cx="40" cy="69" r="5" fill="#44444c"/><circle cx="40" cy="69" r="2" fill="#6ee7f7"/>' +
      '<rect x="38.500" y="1" width="3" height="11" rx="1.500" fill="#d99a00"/><circle cx="40" cy="3.500" r="3.800" fill="#ef5b6b"/>' +
      '<rect x="11" y="10" width="58" height="52" rx="25" fill="#f7c623"/>' +
      '<ellipse cx="27" cy="17.500" rx="9" ry="3.800" fill="#fff" opacity=".4" transform="rotate(-22 27 17.500)"/>' +
      '<rect x="17" y="19" width="46" height="34" rx="16" fill="#15151a"/>' +
      '<g class="bot__eyes"><ellipse cx="30.500" cy="35" rx="5" ry="6.500" fill="#6ee7f7"/><ellipse cx="49.500" cy="35" rx="5" ry="6.500" fill="#6ee7f7"/>' +
      '<circle cx="32" cy="32.500" r="1.700" fill="#fff"/><circle cx="51" cy="32.500" r="1.700" fill="#fff"/></g>' +
      '<path d="M35.500 46 q4.500 3.800 9 0" stroke="#6ee7f7" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    "</g></svg>";

  var el = document.createElement("div");
  el.className = "bot";
  el.innerHTML = '<div class="bot__flip">' + svg + "</div>";
  document.body.appendChild(el);

  var M = null, pos = null, tgt = { x: 0, y: 0 }, raf = 0, lastT = 0, idleTimer = 0, walking = false, slowSince = 0, pokeTimer = 0;

  function measure() {
    var sy = window.pageYOffset, c = document.querySelector(".container").getBoundingClientRect();
    var w = el.offsetWidth, h = el.offsetHeight, vw = document.documentElement.clientWidth;
    M = {
      w: w, h: h, vw: vw,
      heroBottom: secs[0].getBoundingClientRect().bottom + sy - 6,
      end: secs[7].getBoundingClientRect().bottom + sy - 6,
      tops: secs.map(function (s) { return s.getBoundingClientRect().top + sy; }),
      docH: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight),
      vh: window.innerHeight, right: c.right,
      gutter: vw - c.right >= w + 16
    };
    el.classList.toggle("is-gutter", M.gutter);
  }
  function target() {
    var p = Math.min(1, Math.max(0, window.pageYOffset / Math.max(1, M.docH - M.vh)));
    var feet = M.heroBottom + p * (M.end - M.heroBottom);
    var x = M.gutter ? M.right + ((M.vw - M.right) - M.w) / 2 : M.vw - M.w - 2;
    return { x: Math.max(0, Math.min(M.vw - M.w, x)), y: Math.max(0, feet - M.h) };
  }
  function sectionIndex(feetY) { var i = 0; for (var k = 0; k < M.tops.length; k++) if (M.tops[k] <= feetY) i = k; return i; }
  function apply() { el.style.transform = "translate3d(" + pos.x.toFixed(1) + "px," + pos.y.toFixed(1) + "px,0)"; }
  function settle() { el.classList.remove("is-walking"); walking = false; el.dataset.act = ACTS[sectionIndex(pos.y + M.h)]; }

  function loop(t) {
    var dt = Math.min(64, t - (lastT || t)); lastT = t;
    var k = reduce ? 1 : 1 - Math.exp(-dt / 140);
    var dx = tgt.x - pos.x, dy = tgt.y - pos.y;
    pos.x += dx * k; pos.y += dy * k; apply();
    var speed = Math.hypot(dx * k, dy * k) / Math.max(1, dt) * 1000;
    if (!reduce) {
      if (speed > 45) { slowSince = 0; if (!walking) { walking = true; clearTimeout(idleTimer); delete el.dataset.act; el.classList.add("is-walking"); } }
      else if (walking && speed < 10) { slowSince = slowSince || t; if (t - slowSince > 250) settle(); }
    }
    if (Math.abs(tgt.x - pos.x) < 0.3 && Math.abs(tgt.y - pos.y) < 0.3) {
      pos.x = tgt.x; pos.y = tgt.y; apply(); raf = 0; lastT = 0; slowSince = 0;
      clearTimeout(idleTimer); idleTimer = setTimeout(settle, 300);
      return;
    }
    raf = requestAnimationFrame(loop);
  }
  function kick() { tgt = target(); if (!raf) { lastT = 0; raf = requestAnimationFrame(loop); } }
  function remeasure() { var first = !pos; measure(); tgt = target(); if (first) { pos = { x: tgt.x, y: tgt.y }; apply(); settle(); } else kick(); }

  function onPoke() { clearTimeout(pokeTimer); var prev = el.dataset.act; el.dataset.act = "poke"; pokeTimer = setTimeout(function () { el.dataset.act = prev || ACTS[sectionIndex(pos.y + M.h)]; }, 1300); }
  function onScroll() { kick(); }
  var ro = "ResizeObserver" in window ? new ResizeObserver(function () { remeasure(); }) : null;
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", remeasure);
  window.addEventListener("load", remeasure);
  el.addEventListener("click", onPoke);
  if (ro) ro.observe(document.body);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
  remeasure();

  window.__robotDestroy = function () {
    cancelAnimationFrame(raf); clearTimeout(idleTimer); clearTimeout(pokeTimer);
    window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", remeasure); window.removeEventListener("load", remeasure);
    if (ro) ro.disconnect(); el.remove();
  };
})();
