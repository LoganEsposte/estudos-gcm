(function (GCM) {
  'use strict';
  const u = GCM.util;
  const ORIGENS = [['', 'Todas as origens'], ['simulado', 'Simulado do guia'], ['prova', 'Provas anteriores'], ['extra', 'Extras (IA)']];

  function render(el, rota) {
    const unica = rota.params.id && GCM.quiz.questao(rota.params.id);
    const filtro = { materia: rota.params.materia || '', origem: rota.params.origem || '' };
    const lista = unica ? [unica] : GCM.quiz.filtrar(filtro);

    el.innerHTML = '<h1>Questões</h1><form class="filtros cartao">' +
      '<label>Matéria<select name="materia">' + u.opcoesMateria(filtro.materia) + '</select></label>' +
      '<label>Origem<select name="origem">' + ORIGENS.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === filtro.origem ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
      '<label class="marcar"><input type="checkbox" name="ordem"' + (rota.params.ordem ? ' checked' : '') + '> Manter a ordem original</label>' +
      '<p class="suave">' + (unica ? 'Mostrando uma questão. <a href="#/questoes">Ver todas</a>' : lista.length + ' questões') + '</p></form>' +
      '<div class="pratica"></div>';

    const form = el.querySelector('form');
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('change', function () {
      const p = new URLSearchParams();
      if (form.materia.value) p.set('materia', form.materia.value);
      if (form.origem.value) p.set('origem', form.origem.value);
      if (form.ordem.checked) p.set('ordem', '1');
      GCM.router.ir('#/questoes' + (p.toString() ? '?' + p : ''));
    });

    if (!unica) {
      GCM.estado.get().ultimo = { rota: window.location.hash || '#/questoes', titulo: 'Questões' + (filtro.materia ? ' de ' + u.materia(filtro.materia).curto : '') };
      GCM.estado.salvar();
    }
    return GCM.quiz.praticar(el.querySelector('.pratica'), lista, { embaralhar: !rota.params.ordem });
  }

  GCM.views.questoes = { titulo: 'Questões', render: render };
}(window.GCM));
