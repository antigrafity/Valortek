/* =========================================================
   Valortek — catalog renderer
   - solutions.html : seven solution areas + search + filter
   - solution.html  : single solution area detail (via ?id=<solution id>)
   ========================================================= */
(function () {
  'use strict';
  var CATS = window.VALORTEK_CATEGORIES || [];
  var PRODUCTS = window.VALORTEK_PRODUCTS || [];

  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function num(i) { return String(i + 1).padStart(2, '0'); }
  function itemsOf(c) { return PRODUCTS.filter(function (p) { return p.cat === c.id; }); }
  function solutionUrl(c, p) { return 'solution.html?id=' + c.id + (p ? '#offer-' + p.id : ''); }

  /* ---------------- LISTING ---------------- */
  var listing = document.getElementById('catalog');
  if (listing) {
    var categorySelect = document.getElementById('catalogCategory');
    var searchInput = document.getElementById('catalogSearch');
    var emptyMsg = document.getElementById('catalogEmpty');

    if (categorySelect) {
      categorySelect.appendChild(el('<option value="all">All solutions</option>'));
      CATS.forEach(function (c) {
        categorySelect.appendChild(el('<option value="' + c.id + '">' + esc(c.name) + '</option>'));
      });
    }

    var wrap = el('<div class="catgroups" id="capabilityList"></div>');
    CATS.forEach(function (c, i) {
      var items = itemsOf(c);
      var g = el(
        '<section class="catgroup" id="cat-' + c.id + '" data-cat="' + c.id + '">' +
          '<header class="catgroup__head"><h3><span class="catgroup__num">' + num(i) + '</span> ' +
            '<a href="' + solutionUrl(c) + '">' + esc(c.name) + '</a></h3><p>' + esc(c.tagline) + '</p></header>' +
          '<p class="catgroup__intro">' + esc(c.intro) + '</p>' +
          '<div class="cards offerlist"></div>' +
          '<a class="capitem__more" href="' + solutionUrl(c) + '">View ' + esc(c.name) + ' <i class="ico-arrow"></i></a>' +
        '</section>');
      var list = g.querySelector('.offerlist');
      items.forEach(function (p) {
        var hay = (p.name + ' ' + p.short + ' ' + c.name + ' ' + c.tagline + ' ' + c.intro).toLowerCase();
        list.appendChild(el(
          '<a class="card offer" href="' + solutionUrl(c, p) + '" data-hay="' + esc(hay) + '">' +
            (p.icon ? '<div class="card__icon">' + p.icon + '</div>' : '') +
            '<h3>' + esc(p.name) + '</h3>' +
            '<p>' + esc(p.short) + '</p>' +
          '</a>'));
      });
      wrap.appendChild(g);
    });
    listing.appendChild(wrap);

    var activeId = 'all';
    function apply() {
      var q = (searchInput && searchInput.value || '').trim().toLowerCase();
      var anyVisible = false;
      wrap.querySelectorAll('.catgroup').forEach(function (g) {
        var groupOn = activeId === 'all' || g.getAttribute('data-cat') === activeId;
        var shown = 0;
        g.querySelectorAll('.offer').forEach(function (card) {
          var show = groupOn && (!q || card.getAttribute('data-hay').indexOf(q) !== -1);
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        g.style.display = shown ? '' : 'none';
        if (shown) anyVisible = true;
      });
      if (emptyMsg) emptyMsg.hidden = anyVisible;
    }

    if (location.hash.indexOf('#cat-') === 0 && categorySelect) {
      var h = location.hash.slice(5);
      if (CATS.some(function (c) { return c.id === h; })) { categorySelect.value = h; activeId = h; }
    }
    if (categorySelect) {
      categorySelect.addEventListener('change', function () {
        activeId = categorySelect.value;
        apply();
        var target = activeId === 'all' ? wrap : document.getElementById('cat-' + activeId);
        if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 150, behavior: 'smooth' });
      });
    }
    if (searchInput) searchInput.addEventListener('input', apply);
    apply();
  }

  /* ---------------- DETAIL ---------------- */
  var detail = document.getElementById('productDetail');
  if (detail) {
    var id = new URLSearchParams(location.search).get('id');
    var idx = -1;
    CATS.forEach(function (c, i) { if (c.id === id) idx = i; });

    // an offering id also works: open its solution page at that offering
    if (idx === -1) {
      var offer = PRODUCTS.filter(function (x) { return x.id === id; })[0];
      if (offer) { location.replace('solution.html?id=' + offer.cat + '#offer-' + offer.id); return; }
    }

    if (idx === -1) {
      detail.innerHTML =
        '<section class="page-hero"><div class="page-hero__grid"></div><div class="page-hero__glow"></div>' +
        '<div class="page-hero__inner"><nav class="breadcrumb"><a href="index.html">Home</a><span>/</span>' +
        '<a href="solutions.html">Solutions</a><span>/</span>Not found</nav>' +
        '<h1>Solution not found</h1><p>The solution you are looking for is unavailable.</p>' +
        '<a href="solutions.html" class="btn btn--primary" style="margin-top:1.4rem">Back to Solutions <i class="ico-arrow"></i></a>' +
        '</div></section>';
      document.title = 'Solution not found | Valortek';
      return;
    }

    var c = CATS[idx];
    var items = itemsOf(c);
    document.title = c.name + ' | Valortek';

    // hero
    detail.appendChild(el(
      '<section class="page-hero">' +
      (c.img ? '<div class="page-hero__bg" aria-hidden="true" style="background-image:linear-gradient(90deg,rgba(12,11,10,.95) 0%,rgba(12,11,10,.7) 50%,rgba(12,11,10,.3) 100%),url(\'' + esc(c.img) + '\')"></div>' : '') +
      '<div class="page-hero__grid" aria-hidden="true"></div>' +
      '<div class="page-hero__glow" aria-hidden="true"></div><div class="page-hero__inner">' +
      '<nav class="breadcrumb"><a href="index.html">Home</a><span>/</span>' +
      '<a href="solutions.html">Solutions</a><span>/</span>' + esc(c.name) + '</nav>' +
      '<span class="page-hero__eyebrow">Solution ' + num(idx) + '</span>' +
      '<h1>' + esc(c.name) + '</h1>' +
      '<p>' + esc(c.tagline) + '</p></div></section>'
    ));

    // overview
    detail.appendChild(el(
      '<section class="section"><div class="container"><div class="detail">' +
        '<div class="detail__main">' +
          '<span class="tag">Overview</span>' +
          '<h2>' + esc(c.tagline) + '</h2>' +
          '<p class="detail__full">' + esc(c.intro) + '</p>' +
          '<div class="detail__actions">' +
            '<a href="contact.html" class="btn btn--primary">Discuss Your Needs <i class="ico-arrow"></i></a>' +
            '<a href="solutions.html" class="btn btn--ghost btn--dark">All Solutions</a>' +
          '</div>' +
        '</div>' +
        (c.img ? '<div class="detail__media"><img src="' + esc(c.img) + '" alt="' + esc(c.name) + '" /></div>' : '') +
      '</div></div></section>'
    ));

    // what we offer
    if (items.length) {
      var cards = items.map(function (p) {
        return '<article class="card offer" id="offer-' + p.id + '">' +
          (p.icon ? '<div class="card__icon">' + p.icon + '</div>' : '') +
          '<h3>' + esc(p.name) + '</h3><p>' + esc(p.short) + '</p></article>';
      }).join('');
      detail.appendChild(el(
        '<section class="section section--alt" id="offer"><div class="container">' +
          '<div class="section__head"><span class="tag">' + esc(c.name) + '</span>' +
          '<h2 class="section__title">What We Offer</h2></div>' +
          '<div class="cards offerlist">' + cards + '</div>' +
        '</div></section>'
      ));
    }

    // other solutions
    var others = CATS.filter(function (x) { return x.id !== c.id; });
    detail.appendChild(el(
      '<section class="section"><div class="container">' +
        '<div class="section__head"><span class="tag">Explore More</span>' +
        '<h2 class="section__title">Other Solutions</h2></div>' +
        '<div class="cards pgrid">' + others.map(function (o) {
          var n = CATS.indexOf(o);
          return '<a class="pcard" href="' + solutionUrl(o) + '">' +
            '<span class="pcard__sub">Solution ' + num(n) + '</span>' +
            '<h3 class="pcard__name">' + esc(o.name) + '</h3>' +
            '<p class="pcard__short">' + esc(o.tagline) + '</p>' +
            '<span class="pcard__more">View details <i class="ico-arrow"></i></span></a>';
        }).join('') + '</div>' +
      '</div></section>'
    ));

    // CTA
    detail.appendChild(el(
      '<section class="cta cta--compact"><div class="cta__glow" aria-hidden="true"></div>' +
      '<div class="container cta__inner"><h2>Talk to Us About ' + esc(c.name) + '</h2>' +
      '<p>Tell us what you need and we will suggest a practical first step.</p>' +
      '<a href="contact.html" class="btn btn--primary btn--lg">Contact Us <i class="ico-arrow"></i></a></div></section>'
    ));

    // scroll to an offering when linked directly
    if (location.hash.indexOf('#offer-') === 0) {
      var t = document.getElementById(location.hash.slice(1));
      if (t) setTimeout(function () { window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 120 }); }, 50);
    }
  }
})();
