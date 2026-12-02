/* Motor único de questões, usado por Questões, Revisão e Simulado.
   Um "item" é {id, ordem, marcada}: ordem = alternativas embaralhadas; marcada = índice original ou -1. */
(function (GCM) {
  'use strict';
  const u = GCM.util;
  const LETRAS = 'ABCDE';

  const indice = {};
  function questao(id) {
    if (!indice[id]) GCM.dados.questoes.forEach(function (q) { indice[q.id] = q; });
    return indice[id];
  }

  function filtrar(filtro) {
    return GCM.dados.questoes.filter(function (q) {
      return (!filtro.materia || q.materia === filtro.materia) && (!filtro.origem || q.origem === filtro.origem);
    });
  }

  function criarItem(q) {
    return { id: q.id, ordem: u.embaralhar(q.alternativas.map(function (_, i) { return i; })), marcada: -1 };
  }

  /* Questões que dividem o mesmo texto ficam juntas, na ordem original. */
  function agrupar(questoes) {
    const grupos = {};
    const saida = [];
    questoes.forEach(function (q) {
      if (!q.textoId) { saida.push([q]); return; }
      if (!grupos[q.textoId]) saida.push(grupos[q.textoId] = []);
      grupos[q.textoId].push(q);
    });
    return saida;
  }

  /* Sorteia n questões priorizando as nunca respondidas e as erradas. */
  function sortear(questoes, n) {
    const respostas = GCM.estado.get().respostas;
    const peso = function (q) {
      const r = respostas[q.id];
      return Math.random() + (!r ? 0 : r.ultima ? 0.8 : 0.2);
    };
    return questoes.map(function (q) { return [peso(q), q]; })
      .sort(function (a, b) { return a[0] - b[0]; })
      .slice(0, n)
      .map(function (p) { return p[1]; });
  }

  function montarOficial() {
    let escolhidas = [];
    GCM.dados.edital.prova.forEach(function (d) {
      const banco = GCM.dados.questoes.filter(function (q) { return d.materias.indexOf(q.materia) >= 0; });
      const parte = sortear(banco, d.questoes).sort(function (a, b) { return a.id.localeCompare(b.id); });
      agrupar(parte).forEach(function (g) { escolhidas = escolhidas.concat(g); });
    });
    return escolhidas.map(criarItem);
  }

  function montarLivre(materias, quantidade) {
    const banco = GCM.dados.questoes.filter(function (q) { return materias.indexOf(q.materia) >= 0; });
    let saida = [];
    agrupar(sortear(banco, quantidade)).forEach(function (g) { saida = saida.concat(g); });
    return saida.map(criarItem);
  }

  /* Pontuação com os cortes do edital. */
  function corrigir(itens, oficial) {
    const disciplinas = GCM.dados.edital.prova.map(function (d) {
      const linha = { nome: d.nome, total: 0, acertos: 0, pontos: 0, maximo: 0, minimo: d.minimo, atingiu: true };
      itens.forEach(function (item) {
        const q = questao(item.id);
        if (!q || d.materias.indexOf(q.materia) < 0) return;
        linha.total++;
        linha.maximo += d.peso;
        if (item.marcada === q.correta) { linha.acertos++; linha.pontos += d.peso; }
      });
      linha.atingiu = linha.pontos >= d.minimo;
      return linha;
    }).filter(function (l) { return l.total; });
    const soma = function (campo) { return disciplinas.reduce(function (s, d) { return s + d[campo]; }, 0); };
    const nota = soma('pontos');
    return {
      disciplinas: disciplinas, nota: nota, maximo: soma('maximo'), acertos: soma('acertos'), total: soma('total'),
      aprovado: oficial && nota >= GCM.dados.edital.notaMinima && disciplinas.every(function (d) { return d.atingiu; })
    };
  }

  function htmlTexto(q, aberto) {
    const t = q.textoId && GCM.dados.textos[q.textoId];
    if (!t) return '';
    return '<details class="texto-base"' + (aberto ? ' open' : '') + '><summary>Texto: ' + u.escapar(t.titulo) + '</summary>' +
      t.paragrafos.map(function (p) { return '<p>' + u.linha(p) + '</p>'; }).join('') +
      '<p class="credito">' + u.escapar(t.credito) + '</p></details>';
  }

  /* opcoes: {numero, revelar, favorito, textoAberto} */
  function htmlQuestao(item, opcoes) {
    const q = questao(item.id);
    const revelar = opcoes.revelar;
    const alternativas = item.ordem.map(function (original, posicao) {
      let classe = 'alternativa';
      let situacao = '';
      if (revelar && original === q.correta) { classe += ' certa'; situacao = '<span class="situacao">✓ correta</span>'; }
      else if (revelar && original === item.marcada) { classe += ' errada'; situacao = '<span class="situacao">✗ sua resposta</span>'; }
      return '<label class="' + classe + '"><input type="radio" name="q-' + q.id + '" value="' + original + '"' +
        (item.marcada === original ? ' checked' : '') + (revelar ? ' disabled' : '') + '>' +
        '<span class="letra">' + LETRAS.charAt(posicao) + '</span><span class="alt-texto">' + u.linha(q.alternativas[original]) + situacao + '</span></label>';
    }).join('');
    const favorita = Boolean(GCM.estado.get().favoritos.questoes[q.id]);
    let correcao = '';
    if (revelar) {
      const acertou = item.marcada === q.correta;
      correcao = '<div class="comentario ' + (acertou ? 'ok' : 'nao') + '"><strong>' +
        (acertou ? 'Resposta correta!' : item.marcada < 0 ? 'Não respondida.' : 'Resposta incorreta.') +
        '</strong><p>' + u.linha(q.comentario) + '</p>' + (q.aviso ? '<p class="aviso">⚠ ' + u.linha(q.aviso) + '</p>' : '') + '</div>';
    }
    return '<article class="questao" data-id="' + q.id + '">' +
      '<header><span class="etiqueta">' + u.escapar(u.materia(q.materia).curto) + '</span>' +
      '<span class="etiqueta etiqueta-' + q.origem + '">' + u.escapar(q.fonte) + '</span>' +
      (opcoes.favorito ? '<button type="button" class="favoritar" data-favoritar="' + q.id + '" aria-pressed="' + favorita + '" title="Favoritar questão">★</button>' : '') +
      '</header>' + htmlTexto(q, opcoes.textoAberto) +
      '<fieldset><legend>' + (opcoes.numero ? '<span class="numero">' + opcoes.numero + '.</span> ' : '') + u.linha(q.enunciado) + '</legend>' + alternativas + '</fieldset>' + correcao + '</article>';
  }

  /* Prática com correção imediata, uma questão por vez. */
  function praticar(el, questoes, opcoes) {
    const fila = [];
    agrupar(opcoes.embaralhar ? u.embaralhar(questoes) : questoes).forEach(function (g) {
      g.forEach(function (q) { fila.push(criarItem(q)); });
    });
    let pos = 0;
    let acertos = 0;
    let respondidas = 0;

    function desenhar() {
      if (!fila.length) {
        el.innerHTML = '<p class="vazio">' + u.escapar(opcoes.vazio || 'Nenhuma questão com esse filtro.') + '</p>';
        return;
      }
      if (pos >= fila.length) {
        el.innerHTML = '<div class="cartao centro"><h2>Fim da lista</h2><p class="grande">' + acertos + ' de ' + respondidas + ' acertos (' + u.percentual(acertos, respondidas) + '%)</p>' +
          '<button type="button" class="botao" data-acao="recomecar">Recomeçar</button> <a class="botao secundario" href="#/revisao">Revisar erros</a></div>';
        return;
      }
      const item = fila[pos];
      const respondida = item.marcada >= 0;
      el.innerHTML = '<div class="progresso-lista"><span>Questão ' + (pos + 1) + ' de ' + fila.length + '</span><span>Acertos: ' + acertos + '/' + respondidas + '</span></div>' +
        u.barra(pos + (respondida ? 1 : 0), fila.length, 'Andamento da lista') +
        htmlQuestao(item, { revelar: respondida, favorito: true, textoAberto: true }) +
        '<div class="acoes"><button type="button" class="botao secundario" data-acao="anterior"' + (pos ? '' : ' disabled') + '>Anterior</button>' +
        '<button type="button" class="botao" data-acao="proxima">' + (respondida ? 'Próxima' : 'Pular') + '</button></div>' +
        '<p class="dica">Atalhos: teclas A–E respondem; ← e → navegam.</p>';
    }

    function responder(original) {
      const item = fila[pos];
      if (!item || item.marcada >= 0) return;
      item.marcada = original;
      const acertou = original === questao(item.id).correta;
      respondidas++;
      if (acertou) acertos++;
      GCM.estado.registrarResposta(item.id, acertou);
      desenhar();
      const caixa = el.querySelector('.comentario');
      if (caixa) { caixa.tabIndex = -1; caixa.focus({ preventScroll: true }); caixa.scrollIntoView({ block: 'nearest' }); }
    }

    function mover(delta) {
      const novo = pos + delta;
      if (novo < 0 || novo > fila.length) return;
      pos = novo;
      desenhar();
      el.scrollIntoView({ block: 'start' });
    }

    el.addEventListener('click', function (e) {
      const acao = e.target.closest('[data-acao]');
      const fav = e.target.closest('[data-favoritar]');
      if (fav) fav.setAttribute('aria-pressed', GCM.estado.alternar(GCM.estado.get().favoritos.questoes, fav.dataset.favoritar));
      /* Clique numa alternativa confirma. Cliques sintéticos (setas no teclado, detail 0) só movem a seleção. */
      const alt = e.target.closest('label.alternativa');
      if (alt && (e.target.tagName !== 'INPUT' || e.detail > 0)) {
        e.preventDefault();
        responder(Number(alt.querySelector('input').value));
      }
      if (!acao) return;
      if (acao.dataset.acao === 'anterior') mover(-1);
      if (acao.dataset.acao === 'proxima') mover(1);
      if (acao.dataset.acao === 'recomecar') {
        pos = 0; acertos = 0; respondidas = 0;
        fila.forEach(function (i) { i.marcada = -1; });
        desenhar();
      }
    });

    el.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.type === 'radio') { e.preventDefault(); responder(Number(e.target.value)); }
    });

    function tecla(e) {
      if (!fila[pos] || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || document.querySelector('dialog[open]')) return;
      const letra = LETRAS.indexOf(e.key.toUpperCase());
      if (e.key.length === 1 && letra >= 0 && letra < fila[pos].ordem.length) responder(fila[pos].ordem[letra]);
      else if (e.key === 'ArrowRight') mover(1);
      else if (e.key === 'ArrowLeft') mover(-1);
    }
    document.addEventListener('keydown', tecla);
    desenhar();
    return function () { document.removeEventListener('keydown', tecla); };
  }

  GCM.quiz = {
    questao: questao, filtrar: filtrar, criarItem: criarItem, montarOficial: montarOficial, montarLivre: montarLivre,
    corrigir: corrigir, htmlQuestao: htmlQuestao, praticar: praticar
  };
}(window.GCM));
