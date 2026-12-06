/* VK Tyres – motion & interaction layer (no dependencies).
   Progressive enhancement: if this file fails, the site still works and stays fully visible. */
(function () {
  "use strict";
  var d = document, root = d.documentElement, S = window.SITE || {};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var page = d.body.getAttribute("data-page");
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var mk = function (tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

  root.classList.add("fx"); if (reduce) root.classList.add("reduce");

  /* ---------- 1. headline word reveal ---------- */
  function split(el) {
    var i = 0; el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(d.createTextNode(" ")); return; }
            var w = mk("span", "w"), s = mk("span"); s.textContent = t; s.style.setProperty("--i", i++); s.setAttribute("aria-hidden", "true"); w.appendChild(s); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    })(el);
  }
  $$("main h1").forEach(split);

  /* ---------- 2. hero extras: aurora, spotlight, tyre watermark, scroll cue, marquee ---------- */
  var hero = $(".hero"), collage = $(".collage"), mark = null;
  if (hero) {
    hero.insertBefore(mk("div", "aur", "<i></i><i></i>"), hero.firstChild);
    hero.insertBefore(mk("div", "spot"), hero.firstChild);
    mark = mk("div", "mark", '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="none" stroke="#fff" stroke-width="10"/><circle cx="100" cy="100" r="78" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 7"/><circle cx="100" cy="100" r="40" fill="none" stroke="#fff" stroke-width="5"/>' + [0, 72, 144, 216, 288].map(function (a) { return '<rect x="96" y="22" width="8" height="48" rx="4" fill="#fff" transform="rotate(' + a + ' 100 100)"/>'; }).join("") + '</svg>');
    hero.insertBefore(mark, hero.firstChild);
    hero.appendChild(mk("div", "cue"));
    if (fine && !reduce) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        hero.style.setProperty("--mx", (x * 100) + "%"); hero.style.setProperty("--my", (y * 100) + "%");
        if (collage) collage.style.transform = "perspective(1400px) rotateY(" + ((x - .5) * 7).toFixed(2) + "deg) rotateX(" + ((.5 - y) * 5).toFixed(2) + "deg)";
      });
      hero.addEventListener("pointerleave", function () { if (collage) collage.style.transform = ""; });
    }
    var strip = $(".statbar");
    if (strip && S.badges) {
      var words = S.badges.concat(["Tyre Fitting", "Wheel Balancing", "Wheel Alignment", "Nitrogen Filling", (S.branches ? S.branches.length : 4) + " Outlets across Pune"]);
      var one = words.map(function (w, i) { return "<span" + (i % 2 ? ' class="o"' : "") + ">" + w.replace(/&/g, "&amp;") + "</span><span><i>✦</i></span>"; }).join("");
      var mq = mk("div", "marquee", '<div class="track" aria-hidden="true">' + one + one + "</div>");
      mq.setAttribute("role", "presentation"); strip.parentNode.insertBefore(mq, strip.nextSibling);
    }
  }
  /* parallax hooks */
  var sp = { "c1": -.05, "c2": .03, "c3": .07, "f1": -.1, "f2": .06 };
  Object.keys(sp).forEach(function (k) { var e = $(".collage ." + k); if (e) e.setAttribute("data-speed", sp[k]); });

  /* ---------- 3. progress bar, back-to-top ---------- */
  var bar = mk("div", "progress"); d.body.appendChild(bar);
  var btt = mk("button", "btt", '<svg viewBox="0 0 56 56" aria-hidden="true"><circle class="bg" cx="28" cy="28" r="25"/><circle class="fg" cx="28" cy="28" r="25"/></svg><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" style="position:relative;transform:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>');
  btt.setAttribute("aria-label", "Back to top"); d.body.appendChild(btt);
  var fg = $(".fg", btt);

  /* ---------- 4. eased anchor scrolling ---------- */
  var stopScroll = false;
  ["wheel", "touchstart", "keydown"].forEach(function (ev) { window.addEventListener(ev, function () { stopScroll = true; }, { passive: true }); });
  function scrollToY(y, dur) {
    var s = window.scrollY, dist = y - s;
    if (reduce || Math.abs(dist) < 2) { window.scrollTo(0, y); return; }
    dur = dur || clamp(Math.abs(dist) * .55, 600, 1300); var t0 = null; stopScroll = false;
    (function step(t) { if (t0 === null) t0 = t; var p = clamp((t - t0) / dur, 0, 1); window.scrollTo(0, s + dist * ease(p)); if (p < 1 && !stopScroll) requestAnimationFrame(step); })(performance.now());
  }
  function offset() { return $(".jump") ? 150 : 92; }
  d.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (a) {
      var h = a.getAttribute("href") || "";
      if (h.length > 1 && h.charAt(0) === "#") {
        var t = d.getElementById(h.slice(1));
        if (t) { e.preventDefault(); scrollToY(t.getBoundingClientRect().top + window.scrollY - offset()); try { history.pushState(null, "", h); } catch (x) {} return; }
      }
      /* page transition */
      if (!reduce && !e.defaultPrevented && e.button === 0 && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) && !a.target && !a.hasAttribute("download") &&
        a.protocol === location.protocol && a.host === location.host && a.pathname !== location.pathname && /^https?:|^file:/.test(a.protocol)) {
        e.preventDefault(); d.body.classList.add("pg-out"); var href = a.href; setTimeout(function () { location.href = href; }, 240);
      }
    }
  });
  window.addEventListener("pageshow", function () { d.body.classList.remove("pg-out"); });
  btt.addEventListener("click", function () { scrollToY(0, 1000); });

  /* ---------- 5. scroll loop (rAF) ---------- */
  var hdr = $("#hdr"), lastY = window.scrollY, ticking = false, par = $$("[data-speed]"), parImgs = $$(".sc-media img"), tls = $$(".timeline");
  var menuOpen = function () { var n = $("#nav"); return n && n.classList.contains("open"); };
  function update() {
    ticking = false;
    var y = window.scrollY, max = root.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? clamp(y / max, 0, 1) : 0) + ")";
    fg.style.strokeDashoffset = 157 - 157 * (max > 0 ? clamp(y / max, 0, 1) : 0);
    btt.classList.toggle("show", y > 700);
    if (hdr) {
      if (y > 260 && y > lastY + 6 && !menuOpen()) { hdr.classList.add("hide"); root.classList.add("hdr-hide"); lastY = y; }
      else if (y < lastY - 6 || y <= 260) { hdr.classList.remove("hide"); root.classList.remove("hdr-hide"); lastY = y; }
    }
    if (!reduce) {
      if (y < window.innerHeight * 1.4) par.forEach(function (e) { e.style.translate = "0 " + (y * parseFloat(e.getAttribute("data-speed"))).toFixed(1) + "px"; });
      if (mark && y < window.innerHeight * 1.4) mark.style.rotate = (y * .12).toFixed(1) + "deg";
      parImgs.forEach(function (im) {
        var r = im.parentNode.getBoundingClientRect(); if (r.bottom < -50 || r.top > window.innerHeight + 50) return;
        im.style.translate = "0 " + (((r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight) * -34).toFixed(1) + "px";
      });
    }
    tls.forEach(function (tl) {
      var r = tl.getBoundingClientRect(), p = clamp((window.innerHeight * .62 - r.top) / r.height, 0, 1);
      tl.style.setProperty("--tl", p.toFixed(3));
      $$("li", tl).forEach(function (li) { li.classList.toggle("on", li.getBoundingClientRect().top < window.innerHeight * .62); });
    });
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update); update();

  /* ---------- 6. reveal on scroll (staggered) ---------- */
  $$(".stat,.pill").forEach(function (e) { e.classList.add("rv"); });
  $$(".sc-media").forEach(function (e) { e.setAttribute("data-rv", "scale"); });
  var seen = [];
  $$(".rv").forEach(function (el) {
    var p = el.parentNode; if (seen.indexOf(p) > -1) return; seen.push(p);
    Array.prototype.filter.call(p.children, function (c) { return c.classList.contains("rv"); }).forEach(function (k, i) { k.style.setProperty("--d", Math.min(i, 6) * 90 + "ms"); });
  });
  var items = $$(".rv");
  function revealDone(el) { setTimeout(function () { el.classList.remove("rv", "in"); el.removeAttribute("data-rv"); el.style.removeProperty("--d"); }, 1500); }
  if (reduce || !("IntersectionObserver" in window)) items.forEach(function (el) { el.classList.add("in"); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); revealDone(e.target); } }); }, { threshold: .1, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
    setTimeout(function () { items.forEach(function (el) { if (!el.classList.contains("in") && el.getBoundingClientRect().top < window.innerHeight * .9) { el.classList.add("in"); revealDone(el); } }); }, 1400);
  }

  /* ---------- 7. count-up stats ---------- */
  $$(".stat b").forEach(function (b) {
    var m = b.textContent.match(/^(\d+(?:\.\d+)?)(.*)$/); if (!m || reduce) return;
    var end = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, suf = m[2], start = end > 1900 ? end - 30 : 0, done = false;
    b.textContent = start.toFixed(dec) + suf;
    function run() {
      if (done) return; done = true; var t0 = performance.now();
      (function step(t) { var p = clamp((t - t0) / 1700, 0, 1), v = start + (end - start) * (1 - Math.pow(1 - p, 4)); b.textContent = (dec ? v.toFixed(dec) : Math.round(v)) + suf; if (p < 1) requestAnimationFrame(step); })(t0);
    }
    if ("IntersectionObserver" in window) { var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: .6 }); o.observe(b); } else run();
  });

  /* ---------- 8. card tilt + magnetic buttons (mouse only) ---------- */
  if (fine && !reduce) {
    $$(".hero .btn,.cta .btn,.header-cta .btn").forEach(function (b) { b.classList.add("mag"); });
    var curCard = null, curMag = null;
    d.addEventListener("pointermove", function (e) {
      var t = e.target; if (!t.closest) return;
      var c = t.closest(".card,.feature,.bcard");
      if (curCard && curCard !== c) { curCard.classList.remove("tilting"); curCard.style.transform = ""; }
      curCard = c;
      if (c && !c.closest(".modal")) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.classList.add("tilting"); c.style.transform = "perspective(1000px) rotateX(" + ((.5 - y) * 6).toFixed(2) + "deg) rotateY(" + ((x - .5) * 8).toFixed(2) + "deg) translateY(-5px)";
        c.style.setProperty("--gx", (x * 100) + "%"); c.style.setProperty("--gy", (y * 100) + "%");
      }
      var m = t.closest(".mag");
      if (curMag && curMag !== m) curMag.style.translate = "";
      curMag = m;
      if (m) { var br = m.getBoundingClientRect(); m.style.translate = ((e.clientX - br.left - br.width / 2) * .22).toFixed(1) + "px " + ((e.clientY - br.top - br.height / 2) * .32).toFixed(1) + "px"; }
    }, { passive: true });
    d.addEventListener("pointerleave", function () { if (curCard) { curCard.classList.remove("tilting"); curCard.style.transform = ""; } if (curMag) curMag.style.translate = ""; }, true);
  }

  /* ---------- 9. image fade-in ---------- */
  var imgs = $$(".thumb img,.sc-media img,.collage img,.gal img,.journey img,.avatar img,.card img");
  imgs.forEach(function (im) {
    if (im.complete && im.naturalWidth) return;
    im.classList.add("ld"); im.addEventListener("load", function () { im.classList.add("on"); }); im.addEventListener("error", function () { im.classList.add("on"); });
  });
  setTimeout(function () { $$("img.ld").forEach(function (im) { im.classList.add("on"); }); }, 3500);

  /* ---------- 10. mobile nav stagger, outlet scroll-spy, footer wordmark ---------- */
  $$("#nav a").forEach(function (a, i) { a.style.setProperty("--i", i); });
  var jump = $(".jump"), cards = $$(".odetail");
  if (jump && cards.length && "IntersectionObserver" in window) {
    var chips = $$("a", jump);
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) chips.forEach(function (c) { var on = c.getAttribute("href") === "#" + e.target.id; c.classList.toggle("on", on); if (on && jump.scrollWidth > jump.clientWidth) jump.scrollTo({ left: c.offsetLeft - 20, behavior: "smooth" }); }); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    cards.forEach(function (c) { spy.observe(c); });
  }
  var ft = $(".footer .container"); if (ft) ft.appendChild(mk("div", "bigmark", "VK TYRES")).setAttribute("aria-hidden", "true");
})();
