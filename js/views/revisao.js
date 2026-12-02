(function (GCM) {
  'use strict';
  const u = GCM.util;

  function render(el, rota) {
    const estado = GCM.estado.get();
    const erradas = GCM.dados.questoes.filter(function (q) { return estado.respostas[q.id] && !estado.respostas[q.id].ultima; });
    const favoritas = GCM.dados.questoes.filter(function (q) { return estado.favoritos.questoes[q.id]; });
    const topicos = GCM.dados.guia.filter(function (t) { return estado.favoritos.topicos[t.id]; });
    const aba = ['erradas', 'favoritas', 'topicos'].indexOf(rota.args[0]) >= 0 ? rota.args[0] : 'erradas';
    const abas = [['erradas', 'Erradas', erradas.length], ['favoritas', 'Questões favoritas', favoritas.length], ['topicos', 'Tópicos favoritos', topicos.length]];

    el.innerHTML = '<h1>Revisão</h1><nav class="abas" aria-label="Listas de revisão">' + abas.map(function (x) {
      return '<a href="#/revisao/' + x[0] + '"' + (x[0] === aba ? ' aria-current="true"' : '') + '>' + x[1] + ' <span class="contador">' + x[2] + '</span></a>';
    }).join('') + '</nav><div class="conteudo"></div>';

    const conteudo = el.querySelector('.conteudo');
    if (aba === 'topicos') {
      conteudo.innerHTML = topicos.length ? '<ul class="cartao topicos">' + topicos.map(function (t) {
        return '<li><a href="#/materias/' + t.id + '"><span class="estrela" aria-hidden="true">★</span><span>' + u.escapar(t.titulo) + '</span></a></li>';
      }).join('') + '</ul>' : '<p class="vazio">Favorite um tópico em Matérias para vê-lo aqui.</p>';
      return;
    }
    return GCM.quiz.praticar(conteudo, aba === 'erradas' ? erradas : favoritas, {
      embaralhar: true,
      vazio: aba === 'erradas' ? 'Nenhuma questão errada para revisar. Acertando na revisão, a questão sai desta lista.' : 'Toque na ★ de uma questão para guardá-la aqui.'
    });
  }

  GCM.views.revisao = { titulo: 'Revisão', render: render };
}(window.GCM));
