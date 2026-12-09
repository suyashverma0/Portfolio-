/* The single draggable pixel-art mascot (original sprite).
   - Starts sitting on the bottom border of the FlyRank "Machine Learning Intern" card.
   - Pointer events: mouse, touch and pen behave the same.
   - Positioned in document coordinates, so it scrolls with the page and stays where it is dropped.
   - Re-running this file first removes any earlier instance, so there is never more than one mascot. */
(function () {
  if (window.__mascotDestroy) window.__mascotDestroy();
  document.querySelectorAll(".mascot").forEach(function (n) { n.remove(); });

  var list = document.getElementById("experience-list");
  if (!list) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Sprite, one character per pixel (16 x 16). E marks the eyes. */
  var ROWS = [
    ".....RRRRRR.....", "....RRRRRRRR....", "...RRRRWWRRRR...", "..rrrrrrrrrrrr..",
    "..DDSSSSSSSSDD..", "..DSSESSSSESSD..", "..DSSSSSSSSSSD..", "...SSDDDDDDSS...",
    "....SSSSSSSS....", "..RRBBBBBBBBRR..", ".WRRBBYBBYBBRRW.", ".WWBBBBBBBBBBWW.",
    "...bBBBBBBBBb...", "..BBBBB..BBBBB..", ".NNNNNN..NNNNNN.", ".nnnnnn..nnnnnn."
  ];
  var PAL = { R: "#e03a3e", r: "#b02a30", W: "#ffffff", D: "#5a3217", S: "#f5b98a", E: "#f5b98a", B: "#2f5fd0", b: "#244aa8", Y: "#f5c542", N: "#6b3a14", n: "#4a2a10" };
  var svg = '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false">';
  var eyesOpen = "", eyesClosed = "";
  ROWS.forEach(function (row, y) {
    var x = 0;
    while (x < row.length) {
      var c = row[x];
      if (c === ".") { x++; continue; }
      if (c === "E") { eyesOpen += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#1a1a1a"/>'; eyesClosed += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#a96b45"/>'; }
      var s = x; while (x < row.length && row[x] === c) x++;
      svg += '<rect x="' + s + '" y="' + y + '" width="' + (x - s) + '" height="1" fill="' + PAL[c] + '"/>';
    }
  });
  svg += '<g class="mascot__eyes-open">' + eyesOpen + '</g><g class="mascot__eyes-closed">' + eyesClosed + "</g></svg>";

  var el = document.createElement("div");
  el.className = "mascot"; el.tabIndex = 0; el.setAttribute("role", "button");
  el.setAttribute("aria-label", "Pixel-art mascot. Drag it anywhere, or use the arrow keys to move it. Press Home to reset.");
  el.innerHTML = '<span class="mascot__body">' + svg + "</span>";
  document.body.appendChild(el);

  var pos = { x: 0, y: 0 }, target = { x: 0, y: 0 }, moved = false, dragging = false;
  var off = { x: 0, y: 0 }, client = { x: 0, y: 0 }, raf = 0, pid = null, blinkTimer = 0, relayoutRaf = 0;

  /* The actual FlyRank Machine Learning Intern card (found by its text, not by position alone) */
  function seatCard() {
    var cards = list.querySelectorAll(".card"), i;
    for (i = 0; i < cards.length; i++) if (/Machine Learning Intern/.test(cards[i].textContent)) return cards[i];
    return cards[0] || null;
  }
  function limits() {
    var f = document.querySelector(".footer").getBoundingClientRect();
    return { w: document.documentElement.clientWidth - el.offsetWidth, h: f.bottom + window.pageYOffset - el.offsetHeight };
  }
  function clamp(p) { var l = limits(); p.x = Math.min(Math.max(0, p.x), Math.max(0, l.w)); p.y = Math.min(Math.max(0, p.y), Math.max(0, l.h)); return p; }
  function apply() { el.style.transform = "translate3d(" + Math.round(pos.x) + "px," + Math.round(pos.y) + "px,0)"; }

  /* Right-most text edge among lines that fall inside the vertical band he occupies */
  function textRightEdge(card, topY) {
    var max = 0, walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT), n, rng = document.createRange();
    while ((n = walker.nextNode())) {
      if (!n.nodeValue.trim()) continue;
      rng.selectNodeContents(n);
      var rs = rng.getClientRects();
      for (var i = 0; i < rs.length; i++) if (rs[i].bottom > topY) max = Math.max(max, rs[i].right);
    }
    return max;
  }
  /* Sit on the card's bottom border, near its right end. If the text would be in the way, the card gets
     a little extra bottom padding so he never covers the title, dates or description. */
  function home() {
    var card = seatCard(), w = el.offsetWidth, h = el.offsetHeight;
    if (!card) { pos = clamp({ x: 20, y: 0 }); target = { x: pos.x, y: pos.y }; apply(); return; }
    card.classList.remove("has-mascot");
    var r = card.getBoundingClientRect();
    var free = (r.right - 24) - textRightEdge(card, r.bottom - h - 6);
    if (free < w + 12) { card.style.setProperty("--mascot-room", h + 8 + "px"); card.classList.add("has-mascot"); r = card.getBoundingClientRect(); }
    var ty = 0; try { ty = new DOMMatrix(getComputedStyle(card).transform).m42; } catch (err) {} /* ignore the card's scroll-reveal offset */
    pos = clamp({ x: r.right + window.pageXOffset - 24 - w, y: r.bottom - ty + window.pageYOffset - h + 1 });
    target = { x: pos.x, y: pos.y }; apply();
  }

  function loop() {
    if (dragging) {
      var edge = 70, dy = client.y < edge ? -(edge - client.y) / 4 : client.y > window.innerHeight - edge ? (client.y - (window.innerHeight - edge)) / 4 : 0;
      if (dy) window.scrollBy(0, dy);
      target = clamp({ x: client.x + window.pageXOffset - off.x, y: client.y + window.pageYOffset - off.y });
    }
    var k = reduce ? 1 : 0.4;
    pos.x += (target.x - pos.x) * k; pos.y += (target.y - pos.y) * k;
    if (Math.abs(target.x - pos.x) < 0.3 && Math.abs(target.y - pos.y) < 0.3) { pos.x = target.x; pos.y = target.y; }
    apply();
    raf = dragging || pos.x !== target.x || pos.y !== target.y ? requestAnimationFrame(loop) : 0;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }

  function onDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault(); dragging = true; moved = true; pid = e.pointerId;
    try { el.setPointerCapture(pid); } catch (err) {}
    client = { x: e.clientX, y: e.clientY };
    off = { x: e.clientX + window.pageXOffset - pos.x, y: e.clientY + window.pageYOffset - pos.y };
    el.classList.add("is-held"); document.body.classList.add("mascot-dragging"); kick();
  }
  function onMove(e) { if (dragging && e.pointerId === pid) client = { x: e.clientX, y: e.clientY }; }
  function onUp(e) {
    if (!dragging || (e && e.pointerId !== pid)) return;
    dragging = false; el.classList.remove("is-held"); document.body.classList.remove("mascot-dragging");
    try { el.releasePointerCapture(pid); } catch (err) {}
    kick();
  }
  function onKey(e) {
    var d = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key];
    if (e.key === "Home") { e.preventDefault(); moved = false; home(); return; }
    if (!d) return;
    e.preventDefault(); moved = true; target = clamp({ x: target.x + d[0], y: target.y + d[1] }); kick();
  }
  function relayout() {
    if (dragging) return;
    if (moved) { target = clamp({ x: target.x, y: target.y }); pos = { x: target.x, y: target.y }; apply(); } else home();
  }
  function scheduleRelayout() { if (!relayoutRaf) relayoutRaf = requestAnimationFrame(function () { relayoutRaf = 0; relayout(); }); }

  el.addEventListener("pointerdown", onDown);
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerup", onUp);
  el.addEventListener("pointercancel", onUp);
  el.addEventListener("lostpointercapture", onUp);
  el.addEventListener("keydown", onKey);
  window.addEventListener("resize", scheduleRelayout);
  window.addEventListener("load", scheduleRelayout);
  var ro = "ResizeObserver" in window ? new ResizeObserver(scheduleRelayout) : null;
  if (ro) ro.observe(document.body);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleRelayout);
  home();

  /* Occasional blink (roughly every 4-8 s, sometimes a quick double blink). Skipped with reduced motion. */
  function blinkOnce(done) { el.classList.add("is-blinking"); setTimeout(function () { el.classList.remove("is-blinking"); if (done) done(); }, 130); }
  function scheduleBlink() {
    blinkTimer = setTimeout(function () {
      if (!document.hidden) blinkOnce(function () { if (Math.random() < 0.2) setTimeout(blinkOnce, 170); });
      scheduleBlink();
    }, 4000 + Math.random() * 4000);
  }
  if (!reduce) scheduleBlink();

  window.__mascotDestroy = function () {
    clearTimeout(blinkTimer); cancelAnimationFrame(raf); cancelAnimationFrame(relayoutRaf);
    window.removeEventListener("resize", scheduleRelayout); window.removeEventListener("load", scheduleRelayout);
    if (ro) ro.disconnect();
    document.body.classList.remove("mascot-dragging"); el.remove();
    var c = seatCard(); if (c) c.classList.remove("has-mascot");
  };
})();
