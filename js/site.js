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

/* Formulário "Peça mais informações": sem servidor; monta a mensagem e abre WhatsApp (ou e-mail para vagas) */
(function () {
  var f = document.getElementById('lead-form');
  if (!f) return;
  var err = document.getElementById('lead-err');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    Array.prototype.forEach.call(f.querySelectorAll('[required]'), function (el) {
      var bad = !el.value.trim() || (el.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()));
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) ok = false;
    });
    err.hidden = ok;
    if (!ok) { f.querySelector('[aria-invalid="true"]').focus(); return; }
    var v = function (n) { return f.elements[n].value.trim(); };
    var txt = 'Olá, vim pelo site da Retentiva.\n\n' +
      'Nome: ' + v('nome') + '\nE-mail: ' + v('email') + '\nTelefone: ' + v('telefone') +
      '\nEmpresa: ' + v('empresa') + '\nCargo: ' + v('cargo') + '\nPorte: ' + v('porte') +
      '\nInteresse: ' + v('interesse') + '\n\nNecessidade:\n' + v('mensagem');
    if (v('interesse') === 'Quero trabalhar com a Retentiva') {
      location.href = 'mailto:rh@retentivaconsultoria.com.br?subject=' + encodeURIComponent('Banco de talentos - ' + v('nome')) + '&body=' + encodeURIComponent(txt);
    } else {
      window.open('https://wa.me/5511934405152?text=' + encodeURIComponent(txt), '_blank', 'noopener');
    }
  });
})();
