/* Small reusable HTML builders. All text is escaped. */
(function () {
  var map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return map[c]; }); }
  function icon(id) { return '<svg aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function tags(list, cls) { return '<ul class="tags">' + list.map(function (t) { return '<li class="tag' + (cls ? " " + cls : "") + '">' + esc(t) + "</li>"; }).join("") + "</ul>"; }
  function button(o) {
    var ext = /^https?:/.test(o.href) ? ' target="_blank" rel="noopener"' : "";
    return '<a class="btn' + (o.primary ? " btn--primary" : "") + (o.cls ? " " + o.cls : "") + '" href="' + esc(o.href) + '"' + ext + (o.attrs || "") + ">" + (o.icon ? icon(o.icon) : "") + esc(o.label) + "</a>";
  }
  function link(href, label) { return '<a class="link" href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(label) + icon("out") + "</a>"; }
  function pix(href, label, aria) { return '<a class="pix-link" href="' + esc(href) + '" target="_blank" rel="noopener" aria-label="' + esc(aria || label) + '">' + esc(label) + "</a>"; }
  function list(items) { return '<ul class="list">' + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>"; }
  window.UI = { esc: esc, icon: icon, tags: tags, button: button, link: link, pix: pix, list: list };
})();
