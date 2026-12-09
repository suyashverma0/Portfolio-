/* Résumé download. In the normal site the link downloads the PDF directly.
   Only the single-file hosted preview defines window.RESUME_B64 and routes the save through the viewer's download API. */
(function () {
  document.querySelectorAll("[data-resume]").forEach(function (a) {
    a.addEventListener("click", async function (e) {
      if (!window.RESUME_B64) return;
      e.preventDefault();
      try {
        var dl = window.claude && window.claude.use ? await window.claude.use("downloads") : null;
        if (!dl) return;
        var bin = atob(window.RESUME_B64), bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        await dl.save({ filename: "Suyash_Verma_Resume.pdf", data: new Blob([bytes], { type: "application/pdf" }) });
      } catch (err) { /* viewer declined or unavailable */ }
    });
  });
})();
