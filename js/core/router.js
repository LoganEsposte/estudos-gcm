/* Rotas por hash (#/tela/parametro): funcionam no GitHub Pages e abrindo o arquivo direto. */
(function (GCM) {
  'use strict';

  let limpeza = null;
  let raiz = null;
  let primeira = true;

  function ler() {
    const partes = window.location.hash.replace(/^#\/?/, '').split('?');
    const caminho = partes[0].split('/').filter(Boolean);
    const params = {};
    new URLSearchParams(partes[1] || '').forEach(function (v, k) { params[k] = v; });
    return { tela: caminho[0] || 'inicio', args: caminho.slice(1), params: params };
  }

  function mostrar() {
    const rota = ler();
    const view = GCM.views[rota.tela] || GCM.views.inicio;
    const tela = GCM.views[rota.tela] ? rota.tela : 'inicio';
    if (limpeza) { limpeza(); limpeza = null; }
    /* Elemento novo a cada tela: os eventos da anterior morrem junto. */
    const secao = document.createElement('div');
    secao.className = 'tela tela-' + tela;
    raiz.replaceChildren(secao);
    limpeza = view.render(secao, rota) || null;
    document.title = view.titulo + ' · GCM Angra';
    document.querySelectorAll('[data-tela]').forEach(function (a) {
      if (a.dataset.tela === tela) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
    if (!primeira) raiz.focus({ preventScroll: true });
    primeira = false;
  }

  GCM.router = {
    iniciar: function (elemento) {
      raiz = elemento;
      window.addEventListener('hashchange', mostrar);
      mostrar();
    },
    ir: function (hash) {
      if (window.location.hash === hash) mostrar();
      else window.location.hash = hash;
    },
    atualizar: mostrar
  };
}(window.GCM));
