(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Cabeçalho: transparente sobre o hero, sólido depois de rolar.
  var top = document.querySelector('.top');
  function stuck() { if (top) top.classList.toggle('is-stuck', window.scrollY > 8); }
  stuck();
  window.addEventListener('scroll', stuck, { passive: true });

  // Menu móvel.
  var toggle = document.querySelector('.top__toggle');
  var menu = document.getElementById('menu');
  if (top && toggle && menu) {
    var setMenu = function (open, refocus) {
      top.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      if (!open && refocus) toggle.focus();
    };
    var isOpen = function () { return top.classList.contains('is-open'); };
    toggle.addEventListener('click', function () { setMenu(!isOpen()); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) setMenu(false, true); });
    document.addEventListener('click', function (e) { if (isOpen() && !top.contains(e.target)) setMenu(false); });
    if (window.matchMedia) {
      var wide = window.matchMedia('(min-width: 1061px)');
      var onWide = function () { if (wide.matches) setMenu(false); };
      if (wide.addEventListener) wide.addEventListener('change', onWide); else wide.addListener(onWide);
    }
  }

  // A constelação das 5 perguntas se desenha uma vez, quando entra na tela.
  var crux = document.querySelector('.crux');
  if (crux) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { crux.classList.add('is-in'); io.disconnect(); }
        });
      }, { threshold: 0.35 });
      io.observe(crux);
    } else {
      crux.classList.add('is-in');
    }
    // Rede de segurança: nunca deixar o mapa invisível.
    window.addEventListener('load', function () {
      setTimeout(function () {
        var r = crux.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) crux.classList.add('is-in');
      }, 1200);
    });
  }

  // Passar o cursor por uma pergunta acende a estrela dela, e vice-versa.
  var items = document.querySelectorAll('.ask__list li[data-star]');
  var stars = document.querySelectorAll('.crux__star[data-star]');
  function light(n) {
    items.forEach(function (el) { el.classList.toggle('is-on', el.dataset.star === n); });
    stars.forEach(function (el) { el.classList.toggle('is-on', el.dataset.star === n); });
  }
  [items, stars].forEach(function (group) {
    group.forEach(function (el) {
      el.addEventListener('pointerenter', function () { light(el.dataset.star); });
      el.addEventListener('pointerleave', function () { light(null); });
    });
  });
})();
