/* Inicialização: tema, notas de correção, avisos e rotas. */
(function (GCM) {
  'use strict';
  const u = GCM.util;
  const escuroDoSistema = window.matchMedia('(prefers-color-scheme: dark)');

  GCM.tema = {
    atual: function () {
      return GCM.estado.get().tema || (escuroDoSistema.matches ? 'escuro' : 'claro');
    },
    aplicar: function () {
      const tema = GCM.tema.atual();
      document.documentElement.dataset.tema = tema;
      document.getElementById('alternar-tema').setAttribute('aria-label', tema === 'escuro' ? 'Usar tema claro' : 'Usar tema escuro');
    },
    alternar: function () {
      GCM.estado.get().tema = GCM.tema.atual() === 'escuro' ? 'claro' : 'escuro';
      GCM.estado.salvar();
      GCM.tema.aplicar();
    }
  };

  let espera = 0;
  GCM.avisar = function (mensagem) {
    const caixa = document.getElementById('aviso-flutuante');
    caixa.textContent = mensagem;
    caixa.classList.add('visivel');
    window.clearTimeout(espera);
    espera = window.setTimeout(function () { caixa.classList.remove('visivel'); caixa.textContent = ''; }, 4000);
  };

  function mostrarCorrecao(id) {
    const c = GCM.dados.correcoes[id];
    if (!c) return;
    const dialogo = document.getElementById('dialogo');
    dialogo.querySelector('.dialogo-corpo').innerHTML = '<h2>' + u.escapar(c.titulo) + '</h2><p>' + u.linha(c.nota) + '</p>' +
      (c.fontes.length ? '<h3>Fontes</h3><ul>' + c.fontes.map(function (f) { return '<li><a href="' + u.escapar(f.url) + '" target="_blank" rel="noopener noreferrer">' + u.escapar(f.nome) + '</a></li>'; }).join('') + '</ul>' : '');
    dialogo.showModal();
  }

  GCM.tema.aplicar();
  escuroDoSistema.addEventListener('change', GCM.tema.aplicar);
  document.getElementById('alternar-tema').addEventListener('click', GCM.tema.alternar);
  document.addEventListener('click', function (e) {
    const selo = e.target.closest('[data-correcao]');
    if (selo) mostrarCorrecao(selo.dataset.correcao);
  });
  /* O link "pular" não pode mexer no hash, que é usado pelas rotas. */
  document.querySelector('.pular').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('conteudo').focus();
  });
  GCM.router.iniciar(document.getElementById('conteudo'));
}(window.GCM));
