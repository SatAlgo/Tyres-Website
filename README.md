# VK Tyres & Auto Service – website (4 outlets)
Static HTML/CSS/JS. Open index.html, or upload the folder to any web host.

* All content lives in `js/config.js` (outlets, hours, brands, products, services, FAQ, story).
* Outlet photos: see `img/outlets/README.txt`.
* BEFORE LAUNCH: set real phone/WhatsApp numbers (global + per outlet), email, domain (`siteUrl`, sitemap.xml, robots.txt),
  set `demoMode:false`, optionally add `formEndpoint` and `analyticsId`.
* Opening hours and Google ratings were taken from the outlets' Google listings (Dec 2026) – verify with the owner.

## Motion & interaction layer
* `css/premium.css` + `js/fx.js` add: word-by-word headline reveals, hero parallax / mouse spotlight, scroll-reveal with stagger,
  count-up stats, 3D card tilt, magnetic buttons, brand marquee, timeline progress, page transitions, eased anchor scrolling,
  scroll-progress bar, back-to-top ring, auto-hiding header and outlet scroll-spy.
* Everything respects `prefers-reduced-motion` and is progressive: if fx.js fails the site stays fully visible and usable.
* To switch the effects off entirely, remove the two lines that load premium.css and fx.js from the HTML pages.
