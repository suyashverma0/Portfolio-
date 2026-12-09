/* Renders every content section from window.PORTFOLIO. */
(function () {
  var D = window.PORTFOLIO, U = window.UI, p = D.profile;
  function $(id) { return document.getElementById(id); }
  function socials() {
    return [
      U.button({ href: p.github, label: "GitHub", icon: "github", primary: true }),
      U.button({ href: p.linkedin, label: "LinkedIn", icon: "linkedin" }),
      U.button({ href: "mailto:" + p.email, label: "Email", icon: "mail" }),
      U.button({ href: p.resume, label: "Download Resume", icon: "file", attrs: " download data-resume" })
    ].join("");
  }

  $("hero-lead").textContent = D.hero.lead;
  $("hero-body").textContent = D.hero.body;
  $("hero-actions").innerHTML = socials();
  $("contact-actions").innerHTML = [
    U.button({ href: "mailto:" + p.email, label: p.email, icon: "mail", primary: true, cls: "btn--pill" }),
    U.button({ href: D.contact.x, label: "Twitter / X ↗", cls: "btn--pill" }),
    U.button({ href: p.linkedin, label: "LinkedIn ↗", cls: "btn--pill" })
  ].join("");
  $("blog-list").innerHTML = D.blog.map(function (b) {
    var inner = '<span class="blog__main"><b class="blog__title">' + U.esc(b.title) + '</b><span class="blog__read">· ' + U.esc(b.read) + '</span></span><span class="blog__date">' + U.esc(b.date) + "</span>";
    var link = /^https:\/\//.test(b.url || "");
    return '<li class="blog__row">' + (link ? '<a class="blog__item" href="' + U.esc(b.url) + '" target="_blank" rel="noopener">' : '<div class="blog__item">') + inner + (link ? "</a>" : "</div>") + "</li>";
  }).join("");
  $("quote").innerHTML = "<blockquote>" + U.esc(D.contact.quote) + '</blockquote><figcaption class="quote__by">— ' + U.esc(D.contact.quoteBy) + "</figcaption>";

  $("experience-list").innerHTML = D.experience.map(function (e) {
    return '<article class="card reveal"><h3>' + U.esc(e.role) + " — " + U.esc(e.org) + '<span class="badge ' + (e.status === "Completed" ? "badge--done" : "") + '">' + U.esc(e.status) + '</span></h3><p class="card__meta">' + U.esc(e.period) + "</p>" + U.list(e.points) + "</article>";
  }).join("");

  $("projects-list").innerHTML = D.projects.map(function (x) {
    return '<article class="card card--lift project reveal"><div><h3>' + U.esc(x.name) + '</h3></div><p class="project__cat">' + U.esc(x.category) + "</p><p>" + U.esc(x.description) + "</p>" +
      (x.highlights ? U.list(x.highlights) : "") +
      (x.flow ? '<div class="project__flow">' + x.flow.map(function (f, i) { return (i ? "<span aria-hidden=\"true\">→</span>" : "") + "<b>" + U.esc(f) + "</b>"; }).join("") + "</div>" : "") +
      U.tags(x.stack) + '<div class="project__links">' + (x.repo ? U.link(x.repo, "Source code") : "") + (x.demo ? U.link(x.demo, "Live demo") : "") + "</div></article>";
  }).join("");

  $("gallery").innerHTML = D.gallery.map(function (g, i) {
    return '<figure class="photo reveal"><button class="photo__btn" type="button" data-index="' + i + '" aria-label="Open photo: ' + U.esc(g.title) + '"><img src="' + U.esc(g.src) + '" alt="' + U.esc(g.alt) + '" loading="lazy"></button><figcaption><b>' + U.esc(g.title) + "</b><span>" + U.esc(g.caption) + "</span></figcaption></figure>";
  }).join("");

  $("skills-list").innerHTML = D.skills.map(function (s) {
    return '<article class="card skill reveal' + (s.featured ? " skill--featured" : "") + '"><h3>' + U.esc(s.group) + "</h3>" + U.tags(s.tags) + "" + "</article>";
  }).join("");

  $("achievements-list").innerHTML = D.achievements.map(function (a) {
    return '<article class="card reveal"><h3>' + U.esc(a.title) + '</h3><p class="card__meta">' + U.esc(a.meta) + "</p>" + (a.rank ? '<p class="rank">' + U.esc(a.rank) + "</p>" : "") + (a.text ? "<p>" + U.esc(a.text) + "</p>" : "") + (a.link ? U.link(a.link, a.linkLabel) : "") + "</article>";
  }).join("");
  $("certifications-list").innerHTML = D.certifications.map(function (c) {
    return '<article class="card reveal"><h3>' + U.esc(c.title) + '<span class="badge badge--done">Completed</span></h3><p class="card__meta">Issued by ' + U.esc(c.issuer) + "</p></article>";
  }).join("");

  var e = D.education;
  $("education-list").innerHTML = '<article class="card reveal"><h3>' + U.esc(e.degree) + '</h3><p class="card__meta">' + U.esc(e.spec) + "</p><p>" + U.esc(e.school) + "</p><p>" + U.esc(e.period) + "</p></article>";
  $("footer").textContent = "© " + new Date().getFullYear() + " " + p.name + " · " + p.location;
})();
