// Scroll animations. Anything marked .reveal fades up the first time it comes into view;
// headline lines slide up on load; the plane drifts with the scroll; the header gets a
// hairline once the page has moved.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Headline lines in once the font is ready, so they don't jump when Jost arrives.
  var hero = document.querySelector('[data-hero]');
  if (hero) {
    var go = function () { hero.classList.add('ready'); };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { setTimeout(go, 60); });
    setTimeout(go, 900); // never leave the headline hidden if the font is slow
  }

  // Stagger children of any [data-stagger] group.
  document.querySelectorAll('[data-stagger]').forEach(function (g) {
    g.querySelectorAll('.reveal').forEach(function (el, i) { el.style.setProperty('--i', i); });
  });

  var items = document.querySelectorAll('.reveal');
  if (still || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  var top = document.querySelector('.top');
  var plane = document.querySelector('[data-drift]');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (top) top.classList.toggle('scrolled', y > 8);
    if (plane && !still) {
      plane.style.transform = 'translate(' + (y * 0.28) + 'px,' + (y * -0.38) + 'px) rotate(' + (y * -0.01) + 'deg)';
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
})();
