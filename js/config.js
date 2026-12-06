/* ============================================================
   VK TYRES – SITE CONFIGURATION
   Edit ONLY this file to change content. Items marked [CONFIRM]
   should be verified with the owner before the site goes live.
   ============================================================ */
window.SITE = {
  demoMode: true,                 // shows a thin "preview" ribbon; set false once phone numbers are confirmed
  name: "VK Tyres",
  legalName: "VK Tyres & Auto Service",
  logo: "img/logo.png",
  tagline: "Premium tyres, trusted brands & professional service across Pune.",
  since: 2019,                    // first tyre shop opened 11 September 2019
  phone: "+91 90000 00000",       // [CONFIRM] main number (used where an outlet has no number of its own)
  whatsapp: "919000000000",       // [CONFIRM] country code + number, digits only
  email: "info@example.com",      // [CONFIRM]
  siteUrl: "https://www.example.com", // [CONFIRM] final domain
  social: { facebook: "", instagram: "", youtube: "", googleBusiness: "" },
  formEndpoint: "",               // optional Formspree/Getform URL. Empty => enquiry opens in WhatsApp
  analyticsId: "",                // optional GA4 id, e.g. "G-XXXXXXX"

  heroImages: { tall: "img/store-interior.jpg", wide: "img/ageless-display.jpg", small: "img/tyre-rack.jpg" },
  storeImage: "img/store-interior.jpg",

  // Trust numbers shown on the home page – verified facts only
  stats: [
    { n: "2019", l: "First shop opened" },
    { n: "4",    l: "Outlets across Pune" },
    { n: "2",    l: "Bridgestone Select Stores" },
    { n: "4.9★", l: "Google rating at our outlets*" }
  ],
  statsNote: "*Ratings shown on each outlet's Google listing (4.9–5.0). Check Google Maps for the latest.",

  badges: ["Bridgestone B Shop Mega Dealer", "Apollo Tyres outlet", "Authorised TVS distributor"],

  why: [
    { t: "Bridgestone Mega Dealer",  d: "Official Bridgestone B Shop Mega Dealer since August 2022, with two Bridgestone Select Stores." },
    { t: "Four outlets in Pune",     d: "Dighi, Dhanore (Charholi Khurd) and Lohegaon – there is always one close to you." },
    { t: "More than one brand",      d: "Bridgestone, Apollo and TVS two-wheeler tyres, plus a multi-brand store at Lohegaon." },
    { t: "Car, SUV & bike tyres",    d: "From touring and performance car tyres to Dueler SUV tyres and TVS two-wheeler tyres." },
    { t: "Fitting you can trust",    d: "Tyre fitting, balancing, alignment, nitrogen filling and puncture repair under one roof." },
    { t: "Honest, quick advice",     d: "Send your tyre size on WhatsApp and our team will confirm fitment and availability." }
  ],

  // Brands actually served. `where` lists outlet ids from `branches` below.
  brands: [
    { id: "bridgestone", name: "Bridgestone", badge: "B Shop Mega Dealer · 2 Select Stores", image: "img/tyre-rack.jpg", imagePos: "center 70%",
      about: "We became a Bridgestone B Shop Mega Dealer in August 2022 and now run two Bridgestone Select Stores. Turanza, Potenza, Dueler, Sturdo and Ecopia ranges are on display at our outlets.",
      ranges: ["Turanza", "Potenza", "Dueler", "Sturdo", "Ecopia"], cats: ["car", "suv"], where: ["bridgestone-dighi", "bridgestone-dhanore"] },
    { id: "apollo", name: "Apollo Tyres", badge: "Apollo Tyres outlet · Dighi", image: "",
      about: "Our Apollo Tyres outlet at Magazine Chowk, Dighi brings Apollo's tyre range to customers in Dighi, Bhosari and Alandi. Tell us your vehicle and size and we will advise on the right Apollo tyre.",
      ranges: [], cats: ["car", "suv"], where: ["apollo-dighi"] },
    { id: "tvs", name: "TVS", badge: "Authorised Distributor · Two-Wheeler Tyres", image: "img/tvs-two-wheeler.jpg",
      about: "VK Tyres became an authorised distributor for TVS two-wheeler tyres in 2026. Ask us for the right tyre for your motorcycle or scooter.",
      ranges: [], cats: ["two"], where: [] },
    { id: "multi", name: "Multi-Brand Store", badge: "Lohegaon", image: "",
      about: "Our Lohegaon store is a multi-brand tyre outlet, so you can compare options and get honest guidance in one visit. Ask the team which brands are in stock for your size.",
      ranges: [], cats: ["car", "suv", "two"], where: ["lohegaon"] }
  ],

  categories: [
    { id: "car",  name: "Passenger Cars" },
    { id: "suv",  name: "SUV / MUV" },
    { id: "two",  name: "Two-Wheelers" }
  ],

  products: [
    { id: 1, brand: "bridgestone", model: "Turanza", cat: "car", tag: "Comfort & touring", image: "img/tyre-rack.jpg", pos: "center 88%",
      desc: "Comfort-oriented touring tyre range for passenger cars. Share your tyre size and we will confirm fitment and availability." },
    { id: 2, brand: "bridgestone", model: "Dueler", cat: "suv", tag: "SUV & utility", image: "img/ageless-display.jpg", pos: "center",
      desc: "Bridgestone Dueler range for SUVs and utility vehicles, including all-terrain patterns. Ask which pattern suits your vehicle." },
    { id: 3, brand: "bridgestone", model: "Potenza", cat: "car", tag: "Performance", image: "img/potenza.jpg",
      desc: "Performance-focused tyre range for drivers who want sharper handling. Enquire for sizes in stock." },
    { id: 4, brand: "bridgestone", model: "Sturdo", cat: "car", tag: "Everyday durability", image: "img/sturdo.jpg",
      desc: "Everyday tyre range built for durability on Indian roads. Enquire for your size." },
    { id: 5, brand: "bridgestone", model: "Ecopia", cat: "car", tag: "Fuel-efficient", image: "img/ecopia.jpg",
      desc: "Eco-focused tyre range designed for lower rolling resistance. Enquire for your size." },
    { id: 6, brand: "apollo", model: "Apollo Tyres Range", cat: "car", tag: "Available at Dighi", image: "",
      desc: "Apollo tyres for cars and SUVs at our Apollo Tyres outlet in Dighi. Share your size and vehicle for advice." },
    { id: 7, brand: "tvs", model: "Two-Wheeler Tyres", cat: "two", tag: "Bikes & scooters", image: "img/tvs-two-wheeler.jpg",
      desc: "Authorised TVS two-wheeler tyres for motorcycles and scooters. Tell us your bike model and we will match the size." }
  ],
  featured: [1, 2, 3, 7, 6, 4],

  services: [
    { t: "Tyre Fitting & Replacement", d: "Professional fitting and mounting of new tyres on your car, SUV or bike.", image: "img/svc-fitting.jpg" },
    { t: "Wheel Balancing",            d: "Smoother ride, less vibration and more even tyre wear.", image: "img/svc-balancing.jpg" },
    { t: "Wheel Alignment",            d: "Correct wheel angles for better handling, safety and tyre life.", image: "img/svc-alignment.jpg" },
    { t: "Nitrogen Filling",           d: "Steadier tyre pressure for a safer, more comfortable drive.", image: "img/svc-nitrogen.jpg" },
    { t: "Tubeless Tyre Repair",       d: "Safe repair of eligible tubeless tyres so you are road-ready fast.", image: "img/svc-tubeless-repair.jpg" },
    { t: "Puncture Repair",            d: "Quick, reliable puncture fixing when you need to get moving again.", image: "img/svc-puncture.jpg" }
  ],
  servicesNote: "Services can vary slightly between outlets – call or WhatsApp your nearest outlet to confirm before you visit.",

  story: "VK Tyres & Auto Service opened its first tyre shop on 11 September 2019. In 2022 we launched an exclusive tyre dealership and became a Bridgestone B Shop Mega Dealer. Today we serve customers from four outlets across Pune – two Bridgestone Select Stores (Dighi–Magazine Chowk and Charholi Khurd–Dhanore), an Apollo Tyres outlet in Dighi and a multi-brand tyre store in Lohegaon – and in 2026 we became an authorised distributor for TVS two-wheeler tyres. Our goal is to keep growing, serving and evolving with valuable customers like you.",
  timeline: [
    { year: "11 Sep 2019", t: "First tyre shop opened",        d: "We opened our first tyre shop, marking the beginning of our journey." },
    { year: "Feb 2022",    t: "Exclusive tyre dealership",     d: "Launched an exclusive tyre dealership, expanding our services and product range." },
    { year: "Aug 2022",    t: "Bridgestone B Shop Mega Dealer",d: "Partnered with Bridgestone and became a B Shop Mega Dealer, elevating our offerings." },
    { year: "Oct 2023",    t: "Charholi Khurd–Dhanore",        d: "Opened our second outlet as a Bridgestone Select Store." },
    { year: "Jan 2025",    t: "Dighi–Magazine Chowk",          d: "Launched our Bridgestone Select Store in Dighi, our second Select outlet." },
    { year: "2026",        t: "Lohegaon multi-brand store",    d: "Opened a multi-brand tyre store in Lohegaon." },
    { year: "2026",        t: "TVS two-wheeler tyres",         d: "Became an authorised distributor for TVS two-wheeler tyres." },
    { year: "Today",       t: "Four outlets across Pune",      d: "Including our Apollo Tyres outlet at Magazine Chowk, Dighi." }
  ],
  journeyImage: "img/journey.jpg",
  owner: { name: "Our Founder", role: "Founder & Owner, VK Tyres", photo: "img/owner.jpg",   // [CONFIRM] add the owner's name
    message: "Our goal is to grow continuously, serving and evolving with valuable customers like you." },
  team: [],
  testimonials: [],               // ONLY genuine, permitted reviews: { name, text, vehicle }

  gallery: [
    { src: "img/store-interior.jpg",  caption: "Inside our Bridgestone Select Store", pos: "center 40%" },
    { src: "img/ageless-display.jpg", caption: "Dueler & Sturdo range – Ageless Performance" },
    { src: "img/tyre-rack.jpg",       caption: "Bridgestone Turanza & Potenza display", pos: "center 68%" },
    { src: "img/journey.jpg",         caption: "Our tyre business journey, 2019 – 2026", pos: "top" }
  ],

  faq: [
    { q: "How do I find my tyre size?", a: "Look at the sidewall of your current tyre. A marking such as 195/65 R15 means 195 mm width, 65% profile and a 15-inch rim. You can also send us your vehicle model and we will help you find it." },
    { q: "Which outlet should I visit?", a: "Visit whichever is closest – Dighi (Bridgestone Select or Apollo Tyres), Charholi Khurd–Dhanore (Bridgestone Select) or Lohegaon (multi-brand). Opening hours differ slightly, so check the outlet page first." },
    { q: "Do you stock only Bridgestone?", a: "No. Our Select Stores focus on Bridgestone, our Dighi Apollo outlet offers Apollo Tyres, we are an authorised distributor for TVS two-wheeler tyres, and our Lohegaon store is multi-brand." },
    { q: "How do I get a price and check availability?", a: "Stock and prices change, so we do not list them online. Send your tyre size or vehicle on WhatsApp, or call your nearest outlet, and we will reply with options." },
    { q: "Can I book fitting, balancing or alignment?", a: "Yes – call or WhatsApp the outlet you plan to visit. Services can vary slightly by outlet, so it is best to confirm before you travel." },
    { q: "Are all outlets open every day?", a: "Not exactly. The Apollo outlet in Dighi is closed on Mondays and the Charholi Khurd–Dhanore store is closed on Fridays. The others open daily. See each outlet's timings below." }
  ],

  /* ---------- OUTLETS ----------
     open/close are 24h; closed = weekdays closed (0=Sun … 6=Sat).
     photo: drop an original photo of the outlet at the path below and it appears automatically.
     phone/whatsapp: [CONFIRM] outlet numbers – falls back to the main number if left empty. */
  branches: [
    { id: "bridgestone-dighi", name: "Bridgestone Select – VK Tyres & Auto Service", area: "Dighi", type: "Bridgestone Select Store", brand: "Bridgestone",
      address: "Indu Height, Alandi Rd, nearby Magazine Chowk, Swaraj Colony, Pathare Colony, Dighi, Pune 411015",
      mapQuery: "Bridgestone Select - Vk Tyres And Auto Service, Indu Height, Alandi Rd, Dighi, Pune 411015",
      open: "11:30", close: "21:30", closed: [], rating: { score: 4.9, count: 561 },
      photo: "img/outlets/bridgestone-dighi.jpg", phone: "", whatsapp: "" },
    { id: "apollo-dighi", name: "Apollo Tyres – VK Tyres", area: "Dighi", type: "Apollo Tyres Outlet", brand: "Apollo",
      address: "Bhosari Alandi Rd, near Gajanan Maharaj Mandir, Magazine Chowk, Dighi, Pune, Pimpri-Chinchwad 411015",
      mapQuery: "Apollo Tyres - Vk Tyres, Bhosari Alandi Rd, Magazine Chowk, Dighi, Pune 411015",
      open: "10:00", close: "19:00", closed: [1], rating: { score: 4.9, count: 506 },
      photo: "img/outlets/apollo-dighi.jpg", phone: "", whatsapp: "" },
    { id: "bridgestone-dhanore", name: "Bridgestone Select – VK Tyres & Auto Service", area: "Charholi Khurd – Dhanore", type: "Bridgestone Select Store", brand: "Bridgestone",
      address: "Charholi Kurd–Dhanore Bypass, nearby Plumeria Banquet Hall, Pagade Wasti, Markal, Maharashtra 412105",
      mapQuery: "Bridgestone Select - VK Tyres And Auto Service, Charholi Kurd Dhanore Bypass, Markal 412105",
      open: "09:30", close: "19:30", closed: [5], rating: { score: 5.0, count: 525 },
      photo: "img/outlets/bridgestone-dhanore.jpg", phone: "", whatsapp: "" },
    { id: "lohegaon", name: "VK Tyres Lohegaon", area: "Lohegaon", type: "Multi-Brand Tyre Store", brand: "Multi-brand",
      address: "Lohgaon–Wagholi Rd, near Gurudwara Colony, Lohegaon, Pune 411047",
      mapQuery: "V K Tyres Lohegaon, Lohgaon Wagholi Rd, Lohegaon, Pune 411047",
      open: "09:30", close: "19:00", closed: [], rating: { score: 4.9, count: 67 },
      photo: "img/outlets/lohegaon.jpg", phone: "", whatsapp: "" }
  ]
};
