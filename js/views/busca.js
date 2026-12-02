(function (GCM) {
  'use strict';
  const u = GCM.util;
  const LIMITE = 40;
  let consulta = '';

  function render(el, rota) {
    if (rota.params.q !== undefined) consulta = rota.params.q;
    el.innerHTML = '<h1>Busca</h1><form role="search"><label>Pesquisar no guia e nas questões<input type="search" name="q" autocomplete="off" placeholder="Ex.: abuso de autoridade" value="' + u.escapar(consulta) + '"></label></form>' +
      '<p class="suave" role="status"></p><ul class="resultados"></ul>';
    const campo = el.querySelector('input');
    const status = el.querySelector('[role="status"]');
    const lista = el.querySelector('.resultados');

    function buscar() {
      consulta = campo.value;
      const achados = GCM.busca(consulta);
      status.textContent = consulta.trim().length < 2 ? 'Digite ao menos 2 letras.' : achados.length + ' resultado(s)' + (achados.length > LIMITE ? ', mostrando os primeiros ' + LIMITE : '');
      lista.innerHTML = achados.slice(0, LIMITE).map(function (r) {
        const href = r.tipo === 'topico' ? '#/materias/' + r.id : '#/questoes?id=' + r.id;
        return '<li><a class="cartao cartao-link" href="' + href + '"><span class="etiqueta">' + (r.tipo === 'topico' ? 'Guia' : 'Questão') + ' · ' + u.escapar(u.materia(r.materia).curto) + '</span><strong>' + u.escapar(r.titulo) + '</strong><span>' + r.trecho + '</span></a></li>';
      }).join('');
    }

    let espera = 0;
    campo.addEventListener('input', function () {
      window.clearTimeout(espera);
      espera = window.setTimeout(buscar, 200);
    });
    el.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); buscar(); });
    buscar();
    requestAnimationFrame(function () { campo.focus(); });
    return function () { window.clearTimeout(espera); };
  }

  GCM.views.busca = { titulo: 'Busca', render: render };
}(window.GCM));
