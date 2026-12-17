/*!
 * nav.js — Navigation, phase background, PDF preview
 * Apple-inspired redesign. No dark mode. Pure white.
 * No dependencies: pages only load MathJax themselves when they contain math.
 */

(function () {
  'use strict';

  /* ──────────────────────────────────────────────────────────
     PHASE SEPARATION BACKGROUND
     Pre-baked Voronoi pattern approximating Allen-Cahn equilibrium.
     Static; subtle scroll parallax via CSS transform.
  ────────────────────────────────────────────────────────── */
  (function initPhaseBg() {
    var S = 120;
    var canvas = document.createElement('canvas');
    canvas.width = canvas.height = S;
    var ctx = canvas.getContext('2d');
    var img = ctx.createImageData(S, S);

    /* Seeded deterministic RNG (xorshift32) */
    var st = 0x9E3779B9;
    function rng() { st ^= st << 13; st ^= st >> 17; st ^= st << 5; return (st >>> 0) / 4294967295; }

    /* 28 Voronoi seeds */
    var seeds = [];
    for (var k = 0; k < 28; k++) seeds.push([rng() * S, rng() * S]);

    /* Render Voronoi cells with two very-close-to-white phases */
    for (var y = 0; y < S; y++) {
      for (var x = 0; x < S; x++) {
        var d1 = 1e9, si = 0;
        for (var k = 0; k < seeds.length; k++) {
          var dx = x - seeds[k][0], dy = y - seeds[k][1];
          var d = dx * dx + dy * dy;
          if (d < d1) { d1 = d; si = k; }
        }
        /* Phase +1: warm cream   Phase -1: cool blue-white */
        var warm = si % 2 === 0;
        var i = (y * S + x) * 4;
        img.data[i]     = warm ? 242 : 237;  /* R */
        img.data[i + 1] = warm ? 239 : 239;  /* G */
        img.data[i + 2] = warm ? 232 : 246;  /* B */
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    /* Smooth the Voronoi edges. Blurring once on the small canvas is much
       cheaper than a live CSS filter on a full-screen fixed layer; browsers
       without canvas filters fall back to the CSS blur (class .css-blur). */
    var out = canvas, cssBlur = true;
    var blurred = document.createElement('canvas');
    blurred.width = blurred.height = S;
    var bctx = blurred.getContext('2d');
    if (typeof bctx.filter === 'string') {
      bctx.filter = 'blur(2px)';
      bctx.drawImage(canvas, 0, 0);
      out = blurred; cssBlur = false;
    }

    var bg = document.createElement('div');
    bg.id = 'phase-bg';
    if (cssBlur) bg.className = 'css-blur';
    bg.style.backgroundImage = 'url(' + out.toDataURL() + ')';
    document.body.insertBefore(bg, document.body.firstChild);

    /* Respect reduced-motion preferences: no parallax */
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    /* Scroll parallax — RAF-throttled */
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          bg.style.transform = 'translateY(' + window.scrollY * 0.04 + 'px)';
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  })();

  /* ──────────────────────────────────────────────────────────
     PDF PREVIEW — new tab (all devices)
  ────────────────────────────────────────────────────────── */
  function initPdfPreview() {
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-pdf-preview]');
      if (trigger) {
        e.preventDefault();
        window.open(trigger.getAttribute('data-pdf-preview'), '_blank', 'noopener');
      }
    });
  }

  /* ──────────────────────────────────────────────────────────
     DIRECTIONAL HOVER GLOW (bento cards)
  ────────────────────────────────────────────────────────── */
  function initDirectionalHover() {
    document.addEventListener('mousemove', function (e) {
      var card = e.target.closest('.home-card');
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width  * 100) + '%');
      card.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100) + '%');
    });
    document.addEventListener('mouseleave', function (e) {
      var card = e.target.closest ? e.target.closest('.home-card') : null;
      if (card) { card.style.setProperty('--mx','50%'); card.style.setProperty('--my','50%'); }
    }, true);
  }

  /* ──────────────────────────────────────────────────────────
     NAV ITEMS
  ────────────────────────────────────────────────────────── */
  var NAV = [
    { href: 'index.html',        label: 'Home'             },
    { href: 'about.html',        label: 'About'            },
    { href: 'publications.html', label: 'Publications'     },
    { href: 'talks.html',        label: 'Talks'            },
    { href: 'teaching.html',     label: 'Teaching'         },
    { href: 'cv.html',           label: 'Curriculum Vitae'  },
    { href: 'other.html',        label: 'Other Mathematics' },
    { href: 'files.html',        label: 'Files'             },
  ];

  function getActivePage() {
    var file = window.location.pathname.split('/').pop();
    return file || 'index.html';
  }

  /* Profile photo: small WebP, PNG fallback */
  var PHOTO = 'assets/photo.webp';
  var PHOTO_FALLBACK = ' onerror="this.onerror=null;this.src=\'assets/photo.png\'"';

  /* ──────────────────────────────────────────────────────────
     SIDEBAR — Apple documentation style
  ────────────────────────────────────────────────────────── */
  function buildSidebar(active) {
    var navHTML = NAV.map(function (item) {
      var cls = 'nav-link' + (item.href === active ? ' active' : '');
      return '<li><a href="' + item.href + '" class="' + cls + '">' + item.label + '</a></li>';
    }).join('');

    return (
      '<a href="index.html" class="sidebar-photo-link">' +
        '<div class="sidebar-photo-wrap">' +
          '<img src="' + PHOTO + '" alt="Luca Pignatelli" width="240" height="240"' + PHOTO_FALLBACK + ' />' +
        '</div>' +
      '</a>' +

      '<div class="sidebar-identity">' +
        '<div class="sidebar-name"><a href="index.html">Luca Pignatelli</a></div>' +
        '<div class="sidebar-title">PhD Candidate · Calculus of Variations</div>' +
        '<div class="sidebar-affiliation">Radboud University · Nijmegen, NL</div>' +
      '</div>' +

      '<nav class="sidebar-nav" aria-label="Main navigation">' +
        '<ul>' + navHTML + '</ul>' +
      '</nav>' +

      '<div class="sidebar-contact">' +
        '<a href="mailto:luca.pignatelli@ru.nl" class="contact-link">luca.pignatelli@ru.nl</a>' +
        '<div class="social-links">' +
          '<a href="https://arxiv.org/search/?searchtype=author&amp;query=Pignatelli%2C+Luca"' +
          ' target="_blank" rel="noopener" class="social-btn">arXiv</a>' +
          '<a href="https://www.ru.nl/en/people/pignatelli-l"' +
          ' target="_blank" rel="noopener" class="social-btn">Radboud</a>' +
          '<a href="https://scholar.google.com/citations?user=0lEyqkIAAAAJ&amp;hl=en"' +
          ' target="_blank" rel="noopener" class="social-btn">Scholar</a>' +
        '</div>' +
      '</div>' +

      '<div class="sidebar-watermark" aria-hidden="true">' +
        '\u0393-lim<sub>\u03b5\u21920</sub>\u2009<i>F</i><sub>\u03b5</sub>' +
      '</div>'
    );
  }

  /* ──────────────────────────────────────────────────────────
     MOBILE HEADER
  ────────────────────────────────────────────────────────── */
  function buildMobileHeader() {
    return (
      '<button class="hamburger" id="navToggle" aria-label="Open navigation" aria-expanded="false" aria-controls="sidebar">' +
        '<span></span><span></span><span></span>' +
      '</button>' +
      '<a href="index.html" class="mob-identity">' +
        '<img src="' + PHOTO + '" alt="" class="mob-photo" width="30" height="30"' + PHOTO_FALLBACK + ' />' +
        '<div class="mob-id-text">' +
          '<span class="mob-name">Luca Pignatelli</span>' +
          '<span class="mob-pos">PhD Candidate · Calc. of Variations</span>' +
        '</div>' +
      '</a>'
    );
  }

  /* ──────────────────────────────────────────────────────────
     HOME TOP NAV (homepage only)
  ────────────────────────────────────────────────────────── */
  function buildHomeNav() {
    var navEl = document.getElementById('home-nav');
    if (!navEl) return;

    var linksHTML = [
      ['about.html', 'About'], ['publications.html', 'Publications'],
      ['talks.html', 'Talks'], ['teaching.html', 'Teaching'],
      ['cv.html', 'CV'], ['files.html', 'Files']
    ].map(function (l) {
      return '<a href="' + l[0] + '" class="home-nav-link">' + l[1] + '</a>';
    }).join('');

    navEl.innerHTML =
      '<a href="index.html" class="home-nav-id">' +
        '<img src="' + PHOTO + '" alt="" class="home-nav-photo" width="28" height="28"' + PHOTO_FALLBACK + ' />' +
        'Luca Pignatelli' +
      '</a>' +
      '<div class="home-nav-links">' + linksHTML + '</div>';
  }

  /* ──────────────────────────────────────────────────────────
     INIT
  ────────────────────────────────────────────────────────── */
  function init() {
    var active    = getActivePage();
    var sidebarEl = document.getElementById('sidebar');
    var headerEl  = document.getElementById('mobile-header');

    if (sidebarEl) sidebarEl.innerHTML = buildSidebar(active);
    if (headerEl)  headerEl.innerHTML  = buildMobileHeader();
    buildHomeNav();

    /* Unified click handler */
    function setMenu(open) {
      var sidebar = document.getElementById('sidebar');
      var toggle  = document.getElementById('navToggle');
      if (sidebar) sidebar.classList.toggle('open', open);
      if (toggle) {
        toggle.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    }
    document.addEventListener('click', function (e) {
      var sidebar = document.getElementById('sidebar');
      if (e.target.closest('#navToggle')) {
        setMenu(!(sidebar && sidebar.classList.contains('open')));
        return;
      }
      if (e.target.closest('.nav-link')) { setMenu(false); return; }
      if (sidebar && sidebar.classList.contains('open') && !e.target.closest('#sidebar')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });

    initPdfPreview();
    initDirectionalHover();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
