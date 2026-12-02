(function (GCM) {
  'use strict';
  const u = GCM.util;

  function progressoMateria(id) {
    const estado = GCM.estado.get();
    const topicos = GCM.dados.guia.filter(function (t) { return t.materia === id; });
    let respondidas = 0;
    let certas = 0;
    GCM.quiz.filtrar({ materia: id }).forEach(function (q) {
      const r = estado.respostas[q.id];
      if (r) { respondidas++; if (r.ultima) certas++; }
    });
    return {
      topicos: topicos.length,
      estudados: topicos.filter(function (t) { return estado.estudados[t.id]; }).length,
      questoes: GCM.quiz.filtrar({ materia: id }).length,
      respondidas: respondidas, certas: certas
    };
  }

  function periodo(c) {
    return u.formatarData(c[0]) + (c[1] ? ' a ' + u.formatarData(c[1]) : '');
  }

  function render(el) {
    const e = GCM.dados.edital;
    const estado = GCM.estado.get();
    const dias = u.diasAte(e.dataProva);
    const hoje = u.hoje();
    const proximos = e.cronograma.filter(function (c) { return (c[1] || c[0]) >= hoje; });
    const contagem = dias > 1 ? '<strong>' + dias + '</strong> dias para a prova' : dias === 1 ? '<strong>1</strong> dia para a prova' : dias === 0 ? '<strong>É hoje.</strong> Boa prova!' : 'A prova já foi aplicada';
    const continuar = estado.andamento ? '<a class="botao" href="#/simulado">Voltar ao simulado em andamento</a>'
      : estado.ultimo ? '<a class="botao" href="' + u.escapar(estado.ultimo.rota) + '">Continuar: ' + u.escapar(estado.ultimo.titulo) + '</a>'
        : '<a class="botao" href="#/materias">Começar a estudar</a>';

    el.innerHTML =
      '<section class="destaque"><p class="sobre">' + u.escapar(e.numero + ' · ' + e.banca) + '</p><h1>' + u.escapar(e.cargo) + '</h1>' +
      '<p class="contagem">' + contagem + '</p><p>Prova em ' + u.formatarData(e.dataProva) + '</p>' +
      '<div class="acoes">' + continuar + '<a class="botao secundario" href="#/simulado">Fazer simulado</a></div></section>' +
      '<h2>Seu progresso</h2><div class="grade">' + GCM.dados.materias.map(function (m) {
        const p = progressoMateria(m.id);
        return '<a class="cartao cartao-link" href="#/materias?abrir=' + m.id + '"><h3>' + u.escapar(m.nome) + '</h3>' +
          '<p>' + p.estudados + ' de ' + p.topicos + ' tópicos estudados</p>' + u.barra(p.estudados, p.topicos, 'Tópicos estudados em ' + m.nome) +
          '<p class="suave">' + (p.respondidas ? u.percentual(p.certas, p.respondidas) + '% de acerto em ' + p.respondidas + ' de ' + p.questoes + ' questões' : p.questoes + ' questões, nenhuma respondida') + '</p></a>';
      }).join('') + '</div>' +
      '<h2>Para passar na objetiva</h2><div class="cartao"><p>Mínimo de <strong>' + e.notaMinima + ' de 80 pontos</strong>, sem zerar nenhuma disciplina e com ao menos 2 pontos em Específicos.</p>' +
      '<div class="rolagem"><table><thead><tr><th scope="col">Disciplina</th><th scope="col">Questões</th><th scope="col">Peso</th><th scope="col">Pontos</th></tr></thead><tbody>' +
      e.prova.map(function (d) { return '<tr><td>' + u.escapar(d.nome) + '</td><td>' + d.questoes + '</td><td>' + d.peso + '</td><td>' + d.questoes * d.peso + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>' +
      '<h2>Próximas datas</h2><div class="cartao">' + (proximos.length ? '<ul class="datas">' + proximos.slice(0, 5).map(function (c) {
        return '<li><time>' + periodo(c) + '</time> <span>' + u.escapar(c[2]) + '</span></li>';
      }).join('') + '</ul>' : '<p>Não há datas futuras no cronograma.</p>') +
      '<details><summary>Cronograma completo</summary><ul class="datas">' + e.cronograma.map(function (c) { return '<li><time>' + periodo(c) + '</time> <span>' + u.escapar(c[2]) + '</span></li>'; }).join('') + '</ul></details></div>' +
      '<h2>Sobre o concurso</h2><div class="cartao"><dl>' + e.resumo.map(function (r) { return '<dt>' + u.escapar(r[0]) + '</dt><dd>' + u.escapar(r[1]) + '</dd>'; }).join('') + '</dl>' +
      '<p class="suave">Resumo do edital com a Retificação nº 01. Confirme sempre nas publicações oficiais da banca.</p></div>';
  }

  GCM.progressoMateria = progressoMateria;
  GCM.views.inicio = { titulo: 'Início', render: render };
}(window.GCM));
