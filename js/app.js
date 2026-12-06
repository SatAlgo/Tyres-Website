/* VK Tyres – shared rendering + behaviour. All content comes from js/config.js */
(function () {
  "use strict";
  var S = window.SITE;
  document.documentElement.classList.add("js");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var tel = function (p) { return "tel:" + String(p).replace(/[^\d+]/g, ""); };
  var wa = function (text, num) { return "https://wa.me/" + (num || S.whatsapp) + (text ? "?text=" + encodeURIComponent(text) : ""); };
  var mount = function (id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; return el; };
  var page = document.body.getAttribute("data-page") || "home";
  var byId = function (arr, id) { return arr.filter(function (x) { return x.id === id; })[0]; };
  var brandName = function (id) { var b = byId(S.brands, id); return b ? b.name : id; };
  var catName = function (id) { var c = byId(S.categories, id); return c ? c.name : id; };
  var bPhone = function (b) { return (b && b.phone) || S.phone; };
  var bWa = function (b) { return (b && b.whatsapp) || S.whatsapp; };
  var dir = function (q) { return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q); };
  var mapEmbed = function (q, cls) { return '<iframe class="' + (cls || "map") + '" loading="lazy" title="Map: ' + esc(q) + '" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + encodeURIComponent(q) + '&output=embed"></iframe>'; };

  /* ---------- icons ---------- */
  var P = {
    phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
    wa: "M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z",
    pin: "M12 22s7-5.6 7-12a7 7 0 1 0-14 0c0 6.4 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
    arrow: "M5 12h14M13 6l6 6-6 6",
    check: "M20 6 9 17l-5-5",
    star: "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z",
    shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
    store: "M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-6h6v6",
    layers: "M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
    bike: "M5.5 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18.5 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM12 17l-3-6h5l3 6M9 11 7 7H5",
    wrench: "M14.7 6.3a4 4 0 0 0 5 5L22 13.6 13.6 22l-3.3-3.3 8.4-8.4M2 2l6 6M5 11 2 8l6-6 3 3",
    msg: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
    car: "M5 17H3v-5l2-5h14l2 5v5h-2M5 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0M9 17h6M3 12h18"
  };
  var ic = function (n) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[n] + '"/></svg>'; };
  var whyIcons = ["shield", "store", "layers", "car", "wrench", "msg"];
  var tyreSVG = '<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="#07090c"/><circle cx="100" cy="100" r="86" fill="none" stroke="#2a313c" stroke-width="2" stroke-dasharray="3 5"/><circle cx="100" cy="100" r="62" fill="#c9d0db"/><circle cx="100" cy="100" r="54" fill="#eef1f6"/><g fill="#9aa5b8">' + [0, 72, 144, 216, 288].map(function (d) { return '<rect x="96" y="50" width="8" height="38" rx="4" transform="rotate(' + d + ' 100 100)"/>'; }).join("") + '</g><circle cx="100" cy="100" r="13" fill="#d4161c"/></svg>';

  /* ---------- opening hours ---------- */
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var mins = function (t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; };
  var fmt = function (t) { var p = t.split(":"), h = +p[0], m = p[1]; return ((h + 11) % 12 + 1) + ":" + m + " " + (h >= 12 ? "PM" : "AM"); };
  function istNow() { var d = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() }; }
  function status(b) {
    var n = istNow(), shut = b.closed.indexOf(n.day) > -1;
    if (!shut && n.min >= mins(b.open) && n.min < mins(b.close)) {
      var left = mins(b.close) - n.min;
      return { open: true, text: left <= 60 ? "Closing soon · " + fmt(b.close) : "Open now · until " + fmt(b.close) };
    }
    for (var i = (!shut && n.min < mins(b.open)) ? 0 : 1; i <= 7; i++) {
      var d = (n.day + i) % 7; if (b.closed.indexOf(d) === -1) return { open: false, text: "Closed · opens " + (i === 0 ? "today" : i === 1 ? "tomorrow" : DAYS[d].slice(0, 3)) + " " + fmt(b.open) };
    }
    return { open: false, text: "Closed" };
  }
  function hoursSummary(b) {
    if (!b.closed.length) return "Daily " + fmt(b.open) + " – " + fmt(b.close);
    return "Open " + fmt(b.open) + " – " + fmt(b.close) + " · closed " + b.closed.map(function (d) { return DAYS[d] + "s"; }).join(", ");
  }
  var ratingHtml = function (b) { return b.rating ? '<div class="rate"><span class="stars">★★★★★</span> ' + b.rating.score.toFixed(1) + ' <span class="muted" style="font-weight:500">· ' + b.rating.count + ' reviews on Google</span></div>' : ""; };
  var active = function () { return S.branches.filter(function (b) { return b.active !== false; }); };
  var branchLabel = function (b) { return b.area + " – " + b.type; };

  /* ---------- photo with graceful fallback ---------- */
  function outletMedia(b, extra) {
    var tile = '<div class="tile">' + tyreSVG + '<small>' + esc(b.brand) + '</small><b>' + esc(b.area) + '</b></div>';
    if (!b.photo) return tile;
    return '<img loading="lazy" src="' + esc(b.photo) + '" alt="' + esc(b.name + ", " + b.area + " – VK Tyres outlet") + '" onerror="this.outerHTML=this.getAttribute(\'data-fb\')" data-fb="' + esc(tile) + '">';
  }

  /* ---------- SEO / analytics ---------- */
  function jsonLd() {
    var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var graph = active().map(function (b) {
      var openDays = [0, 1, 2, 3, 4, 5, 6].filter(function (d) { return b.closed.indexOf(d) === -1; }).map(function (d) { return dayNames[d]; });
      return { "@type": "TireShop", name: b.name + " – " + b.area, url: S.siteUrl + "/branches.html#" + b.id, telephone: bPhone(b), address: { "@type": "PostalAddress", streetAddress: b.address, addressCountry: "IN" },
        openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: openDays, opens: b.open, closes: b.close }], parentOrganization: { "@type": "Organization", name: S.legalName } };
    });
    var s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }); document.head.appendChild(s);
  }
  if (S.analyticsId) {
    var g = document.createElement("script"); g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(S.analyticsId); document.head.appendChild(g);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag("js", new Date()); gtag("config", S.analyticsId);
  }

  /* ---------- header / footer ---------- */
  var NAV = [["index.html", "Home", "home"], ["about.html", "About", "about"], ["brands.html", "Brands", "brands"], ["products.html", "Tyres", "products"], ["services.html", "Services", "services"], ["branches.html", "Outlets", "branches"], ["gallery.html", "Gallery", "gallery"], ["contact.html", "Contact", "contact"]];
  var HELLO = "Hi " + "VK Tyres" + ", I have a tyre enquiry.";
  function header() {
    mount("site-header",
      (S.demoMode ? '<div class="demo-ribbon">Preview build – outlet phone numbers and a few details are pending confirmation before launch.</div>' : "") +
      '<div class="topbar"><div class="container"><span class="tb-left">' + ic("pin") + ' ' + active().length + ' outlets across Pune – Dighi · Dhanore · Lohegaon</span><a href="' + tel(S.phone) + '">' + ic("phone") + ' ' + esc(S.phone) + '</a></div></div>' +
      '<header class="header" id="hdr"><div class="container"><a class="logo" href="index.html" aria-label="' + esc(S.name) + ' home"><img src="' + esc(S.logo) + '" alt="" width="50" height="50"><span>' + esc(S.name) + '<small>& Auto Service</small></span></a>' +
      '<nav class="nav" id="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === page ? ' aria-current="page"' : "") + ">" + n[1] + "</a>"; }).join("") +
      '<a class="btn btn-wa nav-cta" target="_blank" rel="noopener" href="' + wa(HELLO) + '">' + ic("wa") + ' WhatsApp us</a></nav>' +
      '<div class="header-cta"><a class="btn btn-outline btn-sm" href="' + tel(S.phone) + '">' + ic("phone") + ' Call</a><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + wa(HELLO) + '">' + ic("wa") + ' WhatsApp</a></div>' +
      '<button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><i></i></button></div></header>');
    var b = $("#menuBtn"), n = $("#nav"), h = $("#hdr");
    function setH() { var r = h.getBoundingClientRect(); n.style.setProperty("--hh", Math.max(r.bottom, 0) + "px"); }
    b.addEventListener("click", function () { setH(); var o = n.classList.toggle("open"); b.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; });
    $$("a", n).forEach(function (a) { a.addEventListener("click", function () { n.classList.remove("open"); b.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; }); });
    var onS = function () { h.classList.toggle("scrolled", window.scrollY > 8); }; onS(); window.addEventListener("scroll", onS, { passive: true });
  }
  function footer() {
    var soc = Object.keys(S.social).filter(function (k) { return S.social[k]; }).map(function (k) { return '<li><a href="' + esc(S.social[k]) + '" target="_blank" rel="noopener">' + k.charAt(0).toUpperCase() + k.slice(1) + "</a></li>"; }).join("");
    mount("site-footer", '<footer class="footer"><div class="container"><div class="fgrid"><div><div class="flogo"><img src="' + esc(S.logo) + '" alt="" width="60" height="60" loading="lazy"><b>' + esc(S.legalName) + '</b></div><p>' + esc(S.tagline) + '</p><p><a href="' + tel(S.phone) + '">' + esc(S.phone) + '</a><br><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a></p></div>' +
      '<div><h4>Explore</h4><ul>' + NAV.map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + "</a></li>"; }).join("") + '</ul></div>' +
      '<div><h4>Our outlets</h4><ul>' + active().map(function (b) { return '<li><a href="branches.html#' + b.id + '"><b style="color:#fff">' + esc(b.area) + '</b><br>' + esc(b.type) + '</a></li>'; }).join("") + '</ul></div>' +
      '<div><h4>Brands</h4><ul>' + S.brands.map(function (b) { return '<li><a href="brands.html#' + b.id + '">' + esc(b.name) + '</a></li>'; }).join("") + soc + '</ul></div></div>' +
      '<div class="legal"><span>© ' + new Date().getFullYear() + ' ' + esc(S.legalName) + '. All rights reserved.</span><span>Brand names and logos belong to their respective owners.</span></div></div></footer>' +
      '<nav class="mobile-bar" aria-label="Quick actions"><a class="c" href="' + tel(S.phone) + '">' + ic("phone") + 'Call</a><a class="w" target="_blank" rel="noopener" href="' + wa(HELLO) + '">' + ic("wa") + 'WhatsApp</a><a class="o" href="branches.html">' + ic("pin") + 'Outlets</a></nav>');
  }

  /* ---------- reusable blocks ---------- */
  var head = function (eb, h, p, center) { return '<div class="section-head rv' + (center ? " center" : "") + '"><span class="eyebrow">' + eb + '</span><h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : "") + '</div>'; };
  function outletCard(b) {
    var st = status(b);
    return '<article class="card outlet rv"><div class="thumb">' + outletMedia(b) + '<span class="chip dark tag">' + esc(b.type) + '</span><span class="status' + (st.open ? "" : " closed") + '">' + esc(st.text) + '</span></div>' +
      '<div class="card-body"><h3>' + esc(b.area) + '</h3>' + ratingHtml(b) +
      '<div class="meta">' + ic("pin") + '<span>' + esc(b.address) + '</span></div>' +
      '<div class="meta">' + ic("clock") + '<span>' + esc(hoursSummary(b)) + '</span></div>' +
      '<div class="btns"><a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="' + dir(b.mapQuery) + '">' + ic("pin") + ' Directions</a><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + wa("Hi VK Tyres " + b.area + ", I have a tyre enquiry.", bWa(b)) + '">' + ic("wa") + ' WhatsApp</a><a class="btn btn-outline btn-sm" href="' + tel(bPhone(b)) + '">' + ic("phone") + ' Call</a></div></div></article>';
  }
  var productImg = function (p) { return p.image ? '<img loading="lazy" src="' + esc(p.image) + '" alt="' + esc(brandName(p.brand) + " " + p.model + " tyres") + '"' + (p.pos ? ' style="object-position:' + esc(p.pos) + '"' : "") + '>' : tyreSVG; };
  var enq = function (p) { return "Hi VK Tyres, I'm interested in " + brandName(p.brand) + " " + p.model + ". Please share sizes, price & availability."; };
  function productCard(p) {
    return '<article class="card rv"><div class="thumb">' + productImg(p) + '</div><div class="card-body"><div><span class="chip red">' + esc(brandName(p.brand)) + '</span> <span class="chip">' + esc(p.tag) + '</span></div><h3 style="margin-top:.5rem">' + esc(p.model) + '</h3><p class="muted" style="font-size:.92rem;margin:0">' + esc(p.desc) + '</p>' +
      '<div class="btns"><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + wa(enq(p)) + '">' + ic("wa") + ' Enquire</a><button class="btn btn-outline btn-sm" data-detail="' + p.id + '">Details</button></div></div></article>';
  }
  function bindDetails(scope) {
    $$("[data-detail]", scope).forEach(function (b) {
      b.addEventListener("click", function () {
        var p = byId(S.products, +b.getAttribute("data-detail")); if (!p) return;
        var m = $("#detailModal"); if (!m) { m = document.createElement("div"); m.id = "detailModal"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); document.body.appendChild(m); m.addEventListener("click", function (e) { if (e.target === m) m.classList.remove("open"); }); }
        m.innerHTML = '<div class="sheet"><button class="x" aria-label="Close">×</button><div class="thumb">' + productImg(p) + '</div><div class="in"><span class="chip red">' + esc(brandName(p.brand)) + '</span> <span class="chip">' + esc(catName(p.cat)) + '</span><h3 style="margin-top:.7rem;font-size:1.5rem">' + esc(p.model) + '</h3><p class="muted">' + esc(p.desc) + '</p><p class="small">Sizes, compatibility and price are confirmed by our team before purchase.</p><div style="display:flex;gap:.6rem;flex-wrap:wrap"><a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa(enq(p)) + '">' + ic("wa") + ' WhatsApp enquiry</a><a class="btn btn-dark" href="' + tel(S.phone) + '">' + ic("phone") + ' Call now</a></div></div></div>';
        m.classList.add("open"); $(".x", m).addEventListener("click", function () { m.classList.remove("open"); }); $(".x", m).focus();
      });
    });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") $$(".modal.open,.lightbox.open").forEach(function (m) { m.classList.remove("open"); }); });
  var ctaBand = function () { return '<div class="cta rv"><div><h2>Not sure which tyre you need?</h2><p>Send us your vehicle model or tyre size – our team will suggest the right options and confirm availability at your nearest outlet.</p></div><div class="btns"><a class="btn btn-light" target="_blank" rel="noopener" href="' + wa(HELLO) + '">' + ic("wa") + ' WhatsApp us</a><a class="btn btn-ghost" href="branches.html">Find an outlet</a></div></div>'; };
  var faqHtml = function () { return '<div class="faq">' + S.faq.map(function (f, i) { return '<details class="rv"' + (i === 0 ? " open" : "") + '><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join("") + '</div>'; };
  function sizeFinder() {
    var opt = function (a, sel) { return a.map(function (v) { return '<option' + (v === sel ? " selected" : "") + '>' + v + '</option>'; }).join(""); };
    var w = [], pr = [], rim = []; for (var i = 135; i <= 315; i += 10) w.push(i); for (i = 30; i <= 85; i += 5) pr.push(i); for (i = 12; i <= 22; i++) rim.push(i);
    return '<form class="finder rv" id="finder" onsubmit="return false"><div class="finder-grid"><div><label for="sw">Width</label><select id="sw">' + opt(w, 195) + '</select></div><div><label for="sp">Profile</label><select id="sp">' + opt(pr, 65) + '</select></div><div><label for="sr">Rim (inch)</label><select id="sr">' + opt(rim, 15) + '</select></div>' +
      '<div><label for="so">Nearest outlet</label><select id="so">' + active().map(function (b) { return '<option value="' + b.id + '">' + esc(b.area + " – " + b.type) + '</option>'; }).join("") + '</select></div><div class="span"><button class="btn btn-wa btn-block" id="sgo" type="button">' + ic("wa") + ' Check availability</button></div></div>' +
      '<p class="small" style="margin:1rem 0 0">Find your size on the tyre sidewall, e.g. <b>195/65 R15</b>. We reply on WhatsApp with options and availability.</p></form>';
  }
  function bindFinder() {
    var go = $("#sgo"); if (!go) return;
    go.addEventListener("click", function () {
      var b = byId(S.branches, $("#so").value), size = $("#sw").value + "/" + $("#sp").value + " R" + $("#sr").value;
      window.open(wa("Hi VK Tyres " + b.area + ", I'm looking for tyres of size " + size + ". Please share available brands, price & availability.", bWa(b)), "_blank", "noopener");
    });
  }

  /* ---------- pages ---------- */
  var R = {};
  R.home = function () {
    var im = S.heroImages, nb = active().length;
    mount("hero", '<section class="hero"><div class="container"><div><span class="eyebrow" style="color:#ff8a8e">Bridgestone · Apollo · TVS · Pune</span><h1>Your trusted tyre partner <em>since ' + S.since + '</em></h1><p class="lead">Premium tyres, trusted brands and professional fitting – from ' + nb + ' outlets across Pune. Find the right tyre for your car, SUV or bike, and get it fitted by people who know tyres.</p>' +
      '<div class="btns"><a class="btn btn-primary" href="products.html">Explore tyres ' + ic("arrow") + '</a><a class="btn btn-ghost" href="branches.html">' + ic("pin") + ' Find an outlet</a></div>' +
      '<div class="pills">' + S.badges.map(function (b) { return '<span class="pill">' + ic("check") + esc(b) + '</span>'; }).join("") + '</div></div>' +
      '<div class="collage"><div class="c c1"><img src="' + esc(im.tall) + '" alt="Inside a VK Tyres Bridgestone Select Store" width="765" height="1020" fetchpriority="high" style="object-position:center 35%"></div>' +
      '<div class="c c2"><img src="' + esc(im.wide) + '" alt="Bridgestone Dueler and Sturdo tyre display" width="1360" height="1020"></div>' +
      '<div class="c c3"><img src="' + esc(im.small) + '" alt="Bridgestone Turanza and Potenza tyres on display" width="459" height="1020" style="object-position:center 70%"></div>' +
      '<div class="float f1"><span class="dot">' + ic("store") + '</span><span><b>' + nb + ' outlets</b>across Pune</span></div><div class="float f2"><span class="dot">' + ic("shield") + '</span><span><b>B Shop Mega Dealer</b>Bridgestone since 2022</span></div></div></div></section>' +
      '<div class="statbar"><div class="container"><div class="stats">' + S.stats.map(function (s) { return '<div class="stat"><b>' + esc(s.n) + '</b><span>' + esc(s.l) + '</span></div>'; }).join("") + '</div>' + (S.statsNote ? '<p class="statnote">' + esc(S.statsNote) + '</p>' : "") + '</div></div>');
    mount("outlets", head("Our outlets", "Find your nearest VK Tyres", "Four outlets across Pune. Open status updates live – tap directions, WhatsApp or call.") + '<div class="grid g4">' + active().map(outletCard).join("") + '</div>');
    mount("brandStrip", head("Brands we serve", "Trusted names, honest advice", "From Bridgestone Select Stores to an Apollo Tyres outlet and authorised TVS two-wheeler tyres.") + '<div class="brandrow">' + S.brands.map(function (b) { return '<a class="bcard rv" href="brands.html#' + b.id + '"><b>' + esc(b.name) + '</b><span>' + esc(b.badge) + '</span><span class="chip red" style="align-self:flex-start;margin-top:.5rem">Learn more ' + ic("arrow") + '</span></a>'; }).join("") + '</div>');
    var f = S.featured.map(function (id) { return byId(S.products, id); }).filter(Boolean);
    mount("featured", head("Tyre ranges", "Popular tyres at VK Tyres", "Share your tyre size on WhatsApp and we will confirm fitment, price and availability.") + '<div class="grid g3">' + f.map(productCard).join("") + '</div><p class="rv" style="margin-top:2rem"><a class="btn btn-dark" href="products.html">View all tyres ' + ic("arrow") + '</a></p>');
    bindDetails($("#featured"));
    mount("services", head("Services", "Fitting, balancing, alignment & more", "Everything your tyres need, under one roof.") + '<div class="grid g3">' + S.services.slice(0, 6).map(serviceCard).join("") + '</div><p class="small rv" style="margin-top:1.4rem">' + esc(S.servicesNote) + '</p>');
    mount("why", head("Why VK Tyres", "Service you can rely on", "", true) + '<div class="grid g3">' + S.why.map(function (w, i) { return '<div class="feature rv"><div class="ic">' + ic(whyIcons[i % whyIcons.length]) + '</div><h3>' + esc(w.t) + '</h3><p>' + esc(w.d) + '</p></div>'; }).join("") + '</div>');
    mount("finder", head("Tyre finder", "Know your size? Check availability in seconds", "Select the size printed on your tyre sidewall and we will reply on WhatsApp.") + sizeFinder()); bindFinder();
    mount("aboutPreview", '<div class="showcase" style="border:0;padding:0"><div class="sc-media rv"><img loading="lazy" src="' + esc(S.storeImage) + '" alt="Inside a VK Tyres Bridgestone Select Store" style="object-position:center 40%"></div><div class="sc-body rv"><span class="eyebrow">Our story</span><h2>From one tyre shop to four outlets</h2><p>' + esc(S.story) + '</p><a class="btn btn-dark" href="about.html">Read our journey ' + ic("arrow") + '</a></div></div>');
    if (S.testimonials.length) mount("testimonials", head("Customer feedback", "What customers say") + '<div class="grid g3">' + S.testimonials.map(function (t) { return '<blockquote class="card rv" style="margin:0"><div class="card-body"><span class="quote-mark">“</span><p>' + esc(t.text) + '</p><b>' + esc(t.name) + '</b></div></blockquote>'; }).join("") + '</div>');
    else { var t = $("#testimonialsWrap"); if (t) t.remove(); }
    mount("faq", head("FAQ", "Questions, answered", "", true) + faqHtml());
    mount("cta", ctaBand());
  };

  function serviceCard(s) {
    return '<article class="card svc rv"><div class="thumb">' + (s.image ? '<img loading="lazy" src="' + esc(s.image) + '" alt="' + esc(s.t) + '">' : tyreSVG) + '</div><div class="card-body"><h3>' + esc(s.t) + '</h3><p class="muted" style="font-size:.93rem;margin:0">' + esc(s.d) + '</p><div class="btns"><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + wa("Hi VK Tyres, I'd like to book / enquire about: " + s.t) + '">' + ic("wa") + ' Enquire</a><a class="btn btn-outline btn-sm" href="' + tel(S.phone) + '">' + ic("phone") + ' Call</a></div></div></article>';
  }

  R.about = function () {
    mount("story", '<p style="font-size:1.12rem;color:var(--ink-2)">' + esc(S.story) + '</p>');
    mount("timeline", '<ol class="timeline">' + S.timeline.map(function (t) { return '<li class="rv"><div class="yr">' + esc(t.year) + '</div><h3>' + esc(t.t) + '</h3><p>' + esc(t.d) + '</p></li>'; }).join("") + '</ol>');
    mount("journeyImg", S.journeyImage ? '<figure class="journey rv"><img loading="lazy" src="' + esc(S.journeyImage) + '" alt="Infographic of the VK Tyres journey, 2019 to 2026" width="1218" height="1292"><figcaption class="small">Our journey at a glance – <a href="' + esc(S.journeyImage) + '" target="_blank" rel="noopener" style="color:var(--red)">open full size</a></figcaption></figure>' : "");
    var o = S.owner; mount("owner", '<div class="panel person rv"><div class="avatar"><img src="' + esc(o.photo) + '" alt="' + esc(o.name) + '" width="150" height="150"></div><h3>' + esc(o.name) + '</h3><p class="muted" style="margin-bottom:1rem">' + esc(o.role) + '</p><span class="quote-mark">“</span><p style="margin-top:-.8rem">' + esc(o.message) + '</p></div>');
    mount("ach", '<div class="grid g2" style="margin-top:1.8rem">' + S.stats.slice(0, 3).map(function (s) { return '<div class="feature rv" style="padding:1.2rem"><b style="font:800 2rem var(--head);color:var(--red);display:block">' + esc(s.n) + '</b><span class="muted">' + esc(s.l) + '</span></div>'; }).join("") + '</div>');
    if (!S.team.length) { var t = $("#teamWrap"); if (t) t.remove(); } else mount("team", head("Our team", "The people behind the counter") + '<div class="grid g4">' + S.team.map(function (m) { return '<div class="panel person"><div class="avatar"><img loading="lazy" src="' + esc(m.photo) + '" alt="' + esc(m.name) + '"></div><h3>' + esc(m.name) + '</h3><p class="muted">' + esc(m.role) + '</p></div>'; }).join("") + '</div>');
    mount("cta", ctaBand());
  };

  R.brands = function () {
    mount("brandList", S.brands.map(function (b, i) {
      var where = b.where.map(function (id) { var br = byId(S.branches, id); return br ? '<a class="chip" href="branches.html#' + id + '">' + ic("pin") + esc(br.area + " – " + br.type) + '</a>' : ""; }).join("");
      var media = b.image ? '<img loading="lazy" src="' + esc(b.image) + '" alt="' + esc(b.name + " tyres at VK Tyres") + '"' + (b.imagePos ? ' style="object-position:' + esc(b.imagePos) + '"' : "") + '>' : '<div class="tile" style="padding:2rem">' + tyreSVG + '<small>VK Tyres</small><b style="font-size:2.2rem">' + esc(b.name) + '</b></div>';
      return '<section class="showcase' + (i % 2 ? " flip" : "") + '" id="' + b.id + '" style="scroll-margin-top:100px"><div class="sc-media rv">' + media + '</div><div class="sc-body rv"><span class="chip red" style="margin-bottom:.8rem">' + esc(b.badge) + '</span><h3>' + esc(b.name) + '</h3><p>' + esc(b.about) + '</p>' +
        (b.ranges.length ? '<p class="small" style="margin-bottom:.4rem">Ranges on display</p><div class="where">' + b.ranges.map(function (r) { return '<span class="chip dark">' + esc(r) + '</span>'; }).join("") + '</div>' : "") +
        (where ? '<p class="small" style="margin-bottom:.4rem">Available at</p><div class="where">' + where + '</div>' : "") +
        '<div style="display:flex;gap:.6rem;flex-wrap:wrap"><a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa("Hi VK Tyres, I'd like to enquire about " + b.name + " tyres.") + '">' + ic("wa") + ' Enquire on WhatsApp</a><a class="btn btn-outline" href="products.html?brand=' + b.id + '">View tyres</a></div></div></section>';
    }).join(""));
    mount("cta", ctaBand());
  };

  R.products = function () {
    mount("finder", sizeFinder()); bindFinder();
    var cats = [{ id: "", name: "All" }].concat(S.categories), brands = [{ id: "", name: "All brands" }].concat(S.brands.filter(function (b) { return S.products.some(function (p) { return p.brand === b.id; }); }));
    var pr = new URLSearchParams(location.search), fc = pr.get("cat") || "", fb = pr.get("brand") || "";
    var bar = $("#cbar"), out = $("#plist");
    function draw() {
      bar.innerHTML = cats.map(function (c) { return '<button class="tabbtn' + (c.id === fc ? " on" : "") + '" data-c="' + c.id + '">' + esc(c.name) + '</button>'; }).join("") + '<span style="flex:1"></span>' + brands.map(function (b) { return '<button class="tabbtn' + (b.id === fb ? " on" : "") + '" data-b="' + b.id + '">' + esc(b.name) + '</button>'; }).join("");
      var list = S.products.filter(function (p) { return (!fc || p.cat === fc) && (!fb || p.brand === fb); });
      out.innerHTML = list.length ? list.map(function (p, i) { return productCard(p).replace(" rv", " pop").replace("<article", '<article style="--i:' + i + '"'); }).join("") : '<div class="panel" style="grid-column:1/-1;text-align:center"><p><b>No tyres in this filter.</b></p><p class="muted">Tell us what you need – we will check stock for you.</p><a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa(HELLO) + '">' + ic("wa") + ' Ask on WhatsApp</a></div>';
      bindDetails(out);
    }
    bar.addEventListener("click", function (e) { var t = e.target.closest("button"); if (!t) return; if (t.hasAttribute("data-c")) fc = t.getAttribute("data-c"); else fb = t.getAttribute("data-b"); draw(); });
    draw(); mount("cta", ctaBand());
  };

  R.services = function () {
    mount("svcList", S.services.map(serviceCard).join("")); mount("svcNote", esc(S.servicesNote));
    mount("outletsMini", '<div class="grid g4">' + active().map(outletCard).join("") + '</div>'); mount("cta", ctaBand());
  };

  R.gallery = function () {
    var items = S.gallery.slice(), g = $("#gal"), lb = document.createElement("div");
    lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); document.body.appendChild(lb);
    function render() {
      g.innerHTML = items.map(function (x, i) { return '<button data-i="' + i + '" aria-label="Open photo: ' + esc(x.caption) + '"><img loading="lazy" src="' + esc(x.src) + '" alt="' + esc(x.caption) + '"><span class="cap">' + esc(x.caption) + '</span></button>'; }).join("");
    }
    render();
    active().forEach(function (b) { if (!b.photo) return; var im = new Image(); im.onload = function () { items.push({ src: b.photo, caption: b.area + " – " + b.type }); render(); }; im.src = b.photo; });
    function open(i) { var n = items.length; i = (i + n) % n; var x = items[i]; lb.dataset.i = i; lb.innerHTML = '<button class="x" aria-label="Close">×</button><figure><img src="' + esc(x.src) + '" alt="' + esc(x.caption) + '"><figcaption style="margin-top:.8rem">' + esc(x.caption) + '</figcaption><div class="lb-nav"><button class="btn btn-ghost btn-sm" data-nav="-1">← Prev</button><button class="btn btn-ghost btn-sm" data-nav="1">Next →</button></div></figure>'; lb.classList.add("open"); }
    g.addEventListener("click", function (e) { var b = e.target.closest("button[data-i]"); if (b) open(+b.dataset.i); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("x")) lb.classList.remove("open"); var n = e.target.getAttribute("data-nav"); if (n) open(+lb.dataset.i + +n); });
    document.addEventListener("keydown", function (e) { if (!lb.classList.contains("open")) return; if (e.key === "ArrowRight") open(+lb.dataset.i + 1); if (e.key === "ArrowLeft") open(+lb.dataset.i - 1); });
    mount("cta", ctaBand());
  };

  R.branches = function () {
    var n = istNow();
    mount("jump", '<div class="jump">' + active().map(function (b) { return '<a class="btn btn-outline btn-sm" href="#' + b.id + '">' + esc(b.area + " – " + b.brand) + '</a>'; }).join("") + '</div>');
    mount("brList", active().map(function (b) {
      var st = status(b), rows = [1, 2, 3, 4, 5, 6, 0].map(function (d) { var sh = b.closed.indexOf(d) > -1; return '<tr class="' + (d === n.day ? "today " : "") + (sh ? "shut" : "") + '"><td>' + DAYS[d] + (d === n.day ? " (today)" : "") + '</td><td>' + (sh ? "Closed" : fmt(b.open) + " – " + fmt(b.close)) + '</td></tr>'; }).join("");
      return '<article class="odetail rv" id="' + b.id + '"><div class="od-left"><span class="chip red">' + esc(b.type) + '</span><h2 style="font-size:clamp(1.5rem,3vw,2.1rem);margin-top:.7rem">' + esc(b.area) + '</h2><p class="muted" style="margin:-.2rem 0 .8rem">' + esc(b.name) + '</p>' + ratingHtml(b) +
        '<div class="meta" style="margin:1rem 0">' + ic("pin") + '<span>' + esc(b.address) + '</span></div><p><span class="chip' + (st.open ? "" : " dark") + '" style="' + (st.open ? "background:#e3f6ea;color:#14753b" : "") + '">' + esc(st.text) + '</span></p>' +
        '<table class="hours" aria-label="Opening hours">' + rows + '</table>' +
        '<div style="display:flex;gap:.6rem;flex-wrap:wrap"><a class="btn btn-primary" target="_blank" rel="noopener" href="' + dir(b.mapQuery) + '">' + ic("pin") + ' Get directions</a><a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa("Hi VK Tyres " + b.area + ", I'd like to visit / enquire.", bWa(b)) + '">' + ic("wa") + ' WhatsApp</a><a class="btn btn-outline" href="' + tel(bPhone(b)) + '">' + ic("phone") + ' Call</a></div></div>' +
        '<div class="od-right"><div class="thumb">' + outletMedia(b) + '</div>' + mapEmbed(b.mapQuery, "map") + '</div></article>';
    }).join(""));
    mount("cta", ctaBand());
  };

  R.contact = function () {
    mount("cInfo", '<h2 style="font-size:1.6rem">Our outlets</h2>' + active().map(function (b) { return '<div class="mini"><div class="chip red" style="padding:.5rem">' + ic("pin") + '</div><div><h4>' + esc(b.area) + ' <span class="muted" style="font-weight:500">· ' + esc(b.brand) + '</span></h4><p>' + esc(b.address) + '</p><p>' + esc(hoursSummary(b)) + '</p><div class="btns"><a class="btn btn-outline btn-sm" href="' + tel(bPhone(b)) + '">' + ic("phone") + ' Call</a><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + wa("Hi VK Tyres " + b.area + ", I have a tyre enquiry.", bWa(b)) + '">' + ic("wa") + ' WhatsApp</a><a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="' + dir(b.mapQuery) + '">Directions</a></div></div></div>'; }).join(""));
    var f = $("#enq"); if (!f) return;
    $("#fOutlet").innerHTML = active().map(function (b) { return '<option value="' + b.id + '">' + esc(b.area + " – " + b.type) + '</option>'; }).join("");
    $("#fBrand").innerHTML = '<option value="">Any / not sure</option>' + S.brands.map(function (b) { return '<option>' + esc(b.name) + '</option>'; }).join("");
    var pp = new URLSearchParams(location.search); if (pp.get("outlet")) $("#fOutlet").value = pp.get("outlet");
    var load = Date.now();
    function setErr(el, msg) { el.classList.toggle("bad", !!msg); var e = el.parentNode.querySelector(".err"); if (e) e.textContent = msg || ""; return !msg; }
    function validate() {
      var ok = true;
      ok = setErr(f.name, f.name.value.trim().length < 2 ? "Please enter your name." : "") && ok;
      ok = setErr(f.mobile, /^(?:\+?91)?[6-9]\d{9}$/.test(f.mobile.value.replace(/[\s-]/g, "").replace(/^0/, "")) ? "" : "Enter a valid 10-digit mobile number.") && ok;
      ok = setErr(f.vehicle, f.vehicle.value ? "" : "Select a vehicle type.") && ok;
      ok = setErr(f.consent, f.consent.checked ? "" : "Please accept the privacy notice.") && ok;
      return ok;
    }
    var compose = function () { var b = byId(S.branches, f.outlet.value); return { b: b, text: "New tyre enquiry – VK Tyres " + b.area + "\nName: " + f.name.value.trim() + "\nMobile: " + f.mobile.value.trim() + "\nVehicle: " + f.vehicle.value + "\nPreferred brand: " + (f.brand.value || "Any") + "\nTyre size: " + (f.size.value.trim() || "Not specified") + (f.message.value.trim() ? "\nMessage: " + f.message.value.trim() : "") }; };
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var box = $("#formMsg"); box.className = ""; box.textContent = "";
      if (f.website.value) return;
      if (Date.now() - load < 2500) { box.className = "notice fail"; box.textContent = "Please take a moment to complete the form."; return; }
      var last = 0; try { last = +localStorage.getItem("enqLast") || 0; } catch (x) {}
      if (Date.now() - last < 30000) { box.className = "notice fail"; box.textContent = "Please wait a few seconds before sending another enquiry."; return; }
      if (!validate()) { box.className = "notice fail"; box.textContent = "Please fix the highlighted fields."; return; }
      var c = compose(), nm = f.name.value.trim();
      try { localStorage.setItem("enqLast", Date.now()); } catch (x) {}
      function ok() { box.className = "notice ok"; box.textContent = "Thank you, " + nm + "! Your enquiry for our " + c.b.area + " outlet is ready – we will get back to you shortly."; f.reset(); }
      if (S.formEndpoint) {
        fetch(S.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ outlet: c.b.area, message: c.text }) })
          .then(function (r) { if (!r.ok) throw 0; ok(); }).catch(function () { box.className = "notice fail"; box.innerHTML = "Sorry, we could not send your enquiry. Please <a href='" + tel(bPhone(c.b)) + "'>call us</a> or use WhatsApp."; });
      } else { window.open(wa(c.text, bWa(c.b)), "_blank", "noopener"); ok(); }
    });
    $("#viaMail").addEventListener("click", function () { if (!validate()) return; var c = compose(); location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Tyre enquiry – " + c.b.area) + "&body=" + encodeURIComponent(c.text); });
  };

  header(); footer(); jsonLd();
  if (R[page]) R[page]();

})();
