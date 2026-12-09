/* Comandante João Ribeiro de Barros — interações */
(function () {
  "use strict";

  /* ---------- menu mobile ---------- */
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("menu");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------- textos por idioma ---------- */
  var LANG = (document.documentElement.lang || "pt").slice(0, 2).toLowerCase();
  var T = {
    pt: { days: "dias", years: " anos da travessia", title: "Rota do Jahú", ocean: "OCEANO ATLÂNTICO", equator: "EQUADOR",
          genova: "Gênova", praia: "Praia · Cabo Verde", noronha: "F. de Noronha", rio: "Rio de Janeiro", saopaulo: "São Paulo" },
    en: { days: "days", years: " years since the crossing", title: "Route of the Jahú", ocean: "ATLANTIC OCEAN", equator: "EQUATOR",
          genova: "Genoa", praia: "Praia · Cape Verde", noronha: "F. de Noronha", rio: "Rio de Janeiro", saopaulo: "São Paulo" },
    es: { days: "días", years: " años de la travesía", title: "Ruta del Jahú", ocean: "OCÉANO ATLÁNTICO", equator: "ECUADOR",
          genova: "Génova", praia: "Praia · Cabo Verde", noronha: "F. de Noronha", rio: "Río de Janeiro", saopaulo: "São Paulo" },
    fr: { days: "jours", years: " ans depuis la traversée", title: "Route du Jahú", ocean: "OCÉAN ATLANTIQUE", equator: "ÉQUATEUR",
          genova: "Gênes", praia: "Praia · Cap-Vert", noronha: "F. de Noronha", rio: "Rio de Janeiro", saopaulo: "São Paulo" },
    it: { days: "giorni", years: " anni dalla traversata", title: "Rotta del Jahú", ocean: "OCEANO ATLANTICO", equator: "EQUATORE",
          genova: "Genova", praia: "Praia · Capo Verde", noronha: "F. de Noronha", rio: "Rio de Janeiro", saopaulo: "São Paulo" },
    de: { days: "Tage", years: " Jahre seit der Überquerung", title: "Route der Jahú", ocean: "ATLANTISCHER OZEAN", equator: "ÄQUATOR",
          genova: "Genua", praia: "Praia · Kap Verde", noronha: "F. de Noronha", rio: "Rio de Janeiro", saopaulo: "São Paulo" }
  };
  var L = T[LANG] || T.pt;

  /* ---------- contagem para o centenário ---------- */
  var cent = document.getElementById("centenario");
  var count = document.getElementById("centCount");
  var target = new Date("2027-04-28T04:30:00-01:00"); // decolagem em Praia, Cabo Verde
  function tick() {
    var ms = target - new Date();
    if (ms <= 0) {
      var years = new Date().getFullYear() - 1927;
      count.textContent = years + L.years;
      return;
    }
    var d = Math.floor(ms / 864e5);
    var h = Math.floor(ms / 36e5) % 24;
    var m = Math.floor(ms / 6e4) % 60;
    count.textContent = d + " " + L.days + " · " + h + " h · " + m + " min";
  }
  if (cent && count) { cent.hidden = false; tick(); setInterval(tick, 30000); }

  /* ---------- mapa da rota ---------- */
  var svg = document.getElementById("routeMap");
  var NS = "http://www.w3.org/2000/svg";
  // projeção equirretangular simples: lon -60..12, lat 46..-28
  var LON0 = -60, LAT0 = 46, K = 10;
  function P(lat, lon) { return [(lon - LON0) * K, (LAT0 - lat) * K]; }
  function pts(list) { return list.map(function (p) { return P(p[0], p[1]).join(","); }).join(" "); }
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(n);
    return n;
  }

  var stops = [
    { id: "genova", name: L.genova, lat: 44.41, lon: 8.93, dx: -60, dy: 22 },
    { id: "alicante", name: "Alicante", lat: 38.35, lon: -0.48, dx: 12, dy: 20 },
    { id: "gibraltar", name: "Gibraltar", lat: 36.14, lon: -5.35, dx: -92, dy: 22 },
    { id: "laspalmas", name: "Las Palmas", lat: 28.1, lon: -15.41, dx: -104, dy: 5 },
    { id: "praia", name: L.praia, lat: 14.93, lon: -23.51, dx: -70, dy: 28 },
    { id: "noronha", name: L.noronha, lat: -3.85, lon: -32.42, dx: 12, dy: -8 },
    { id: "natal", name: "Natal", lat: -5.79, lon: -35.2, dx: 12, dy: 6 },
    { id: "recife", name: "Recife", lat: -8.05, lon: -34.88, dx: 12, dy: 10 },
    { id: "salvador", name: "Salvador", lat: -12.97, lon: -38.5, dx: 12, dy: 6 },
    { id: "rio", name: L.rio, lat: -22.9, lon: -43.2, dx: 12, dy: 6 },
    { id: "santos", name: "Santos", lat: -23.96, lon: -46.33, dx: 10, dy: 22 },
    { id: "saopaulo", name: L.saopaulo, lat: -23.7, lon: -46.72, dx: -88, dy: -6 }
  ];

  var iberiaEurope = [
    [46, -1.2], [45, -1.2], [43.6, -1.5], [43.4, -3.8], [43.6, -5.8], [43.5, -8.2], [42.9, -9.3], [42, -8.9],
    [40.6, -8.7], [38.7, -9.5], [37.9, -8.8], [37.0, -8.9], [37.1, -7.4], [36.2, -6.0], [36.0, -5.6],
    [36.7, -4.4], [36.7, -2.2], [37.6, -0.7], [38.7, 0.2], [39.5, -0.3], [40.5, 0.5], [41.2, 1.6], [41.9, 3.2],
    [42.4, 3.2], [43.2, 3.4], [43.5, 4.8], [43.1, 6.0], [43.5, 7.0], [43.8, 7.6], [44.4, 8.9], [44.1, 9.8],
    [43.5, 10.3], [42.4, 11.2], [41.2, 13.0], [40.6, 14.3], [40.0, 15.7], [39.0, 16.2], [38.0, 15.7],
    [38.0, 16.4], [39.5, 17.2], [40.5, 18.0], [41.8, 16.0], [43.5, 13.6], [45.6, 12.4], [46, 13.5], [46, 12], [46, -1.2]
  ];
  var africa = [
    [37.3, 12], [37.0, 10.2], [37.2, 9.8], [36.9, 3.0], [35.8, -0.5], [35.1, -2.2], [35.9, -5.4], [35.8, -5.9],
    [34.0, -6.9], [33.6, -7.6], [32.3, -9.3], [30.4, -9.6], [28.6, -11.2], [27.7, -13.0], [24.0, -16.0],
    [21.0, -17.0], [19.5, -16.3], [16.5, -16.4], [14.7, -17.5], [12.5, -16.7], [11.0, -15.0], [9.5, -13.5],
    [7.5, -12.8], [6.3, -10.5], [4.4, -7.5], [5.0, -4.0], [5.4, 0.0], [6.3, 2.5], [6.4, 4.5], [4.3, 6.5],
    [4.5, 8.5], [3.0, 9.8], [-1, 9.0], [-5, 12], [-28, 12], [37.3, 12]
  ];
  var southAmerica = [
    [11, -60], [10.6, -61.8], [8.6, -60], [6.8, -58.2], [5.8, -55], [5.0, -52.3], [3.5, -51.0], [1.8, -50.0],
    [0.0, -50.2], [-0.8, -48.4], [-1.0, -46.5], [-2.4, -44.3], [-2.8, -41.8], [-3.3, -39.3], [-4.6, -37.3],
    [-5.1, -35.5], [-6.5, -34.9], [-8.1, -34.85], [-10.0, -35.9], [-11.5, -37.3], [-13.0, -38.5], [-15.2, -38.9],
    [-17.8, -39.2], [-19.7, -39.9], [-21.2, -40.9], [-22.9, -42.0], [-23.0, -43.6], [-23.3, -44.7],
    [-23.9, -45.6], [-24.3, -46.8], [-25.4, -48.4], [-26.9, -48.6], [-28, -48.7], [-28, -60], [11, -60]
  ];
  var islands = [
    [[29.4, -13.5], [28.0, -13.9], [27.8, -15.6], [28.2, -16.8], [28.6, -17.9], [28.9, -17.0], [28.6, -15.5], [29.4, -13.5]],
    [[17.1, -25.2], [16.6, -24.0], [16.6, -22.8], [15.2, -22.7], [14.8, -23.4], [14.9, -24.7], [16.2, -25.1], [17.1, -25.2]],
    [[39.9, 3.2], [39.3, 3.0], [39.4, 2.4], [39.9, 3.2]]
  ];

  if (svg) {
    el("rect", { x: 0, y: 0, width: 720, height: 780, class: "ocean" });
    var g = el("g", { class: "grat" });
    for (var lon = -60; lon <= 10; lon += 10) { var a = P(46, lon), b = P(-28, lon); el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, g); }
    for (var lat = 40; lat >= -20; lat -= 10) { var c = P(lat, -60), d = P(lat, 12); el("line", { x1: c[0], y1: c[1], x2: d[0], y2: d[1] }, g); }
    var eq = P(0, -60); el("line", { x1: 0, y1: eq[1], x2: 720, y2: eq[1], "stroke-dasharray": "10 6", style: "stroke:rgba(168,50,30,.4)" }, g);
    var eqt = el("text", { x: 600, y: eq[1] - 6, class: "sea-label", style: "font-size:12px;letter-spacing:3px" }); eqt.textContent = L.equator;

    [iberiaEurope, africa, southAmerica].concat(islands).forEach(function (poly) {
      el("polygon", { points: pts(poly), class: "land" });
    });

    var sl = el("text", { x: 120, y: 330, class: "sea-label", transform: "rotate(-58 120 330)" });
    sl.textContent = L.ocean;

    var t = el("text", { x: 24, y: 48, class: "map-title" }); t.textContent = L.title;
    var t2 = el("text", { x: 26, y: 72, class: "sea-label", style: "font-size:13px;letter-spacing:3px" }); t2.textContent = "1926 · 1927";

    // rosa dos ventos
    var cg = el("g", { class: "compass", transform: "translate(70 640)" });
    el("circle", { r: 34, fill: "none", stroke: "#2a2116", "stroke-width": 1.5 }, cg);
    el("path", { d: "M0 -40 L7 0 L0 40 L-7 0Z", fill: "#a8321e" }, cg);
    el("path", { d: "M-40 0 L0 -7 L40 0 L0 7Z", fill: "#2a2116" }, cg);
    var nT = el("text", { x: -6, y: -46 }, cg); nT.textContent = "N";

    var path = stops.map(function (s) { return P(s.lat, s.lon).join(","); }).join(" ");
    el("polyline", { points: path, class: "route-bg" });
    var route = el("polyline", { points: path, class: "route", id: "routeLine" });

    stops.forEach(function (s) {
      var p = P(s.lat, s.lon);
      var sg = el("g", { class: "stop", "data-stop": s.id });
      el("circle", { cx: p[0], cy: p[1], r: 6 }, sg);
      var tx = el("text", { x: p[0] + s.dx, y: p[1] + s.dy }, sg);
      tx.textContent = s.name;
    });

    // aviãozinho
    var plane = el("g", { id: "mapPlane" });
    var pin = el("g", { transform: "rotate(0)" }, plane);
    el("path", { d: "M-16 0 L16 0 M0 -5 L0 12 M-6 12 L6 12", stroke: "#6d1f13", "stroke-width": 4, "stroke-linecap": "round" }, pin);
    el("circle", { r: 4, fill: "#2a2116" }, pin);

    var byId = {};
    stops.forEach(function (s) { byId[s.id] = s; });

    function activate(id) {
      var s = byId[id];
      if (!s) return;
      var idx = stops.indexOf(s);
      svg.querySelectorAll(".stop").forEach(function (n, i) { n.classList.toggle("on", i <= idx); });
      var p = P(s.lat, s.lon);
      plane.setAttribute("transform", "translate(" + p[0] + " " + p[1] + ")");
    }
    activate("genova");

    var items = document.querySelectorAll(".logbook li");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            items.forEach(function (li) { li.classList.remove("on"); });
            e.target.classList.add("on");
            activate(e.target.getAttribute("data-stop"));
          }
        });
      }, { rootMargin: "-45% 0px -45% 0px" });
      items.forEach(function (li) { io.observe(li); });
    } else {
      items.forEach(function (li) { li.classList.add("on"); });
      activate("saopaulo");
    }
  }

  /* ---------- realce do menu e revelação ---------- */
  var links = document.querySelectorAll(".topbar nav a");
  var sections = document.querySelectorAll("main section[id], body > section[id]");
  var revealEls = document.querySelectorAll(".section-head, .two-col, .crew-card, .chrono-item, .legacy article, .telegram, .contact-card, .blueprint");
  revealEls.forEach(function (n) { n.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (n) { ro.observe(n); });

    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { so.observe(s); });
  } else {
    revealEls.forEach(function (n) { n.classList.add("in"); });
  }
})();

/* ---------- "Este site": abre o bloco recolhido ao vir pelo menu ---------- */
(function () {
  var box = document.getElementById("este-site");
  if (!box) return;
  function openIfTarget() { if (location.hash === "#este-site") box.open = true; }
  document.querySelectorAll('a[href="#este-site"]').forEach(function (a) {
    a.addEventListener("click", function () { box.open = true; });
  });
  window.addEventListener("hashchange", openIfTarget);
  openIfTarget();
})();
