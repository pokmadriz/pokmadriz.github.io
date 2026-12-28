(function () {
  "use strict";
  var data = window.PORTFOLIO || { selected: [], archive: [] };
  var grid = document.getElementById("selected-grid");
  var track = document.getElementById("archive-track");
  var modal = document.getElementById("case");
  var inner = document.getElementById("case-inner");
  var barLabel = document.getElementById("case-bar-label");
  var closeBtn = document.getElementById("case-close");
  var lastFocus = null;
  var current = -1;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Selected Work
  data.selected.forEach(function (p, i) {
    var btn = document.createElement("button");
    btn.className = "card";
    btn.type = "button";
    btn.setAttribute("aria-label", "Abrir caso " + p.title);
    btn.innerHTML =
      '<div class="card-media"><img src="' + esc(p.cover) + '"' + (p.coverPosition ? ' style="object-position:' + esc(p.coverPosition) + '"' : "") + ' alt="' + esc(p.coverAlt || p.title) + '" loading="' + (i < 2 ? "eager" : "lazy") + '" decoding="async"></div>' +
      '<div class="card-meta"><div><h3 class="card-title">' + esc(p.title) + '</h3><p class="card-sub">' + esc(p.subtitle) + '</p></div>' +
      '<span class="card-index">' + esc(p.index) + '</span></div>';
    btn.addEventListener("click", function () { openCase(i); });
    grid.appendChild(btn);
  });

  // Archive / Lab: duplicate once for a seamless loop
  function pieceHTML(a, hidden) {
    return '<figure class="piece"' + (hidden ? ' aria-hidden="true"' : '') + '><div class="piece-media"><img src="' + esc(a.src) + '" alt="' + (hidden ? "" : esc(a.alt)) + '" loading="lazy" decoding="async"></div><figcaption>' + esc(a.label) + '</figcaption></figure>';
  }
  track.innerHTML = data.archive.map(function (a) { return pieceHTML(a, false); }).join("") +
                   data.archive.map(function (a) { return pieceHTML(a, true); }).join("");

  function fact(label, value) {
    if (!value) return "";
    return '<div class="fact"><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
  }

  function renderCase(i) {
    var p = data.selected[i];
    var n = data.selected.length;
    var prev = data.selected[(i - 1 + n) % n];
    var next = data.selected[(i + 1) % n];
    barLabel.textContent = "Caso " + p.index + " / " + String(n).padStart(2, "0");
    var gallery = p.gallery.map(function (g, k) {
      var wide = k === 0 ? " wide" : "";
      return '<figure class="' + wide.trim() + '"><img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="' + (k < 2 ? "eager" : "lazy") + '" decoding="async"></figure>';
    }).join("");
    inner.innerHTML =
      '<header class="case-head"><h2 class="case-title" id="case-title">' + esc(p.title) + '</h2><p class="case-sub">' + esc(p.subtitle) + '</p></header>' +
      '<dl class="case-facts">' + fact("Rol", p.role) + fact("Año", p.year) + fact("Enfoque", p.focus) + '</dl>' +
      '<div class="case-text">' +
        '<div><h3>Contexto</h3><p>' + esc(p.context) + '</p></div>' +
        '<div><h3>Dirección</h3><p>' + esc(p.direction) + '</p></div>' +
        '<div><h3>Entregables</h3><ul>' + p.deliverables.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + '</ul></div>' +
      '</div>' +
      '<div class="case-gallery">' + gallery + '</div>' +
      '<div class="case-nav"><button type="button" data-go="' + ((i - 1 + n) % n) + '">← ' + esc(prev.title) + '</button><button type="button" data-go="' + ((i + 1) % n) + '">' + esc(next.title) + ' →</button></div>';
    inner.querySelectorAll("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { renderCase(parseInt(b.getAttribute("data-go"), 10)); modal.scrollTop = 0; });
    });
    current = i;
    if (history.replaceState) history.replaceState(null, "", "#" + p.id);
  }

  function openCase(i) {
    lastFocus = document.activeElement;
    renderCase(i);
    modal.hidden = false;
    modal.scrollTop = 0;
    document.body.classList.add("locked");
    closeBtn.focus();
  }

  function closeCase() {
    modal.hidden = true;
    document.body.classList.remove("locked");
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  closeBtn.addEventListener("click", closeCase);
  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") closeCase();
    if (e.key === "ArrowRight") { renderCase((current + 1) % data.selected.length); modal.scrollTop = 0; }
    if (e.key === "ArrowLeft") { renderCase((current - 1 + data.selected.length) % data.selected.length); modal.scrollTop = 0; }
  });

  // Deep link: /#synora opens that case
  var hash = location.hash.replace("#", "");
  var idx = data.selected.findIndex(function (p) { return p.id === hash; });
  if (idx >= 0) openCase(idx);

  document.getElementById("year").textContent = new Date().getFullYear();
})();
