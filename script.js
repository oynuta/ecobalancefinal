/* EcoBalance landing page: mobile menu and active-section highlight */
(function () {
  var links = document.getElementById('links'), burger = document.getElementById('burger');
  if (!links || !burger) return;
  burger.addEventListener('click', function () {
    burger.setAttribute('aria-expanded', links.classList.toggle('open'));
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') links.classList.remove('open');
  });
  if (!('IntersectionObserver' in window)) return;
  var anchors = Array.prototype.slice.call(links.querySelectorAll('a[href^="#"]'));
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      anchors.forEach(function (a) { a.style.color = a.getAttribute('href') === '#' + en.target.id ? 'var(--ink)' : ''; });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  anchors.forEach(function (a) {
    var s = document.getElementById(a.getAttribute('href').slice(1));
    if (s) io.observe(s);
  });
})();
