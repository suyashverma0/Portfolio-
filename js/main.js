/* Page behaviour: scroll reveal and active navigation link. */
(function () {
  document.documentElement.classList.add("js");
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else reveals.forEach(function (el) { el.classList.add("is-in"); });

  var links = document.querySelectorAll(".nav__links a");
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting || window.scrollY < 120) return;
        links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { so.observe(s); });
    var top = function () { if (window.scrollY < 120) links.forEach(function (x) { x.classList.toggle("is-active", x.getAttribute("href") === "#home"); }); };
    window.addEventListener("scroll", top, { passive: true }); top();
  }
})();
