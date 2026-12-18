/* Berculo Kaas – hamburgermenu, productfilter en jaartal */
(function () {
  var knop = document.querySelector('.hamburger');
  var nav = document.getElementById('menu');

  function sluit() {
    if (!knop) return;
    knop.setAttribute('aria-expanded', 'false');
    knop.setAttribute('aria-label', 'Menu openen');
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  }

  if (knop && nav) {
    knop.addEventListener('click', function () {
      var open = knop.getAttribute('aria-expanded') === 'true';
      if (open) { sluit(); return; }
      knop.setAttribute('aria-expanded', 'true');
      knop.setAttribute('aria-label', 'Menu sluiten');
      nav.classList.add('open');
      document.body.classList.add('menu-open');
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', sluit); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') sluit(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) sluit(); });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !knop.contains(e.target)) sluit();
    });
  }

  /* Productfilter */
  var filters = document.querySelectorAll('.filter button');
  var producten = document.querySelectorAll('.product[data-soort]');
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      var soort = f.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === f ? 'true' : 'false'); });
      producten.forEach(function (p) {
        p.hidden = !(soort === 'alles' || p.getAttribute('data-soort') === soort);
      });
    });
  });

  /* Foto's: verberg een productfoto die (nog) niet bestaat, dan blijft de illustratie staan */
  document.querySelectorAll('.product-beeld img').forEach(function (img) {
    function weg() { img.remove(); }
    if (img.complete && img.naturalWidth === 0) weg(); else img.addEventListener('error', weg);
  });

  var jaar = document.getElementById('jaar');
  if (jaar) jaar.textContent = new Date().getFullYear();
})();
