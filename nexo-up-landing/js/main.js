/* NEXO UP — comportamento da página (JavaScript apenas onde necessário) */
(function () {
  'use strict';

  var cfg = window.NEXO_CONFIG || {};
  var root = document.documentElement;
  var number = String(cfg.whatsappNumber || '').replace(/\D/g, '');

  /* 1. Fim da campanha: esconde ofertas e mostra preços normais */
  var endsAt = new Date(cfg.promoEndsAt || '').getTime();
  if (!isNaN(endsAt) && Date.now() > endsAt) {
    root.classList.add('promo-ended');
  }

  /* 2. Botões de contato: WhatsApp (se configurado) ou direct do Instagram */
  var ctas = document.querySelectorAll('[data-cta]');
  Array.prototype.forEach.call(ctas, function (el) {
    var msg = el.getAttribute('data-msg') || cfg.defaultMessage || '';
    var href = number
      ? 'https://wa.me/' + number + '?text=' + encodeURIComponent(msg)
      : 'https://ig.me/m/' + (cfg.instagram || 'nexoup.digital');
    el.setAttribute('href', href);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });
  if (number) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-whatsapp-only]'), function (el) {
      el.hidden = false;
    });
  }

  /* 3. Ano no rodapé */
  var year = document.getElementById('ano');
  if (year) year.textContent = new Date().getFullYear();

  /* 4. Menu mobile */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('is-open', open);
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* 5. Sombra do cabeçalho ao rolar */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 6. Animações de entrada + destaque do menu (IntersectionObserver) */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-visible'); });
  }

  var links = document.querySelectorAll('.main-nav a[href^="#"]:not(.btn)');
  var sections = [];
  Array.prototype.forEach.call(links, function (a) {
    var s = document.getElementById(a.getAttribute('href').slice(1));
    if (s) sections.push({ link: a, el: s });
  });
  function spy() {
    var y = window.scrollY + 140;
    var current = sections[0];
    // a ordem do menu difere da ordem da página: escolhe a seção mais próxima acima
    sections.forEach(function (s) {
      if (s.el.offsetTop <= y && s.el.offsetTop >= current.el.offsetTop) current = s;
    });
    sections.forEach(function (s) { s.link.classList.toggle('is-active', s === current); });
  }
  window.addEventListener('scroll', spy, { passive: true });
  spy();
})();
