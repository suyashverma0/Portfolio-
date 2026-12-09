/* Photo lightbox for the Off Screen gallery. */
(function () {
  var items = window.PORTFOLIO.gallery, box = document.getElementById("lightbox"), img = document.getElementById("lightbox-img"), cap = document.getElementById("lightbox-caption"), last;
  function close() { box.hidden = true; if (last) last.focus(); }
  document.getElementById("gallery").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-index]"); if (!b) return;
    var g = items[b.dataset.index]; last = b;
    img.src = g.src; img.alt = g.alt; cap.textContent = g.title + " — " + g.caption;
    box.hidden = false; document.getElementById("lightbox-close").focus();
  });
  box.addEventListener("click", function (e) { if (e.target !== img) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
})();
