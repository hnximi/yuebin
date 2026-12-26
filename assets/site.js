/* Static site interactions (YUEBINMODA) — no backend required */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- back to top + sticky header shadow ---------- */
  var topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'yb-top';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
  document.body.appendChild(topBtn);
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    topBtn.classList.toggle('show', y > 420);
    root.classList.toggle('yb-scrolled', y > 36);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- category: grid / list switch ---------- */
  var styleLabels = document.querySelectorAll('.product-tool .style-wrap label');
  styleLabels.forEach(function (label) {
    label.addEventListener('click', function () {
      var isList = label.classList.contains('list');
      styleLabels.forEach(function (l) { l.classList.toggle('active', l === label); });
      document.querySelectorAll('.product-grid').forEach(function (g) { g.classList.toggle('list', isList); });
      document.querySelectorAll('.product-grid .product-wrap').forEach(function (w) { w.classList.toggle('list', isList); });
    });
  });

  /* ---------- home hero slideshow (only when a module has 2+ slides) ---------- */
  if (typeof Swiper !== 'undefined') {
    document.querySelectorAll('.module-slideshow.swiper').forEach(function (el) {
      var slides = el.querySelectorAll('.swiper-slide').length;
      if (slides < 2) return;
      new Swiper(el, {
        loop: true,
        autoplay: { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true },
        pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
        navigation: { nextEl: el.querySelector('.swiper-button-next'), prevEl: el.querySelector('.swiper-button-prev') }
      });
    });
  }

  /* ---------- product gallery: hover / click thumbnails to swap main image ---------- */
  var thumbs = document.querySelectorAll('#swiper .swiper-slide a');
  var mainImg = document.querySelector('#zoom .product-img img');
  function selectThumb(a) {
    if (!mainImg) return;
    var img = a.getAttribute('data-image');
    if (img) mainImg.setAttribute('src', img);
    var zoom = a.getAttribute('data-zoom-image');
    if (zoom) mainImg.setAttribute('data-popup', zoom);
    document.querySelectorAll('#swiper .swiper-slide').forEach(function (s) {
      s.classList.toggle('active', s.contains(a));
    });
  }
  thumbs.forEach(function (a) {
    a.addEventListener('mouseenter', function () { selectThumb(a); });
    a.addEventListener('focus', function () { selectThumb(a); });
    a.addEventListener('click', function (e) { e.preventDefault(); selectThumb(a); });
  });

  /* ---------- lightbox ---------- */
  var lb = document.createElement('div');
  lb.id = 'yb-lightbox';
  lb.innerHTML = '<button type="button" class="yb-lb-close" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img');
  function openLb(src) {
    if (!src) return;
    lbImg.src = src;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.classList.remove('open');
    lbImg.removeAttribute('src');
    document.body.style.overflow = '';
  }
  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target.classList.contains('yb-lb-close')) closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
  if (mainImg) {
    mainImg.addEventListener('click', function () {
      openLb(mainImg.getAttribute('data-popup') || mainImg.getAttribute('src'));
    });
  }
  thumbs.forEach(function (a) {
    var src = a.getAttribute('data-zoom-image');
    if (src) {
      a.addEventListener('dblclick', function (e) { e.preventDefault(); openLb(src); });
    }
  });
})();
