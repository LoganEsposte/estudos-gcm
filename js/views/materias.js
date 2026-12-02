(function (GCM) {
  'use strict';
  const u = GCM.util;

  function grupos() {
    return GCM.dados.materias.concat([{ id: 'resumo', nome: 'Revisão rápida' }]);
  }

  function topicosOrdenados() {
    let lista = [];
    grupos().forEach(function (m) {
      lista = lista.concat(GCM.dados.guia.filter(function (t) { return t.materia === m.id; }));
    });
    return lista;
  }

  function lista(el, rota) {
    const estado = GCM.estado.get();
    el.innerHTML = '<h1>Matérias</h1>' + grupos().map(function (m, i) {
      const topicos = GCM.dados.guia.filter(function (t) { return t.materia === m.id; });
      const feitos = topicos.filter(function (t) { return estado.estudados[t.id]; }).length;
      const aberto = rota.params.abrir ? rota.params.abrir === m.id : i === 0;
      return '<details class="cartao grupo" id="grupo-' + m.id + '"' + (aberto ? ' open' : '') + '><summary><h2>' + u.escapar(m.nome) + '</h2><span class="suave">' + feitos + '/' + topicos.length + '</span></summary>' +
        u.barra(feitos, topicos.length, 'Tópicos estudados') + '<ul class="topicos">' + topicos.map(function (t) {
          return '<li><a href="#/materias/' + t.id + '"><span class="marca" aria-hidden="true">' + (estado.estudados[t.id] ? '✓' : '○') + '</span><span>' + u.escapar(t.titulo) +
            (t.destaque ? ' <span class="etiqueta">' + u.escapar(t.destaque) + '</span>' : '') +
            (estado.favoritos.topicos[t.id] ? ' <span class="estrela" title="Favorito">★</span>' : '') +
            (estado.estudados[t.id] ? '<span class="so-leitor"> (estudado)</span>' : '') + '</span></a></li>';
        }).join('') + '</ul></details>';
    }).join('');
    if (rota.params.abrir) {
      const alvo = el.querySelector('#grupo-' + CSS.escape(rota.params.abrir));
      if (alvo) requestAnimationFrame(function () { alvo.scrollIntoView(); });
    }
  }

  function detalhe(el, topico) {
    const estado = GCM.estado.get();
    const todos = topicosOrdenados();
    const i = todos.indexOf(topico);
    const m = u.materia(topico.materia);
    const temQuestoes = GCM.quiz.filtrar({ materia: topico.materia }).length > 0;
    estado.ultimo = { rota: '#/materias/' + topico.id, titulo: topico.titulo };
    GCM.estado.salvar();

    el.innerHTML = '<p class="trilha"><a href="#/materias?abrir=' + topico.materia + '">← ' + u.escapar(m.nome) + '</a></p>' +
      '<article class="cartao leitura"><h1>' + u.escapar(topico.titulo) + '</h1>' +
      (topico.destaque ? '<p><span class="etiqueta">' + u.escapar(topico.destaque) + '</span></p>' : '') +
      (topico.ia ? '<p class="aviso">Resumo gerado por IA para este site. Confira em uma gramática, apostila ou na lei.</p>' : '') +
      u.markdown(topico.corpo) + '</article>' +
      '<div class="acoes"><button type="button" class="botao" data-acao="estudado" aria-pressed="' + Boolean(estado.estudados[topico.id]) + '"></button>' +
      '<button type="button" class="botao secundario" data-acao="favorito" aria-pressed="' + Boolean(estado.favoritos.topicos[topico.id]) + '"></button>' +
      (temQuestoes ? '<a class="botao secundario" href="#/questoes?materia=' + topico.materia + '">Praticar a matéria</a>' : '') + '</div>' +
      '<nav class="vizinhos" aria-label="Outros tópicos">' +
      (i > 0 ? '<a href="#/materias/' + todos[i - 1].id + '">← ' + u.escapar(todos[i - 1].titulo) + '</a>' : '<span></span>') +
      (i < todos.length - 1 ? '<a href="#/materias/' + todos[i + 1].id + '">' + u.escapar(todos[i + 1].titulo) + ' →</a>' : '<span></span>') + '</nav>';

    function rotular() {
      const e = GCM.estado.get();
      const b1 = el.querySelector('[data-acao="estudado"]');
      const b2 = el.querySelector('[data-acao="favorito"]');
      const feito = Boolean(e.estudados[topico.id]);
      const fav = Boolean(e.favoritos.topicos[topico.id]);
      b1.textContent = feito ? '✓ Estudado' : 'Marcar como estudado';
      b1.setAttribute('aria-pressed', feito);
      b2.textContent = fav ? '★ Favorito' : '☆ Favoritar';
      b2.setAttribute('aria-pressed', fav);
    }

    el.addEventListener('click', function (ev) {
      const b = ev.target.closest('[data-acao]');
      if (!b) return;
      const e = GCM.estado.get();
      GCM.estado.alternar(b.dataset.acao === 'estudado' ? e.estudados : e.favoritos.topicos, topico.id);
      rotular();
    });
    rotular();
  }

  GCM.views.materias = {
    titulo: 'Matérias',
    render: function (el, rota) {
      const topico = GCM.dados.guia.find(function (t) { return t.id === rota.args[0]; });
      if (topico) detalhe(el, topico); else lista(el, rota);
    }
  };
}(window.GCM));
