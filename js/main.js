(function () {
  "use strict";
  // Intro overlay: plays on every normal load (decided in <head>); exits at ~1.85 s and is gone by ~2.75 s.
  var root = document.documentElement;
  var introActive = root.classList.contains("intro-on");
  function endIntro() {
    if (!root.classList.contains("intro-on")) return;
    root.classList.remove("intro-on");
    root.classList.add("intro-exit");
    setTimeout(function () { root.classList.remove("intro-exit"); root.classList.add("intro-done"); }, 1000);
  }
  if (introActive) setTimeout(endIntro, 1850);
  // Safety net in case timers are throttled.
  setTimeout(function () { root.classList.remove("intro-on", "intro-exit"); if (introActive) root.classList.add("intro-done"); }, 4000);
  var data = window.PORTFOLIO || { selected: [], archive: [] };
  var works = document.getElementById("works");
  var preview = document.getElementById("preview-grid");
  var lab = document.getElementById("lab");
  var modal = document.getElementById("case");
  var inner = document.getElementById("case-inner");
  var barLabel = document.getElementById("case-bar-label");
  var closeBtn = document.getElementById("case-close");
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var lastFocus = null;
  var current = -1;
  var lbItems = [];
  var lbIndex = 0;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return String(n).padStart(2, "0"); }

  // Hero preview: 3 compact cards
  preview.innerHTML = data.selected.map(function (p, i) {
    return '<button class="pcard" type="button" data-open="' + i + '" aria-label="Abrir caso ' + esc(p.title) + '">' +
      '<div class="pcard-media"><img src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" decoding="async"></div>' +
      '<div class="pcard-meta"><span class="pcard-n">' + esc(p.index) + '</span><div><h3 class="pcard-title">' + esc(p.title) + '</h3><p class="pcard-sub">' + esc(p.subtitle) + '</p></div><span class="pcard-go" aria-hidden="true">↗</span></div>' +
      '</button>';
  }).join("");

  // Projects: editorial rows
  works.innerHTML = data.selected.map(function (p, i) {
    return '<button class="work" type="button" data-open="' + i + '" aria-label="Abrir caso ' + esc(p.title) + '">' +
      '<div class="work-info"><span class="mono work-n">' + esc(p.index) + ' / ' + pad(data.selected.length) + '</span>' +
      '<h3 class="work-title">' + esc(p.title) + '</h3><p class="work-sub">' + esc(p.subtitle) + '</p>' +
      '<div class="work-tags">' + p.focus.map(function (f) { return '<span class="tag">' + esc(f) + '</span>'; }).join("") + '</div>' +
      '<span class="work-cta">Ver caso <span aria-hidden="true">↗</span></span></div>' +
      '<div class="work-media"><img src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" loading="lazy" decoding="async"></div>' +
      '</button>';
  }).join("");

  // Archive
  lab.innerHTML = data.archive.map(function (a, i) {
    return '<figure class="lab-item"><button class="lab-btn" type="button" data-lab="' + i + '" aria-label="Ampliar: ' + esc(a.label) + '"><img src="' + esc(a.src) + '" alt="' + esc(a.alt) + '" loading="lazy" decoding="async"></button>' +
      '<figcaption><span class="mono">' + esc(a.label) + '</span></figcaption></figure>';
  }).join("");

  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) openCase(parseInt(o.getAttribute("data-open"), 10));
    var l = e.target.closest("[data-lab]");
    if (l) openLightbox(data.archive.map(function (a) { return { src: a.src, alt: a.alt, cap: a.label }; }), parseInt(l.getAttribute("data-lab"), 10));
    var g = e.target.closest("[data-gal]");
    if (g && current >= 0) {
      var p = data.selected[current];
      openLightbox(p.gallery.map(function (x) { return { src: x.src, alt: x.alt, cap: p.title }; }), parseInt(g.getAttribute("data-gal"), 10));
    }
  });

  function renderCase(i) {
    var p = data.selected[i];
    var n = data.selected.length;
    var prev = (i - 1 + n) % n, next = (i + 1) % n;
    barLabel.textContent = "Caso " + p.index + " / " + pad(n);
    inner.innerHTML =
      '<div class="case-kicker"><span class="tag">' + esc(p.index) + '</span>' + p.focus.map(function (f) { return '<span class="tag">' + esc(f) + '</span>'; }).join("") + '</div>' +
      '<h2 class="case-title" id="case-title">' + esc(p.title) + '</h2><p class="case-sub">' + esc(p.subtitle) + '</p>' +
      '<div class="case-body">' +
        '<dl class="case-facts"><div><dt class="mono">Rol</dt><dd>' + esc(p.role) + '</dd></div><div><dt class="mono">Enfoque</dt><dd>' + esc(p.focus.join(" · ")) + '</dd></div></dl>' +
        '<div class="case-text">' +
          '<div><h3 class="mono">Contexto</h3><p>' + esc(p.context) + '</p></div>' +
          '<div><h3 class="mono">Dirección</h3><p>' + esc(p.direction) + '</p><h3 class="mono" style="margin-top:22px">Entregables</h3><ul>' + p.deliverables.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + '</ul></div>' +
        '</div>' +
      '</div>' +
      '<div class="case-gallery">' + p.gallery.map(function (g, k) {
        return '<figure data-gal="' + k + '" tabindex="0" role="button" aria-label="Ampliar imagen ' + (k + 1) + '"><div class="frame"><img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="' + (k < 2 ? "eager" : "lazy") + '" decoding="async"></div><figcaption class="mono">' + pad(k + 1) + ' · ' + esc(g.alt) + '</figcaption></figure>';
      }).join("") + '</div>' +
      '<div class="case-foot"><button type="button" data-go="' + prev + '">← ' + esc(data.selected[prev].title) + '</button><button type="button" data-go="' + next + '">' + esc(data.selected[next].title) + ' →</button></div>';
    inner.querySelectorAll("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { renderCase(parseInt(b.getAttribute("data-go"), 10)); modal.scrollTop = 0; });
    });
    current = i;
    if (history.replaceState) history.replaceState(null, "", "#" + p.id);
  }

  function lock() { document.body.classList.add("locked"); }
  function unlock() { if (modal.hidden && lb.hidden) document.body.classList.remove("locked"); }

  function openCase(i) {
    lastFocus = document.activeElement;
    renderCase(i);
    modal.hidden = false;
    modal.scrollTop = 0;
    lock();
    closeBtn.focus({ preventScroll: true });
  }
  function closeCase() {
    modal.hidden = true;
    unlock();
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  closeBtn.addEventListener("click", closeCase);
  document.getElementById("case-prev").addEventListener("click", function () { renderCase((current - 1 + data.selected.length) % data.selected.length); modal.scrollTop = 0; });
  document.getElementById("case-next").addEventListener("click", function () { renderCase((current + 1) % data.selected.length); modal.scrollTop = 0; });

  // Lightbox
  function showLb() {
    var it = lbItems[lbIndex];
    lbImg.src = it.src; lbImg.alt = it.alt || "";
    lbCap.textContent = pad(lbIndex + 1) + " / " + pad(lbItems.length) + (it.cap ? " · " + it.cap : "");
  }
  function openLightbox(items, idx) { lbItems = items; lbIndex = idx; showLb(); lb.hidden = false; lock(); document.getElementById("lb-close").focus({ preventScroll: true }); }
  function closeLightbox() { lb.hidden = true; unlock(); }
  function stepLb(d) { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; showLb(); }
  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", function () { stepLb(-1); });
  document.getElementById("lb-next").addEventListener("click", function () { stepLb(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });

  document.addEventListener("keydown", function (e) {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLb(1);
      if (e.key === "ArrowLeft") stepLb(-1);
      return;
    }
    if (modal.hidden) return;
    if (e.key === "Escape") closeCase();
    if (e.key === "ArrowRight") { renderCase((current + 1) % data.selected.length); modal.scrollTop = 0; }
    if (e.key === "ArrowLeft") { renderCase((current - 1 + data.selected.length) % data.selected.length); modal.scrollTop = 0; }
  });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-gal]")) { e.preventDefault(); e.target.click(); }
  });

  // Mobile menu
  var menuBtn = document.getElementById("menu-btn");
  var nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }); });

  // Deep link
  var hash = location.hash.replace("#", "");
  var idx = data.selected.findIndex(function (p) { return p.id === hash; });
  if (idx >= 0) openCase(idx);


  // Scroll reveal
  (function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    var groups = [
      [".sec-head"],
      ["#preview-grid .pcard"],
      ["#works .work"],
      [".caps .cap"],
      ["#lab .lab-item"],
      [".portrait", ".about-body"],
      [".contact .sec-head", ".contact-title", ".contact-link", ".contact .foot"]
    ];
    var items = [];
    groups.forEach(function (sels) {
      var nodes = [];
      sels.forEach(function (sel) { document.querySelectorAll(sel).forEach(function (n) { nodes.push(n); }); });
      nodes.forEach(function (n, k) {
        n.classList.add("rv");
        n.style.setProperty("--rv-delay", Math.min(k, 5) * 80 + "ms");
        items.push(n);
      });
    });
    if (!items.length) return;
    root.classList.add("reveal-on");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (n) { io.observe(n); });
    // Fallback: reveal anything still hidden after a while if observer never fires.
    setTimeout(function () {
      items.forEach(function (n) {
        var r = n.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) n.classList.add("in");
      });
    }, 5000);
  })();

  document.getElementById("year").textContent = new Date().getFullYear();
})();
