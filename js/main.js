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


  // Projects: editorial rows
  works.innerHTML = data.selected.map(function (p, i) {
    return '<button class="work" type="button" data-open="' + i + '" aria-label="Abrir caso ' + esc(p.title) + '">' +
      '<div class="work-info"><span class="mono work-n">' + esc(p.index) + ' / ' + pad(data.selected.length) + '</span>' +
      '<h3 class="work-title">' + esc(p.title) + '</h3><p class="work-sub">' + esc(p.subtitle) + '</p>' +
      '<div class="work-tags">' + p.focus.map(function (f) { return '<span class="tag">' + esc(f) + '</span>'; }).join("") + '</div>' +
      '<span class="work-cta">Ver caso <span aria-hidden="true">↗</span></span></div>' +
      '<div class="work-media' + (p.hoverImage ? " has-reveal" : "") + (p.coverStyle === "logo" ? " is-logo" : "") + '">' +
      (p.hoverImage ? '<img class="work-reveal" src="' + esc(p.hoverImage) + '" alt="" aria-hidden="true" loading="lazy" decoding="async">' : "") +
      '<img class="work-cover" src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" loading="lazy" decoding="async"></div>' +
      '</button>';
  }).join("");

  var countEl = document.getElementById("case-count");
  if (countEl) countEl.textContent = pad(data.selected.length) + " casos";

  // Trabajos varios: carrusel visual, sin pies de foto. Se duplica para el bucle infinito.
  function reelCard(a, i, clone) {
    var orient = a.orient === "portrait" ? "is-portrait" : "is-landscape";
    var ratio = a.ratio || (a.orient === "portrait" ? "4 / 5" : "16 / 9");
    var media;
    if (a.type === "video") {
      media = '<video src="' + esc(a.src) + '" poster="' + esc(a.poster || "") + '" muted loop playsinline preload="metadata" aria-label="' + esc(a.alt) + '"></video><span class="reel-play" aria-hidden="true"></span>';
    } else {
      media = '<img src="' + esc(a.src) + '" alt="' + esc(a.alt) + '" loading="lazy" decoding="async" draggable="false">';
    }
    return '<figure class="reel-item ' + orient + '"' + (clone ? ' aria-hidden="true"' : "") + ' style="--ar:' + esc(ratio) + '"><button class="reel-media" type="button" data-lab="' + i + '" aria-label="Ampliar: ' + esc(a.alt || a.label || "pieza") + '"' + (clone ? ' tabindex="-1"' : "") + '>' + media + '</button></figure>';
  }
  lab.innerHTML = data.archive.map(function (a, i) { return reelCard(a, i, false); }).join("") +
    data.archive.map(function (a, i) { return reelCard(a, i, true); }).join("");

  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) openCase(parseInt(o.getAttribute("data-open"), 10));
    var l = e.target.closest("[data-lab]");
    if (l) openLightbox(data.archive.map(function (a) { return { type: a.type || "image", src: a.src, poster: a.poster, alt: a.alt, cap: a.label }; }), parseInt(l.getAttribute("data-lab"), 10));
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
      (p.links && p.links.length ? '<div class="case-links">' + p.links.map(function (l) {
        return '<a class="case-link" href="' + esc(l.href) + '" target="_blank" rel="noopener"><span class="mono">' + esc(l.label) + '</span><span>' + esc(l.value) + '</span><span aria-hidden="true">↗</span></a>';
      }).join("") + '</div>' : "") +
      (p.notice ? '<div class="case-notice"><span class="mono">Confidencialidad</span><p>' + esc(p.notice) + '</p></div>' : "") +
      (p.video ? '<div class="case-video"><div class="case-video-head"><span class="mono">' + esc(p.video.label) + '</span><span class="mono">Vídeo</span></div><div class="case-video-stage' + (p.id === "synora" || p.video.portrait ? " is-portrait" : "") + '"><video controls playsinline muted loop preload="metadata" poster="' + esc(p.video.poster) + '" aria-label="' + esc(p.video.label) + '"><source src="' + esc(p.video.src) + '" type="video/mp4"></video></div></div>' : "") +
      (p.gallery && p.gallery.length ? '<div class="case-gallery">' + p.gallery.map(function (g, k) {
        var span = g.span || "half";
        var fit = g.fit === "contain" ? " is-contain" : "";
        var bg = g.bg ? ' style="background:' + esc(g.bg) + '"' : "";
        return '<figure class="s-' + esc(span) + fit + '" data-gal="' + k + '" tabindex="0" role="button" aria-label="Ampliar imagen ' + (k + 1) + '"><div class="frame"' + bg + '><img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="' + (k < 2 ? "eager" : "lazy") + '" decoding="async"' + bg + '></div><figcaption class="mono">' + esc(g.alt) + '</figcaption></figure>';
      }).join("") + '</div>' : "") +
      '<div class="case-foot"><button type="button" data-go="' + prev + '">← ' + esc(data.selected[prev].title) + '</button><button type="button" data-go="' + next + '">' + esc(data.selected[next].title) + ' →</button></div>';
    inner.querySelectorAll("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { switchCase(parseInt(b.getAttribute("data-go"), 10)); });
    });
    current = i;
  }

  function lock() { document.body.classList.add("locked"); }
  function unlock() { if (modal.hidden && lb.hidden) document.body.classList.remove("locked"); }

  function pushCaseHistory(id) {
    if (history.pushState) {
      history.pushState({ view: "case", id: id }, "", "#" + id);
    }
  }
  function switchCase(i, fromHistory) {
    renderCase(i);
    modal.scrollTop = 0;
    if (!fromHistory) pushCaseHistory(data.selected[i].id);
  }
  function openCase(i, fromHistory) {
    if (modal.hidden) lastFocus = document.activeElement;
    renderCase(i);
    modal.hidden = false;
    modal.scrollTop = 0;
    lock();
    closeBtn.focus({ preventScroll: true });
    if (!fromHistory) pushCaseHistory(data.selected[i].id);
  }
  function hideCaseDom() {
    inner.querySelectorAll("video").forEach(function (v) { v.pause(); });
    modal.hidden = true;
    unlock();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function closeCase(fromHistory) {
    if (modal.hidden) return;
    if (!fromHistory && history.state && history.state.view === "case") {
      history.back();
      return;
    }
    hideCaseDom();
    if (!fromHistory && history.replaceState && location.hash) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }
  closeBtn.addEventListener("click", function () { closeCase(false); });
  document.getElementById("case-prev").addEventListener("click", function () { switchCase((current - 1 + data.selected.length) % data.selected.length); });
  document.getElementById("case-next").addEventListener("click", function () { switchCase((current + 1) % data.selected.length); });

  // Lightbox
  var lbVideo = document.getElementById("lb-video");
  function showLb() {
    var it = lbItems[lbIndex];
    if (lbVideo) { lbVideo.pause(); lbVideo.removeAttribute("src"); lbVideo.hidden = true; }
    if (it.type === "video" && lbVideo) {
      lbImg.hidden = true;
      lbVideo.hidden = false;
      lbVideo.poster = it.poster || "";
      lbVideo.src = it.src;
    } else {
      lbImg.hidden = false;
      lbImg.src = it.src; lbImg.alt = it.alt || "";
    }
    lbCap.textContent = pad(lbIndex + 1) + " / " + pad(lbItems.length) + (it.cap ? " · " + it.cap : "");
  }
  function openLightbox(items, idx) {
    lbItems = items;
    lbIndex = idx;
    showLb();
    lb.hidden = false;
    lock();
    document.getElementById("lb-close").focus({ preventScroll: true });
    if (history.pushState) {
      var prevCase = !modal.hidden && current >= 0 ? data.selected[current].id : null;
      history.pushState({ view: "lightbox", caseId: prevCase }, "", location.hash || location.pathname + location.search);
    }
  }
  function hideLightboxDom() {
    if (lbVideo) lbVideo.pause();
    lb.hidden = true;
    unlock();
  }
  function closeLightbox(fromHistory) {
    if (lb.hidden) return;
    if (!fromHistory && history.state && history.state.view === "lightbox") {
      history.back();
      return;
    }
    hideLightboxDom();
  }
  function stepLb(d) { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; showLb(); }
  document.getElementById("lb-close").addEventListener("click", function () { closeLightbox(false); });
  document.getElementById("lb-prev").addEventListener("click", function () { stepLb(-1); });
  document.getElementById("lb-next").addEventListener("click", function () { stepLb(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(false); });

  // Touch swipe inside lightbox (mobile)
  var lbTouchX = 0, lbTouchY = 0;
  lb.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) return;
    lbTouchX = e.touches[0].clientX;
    lbTouchY = e.touches[0].clientY;
  }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (!e.changedTouches.length || lb.hidden) return;
    var dx = e.changedTouches[0].clientX - lbTouchX;
    var dy = e.changedTouches[0].clientY - lbTouchY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepLb(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  // Browser Back / Forward (PC arrows & mobile swipe-back)
  window.addEventListener("popstate", function (e) {
    var st = e.state;
    if (!lb.hidden && (!st || st.view !== "lightbox")) {
      hideLightboxDom();
    }
    var targetId = (st && st.view === "case" && st.id) ? st.id : location.hash.replace("#", "");
    var targetIdx = data.selected.findIndex(function (p) { return p.id === targetId; });
    if (targetIdx >= 0) {
      if (modal.hidden) openCase(targetIdx, true);
      else if (current !== targetIdx) switchCase(targetIdx, true);
    } else if (!modal.hidden) {
      hideCaseDom();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLb(1);
      if (e.key === "ArrowLeft") stepLb(-1);
      return;
    }
    if (modal.hidden) return;
    if (e.key === "Escape") closeCase();
    if (e.key === "ArrowRight") { switchCase((current + 1) % data.selected.length); }
    if (e.key === "ArrowLeft") { switchCase((current - 1 + data.selected.length) % data.selected.length); }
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
  if (idx >= 0) openCase(idx, true);


  // Scroll reveal
  (function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    var groups = [
      [".sec-head"],
            ["#works .work"],
      [".caps .cap"],
      ["#lab .reel-item"],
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


  // Reel: bucle infinito, altura uniforme, pausa al pasar el cursor o tocar.
  (function () {
    var reel = lab;
    var prev = document.getElementById("reel-prev");
    var next = document.getElementById("reel-next");
    if (!reel || !data.archive.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var paused = false;
    var hovering = false;
    var dragging = false;
    var touching = false;
    var resumeTimer = 0;
    var loopWidth = 0;

    function measure() {
      var items = reel.querySelectorAll(".reel-item");
      var n = data.archive.length;
      if (items.length < n * 2) { loopWidth = 0; return; }
      loopWidth = items[n].offsetLeft - items[0].offsetLeft;
    }
    function wrap() {
      if (loopWidth <= 0) return;
      if (reel.scrollLeft >= loopWidth) reel.scrollLeft -= loopWidth;
      else if (reel.scrollLeft < 0) reel.scrollLeft += loopWidth;
    }
    function hold(ms) {
      paused = true;
      clearTimeout(resumeTimer);
      if (ms) resumeTimer = setTimeout(function () { if (!hovering && !dragging && !touching) paused = false; }, ms);
    }
    function releaseSoon() {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function () {
        if (!hovering && !dragging && !touching && lb.hidden) paused = false;
      }, 1400);
    }

    measure();
    window.addEventListener("resize", measure);
    reel.querySelectorAll("img, video").forEach(function (m) {
      m.addEventListener("loadedmetadata", measure);
      m.addEventListener("load", measure);
    });

    function step(dir) {
      var item = reel.querySelector(".reel-item");
      var w = item ? item.getBoundingClientRect().width + 14 : reel.clientWidth * 0.6;
      hold(1600);
      reel.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" });
      releaseSoon();
    }
    if (prev) prev.addEventListener("click", function () { step(-1); });
    if (next) next.addEventListener("click", function () { step(1); });

    reel.addEventListener("mouseenter", function () { hovering = true; paused = true; });
    reel.addEventListener("mouseleave", function () { hovering = false; if (!dragging && !touching) paused = false; });
    reel.addEventListener("focusin", function () { paused = true; });
    reel.addEventListener("focusout", function () { if (!hovering) paused = false; });

    var down = false, startX = 0, startScroll = 0, moved = false;
    reel.addEventListener("pointerdown", function (e) {
      touching = e.pointerType === "touch";
      hold(0);
      if (e.pointerType === "touch") return;
      down = true; dragging = true; moved = false; startX = e.clientX; startScroll = reel.scrollLeft;
    });
    reel.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 6) { moved = true; reel.classList.add("is-drag"); }
      if (moved) { reel.scrollLeft = startScroll - dx; wrap(); }
    });
    function endDrag() {
      down = false; dragging = false; touching = false;
      reel.classList.remove("is-drag");
      releaseSoon();
    }
    reel.addEventListener("pointerup", endDrag);
    reel.addEventListener("pointercancel", endDrag);
    reel.addEventListener("pointerleave", function () { if (down) endDrag(); });
    reel.addEventListener("touchstart", function () { touching = true; hold(0); }, { passive: true });
    reel.addEventListener("touchend", function () { touching = false; releaseSoon(); }, { passive: true });
    reel.addEventListener("wheel", function () { hold(1200); releaseSoon(); }, { passive: true });
    reel.addEventListener("scroll", wrap, { passive: true });
    reel.addEventListener("click", function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);

    if (!reduce) {
      var last = performance.now();
      function tick(now) {
        var dt = Math.min(48, now - last);
        last = now;
        if (!paused && lb.hidden && modal.hidden && loopWidth > 0) {
          reel.scrollLeft += dt * 0.035;
          wrap();
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    if (!reduce && "IntersectionObserver" in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var v = en.target;
          if (en.isIntersecting) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
          else v.pause();
        });
      }, { threshold: 0.35 });
      reel.querySelectorAll("video").forEach(function (v) { vio.observe(v); });
    }
  })();


  // Copy email on click (while keeping text directly selectable)
  var copyEl = document.getElementById("copy-email");
  var copyHint = document.getElementById("copy-email-hint");
  if (copyEl && copyHint) {
    function doCopy() {
      var sel = window.getSelection && window.getSelection().toString();
      if (sel) return;
      var val = copyEl.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(function () {
          copyHint.textContent = "Copiado ✓";
          setTimeout(function () { copyHint.textContent = "Copiar"; }, 2200);
        }).catch(function () {});
      }
    }
    copyEl.addEventListener("click", doCopy);
    copyEl.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); doCopy(); } });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
