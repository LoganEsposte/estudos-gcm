(function (GCM) {
  'use strict';
  const u = GCM.util;

  function render(el, rota) {
    const materia = rota.params.materia || '';
    const pendentes = rota.params.pendentes === '1';
    const baralho = GCM.dados.flashcards.filter(function (c) {
      return (!materia || c.materia === materia) && (!pendentes || GCM.estado.get().flashcards[c.id] !== 'sei');
    });
    const fila = u.embaralhar(baralho);
    let pos = 0;
    let virado = false;

    el.innerHTML = '<h1>Flashcards</h1><form class="filtros cartao"><label>Baralho<select name="materia">' + u.opcoesMateria(materia) +
      '<option value="concurso"' + (materia === 'concurso' ? ' selected' : '') + '>Sobre o concurso</option></select></label>' +
      '<label class="marcar"><input type="checkbox" name="pendentes"' + (pendentes ? ' checked' : '') + '> Só os que ainda não sei</label></form><div class="mesa"></div>';

    const form = el.querySelector('form');
    const mesa = el.querySelector('.mesa');
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('change', function () {
      const p = new URLSearchParams();
      if (form.materia.value) p.set('materia', form.materia.value);
      if (form.pendentes.checked) p.set('pendentes', '1');
      GCM.router.ir('#/flashcards' + (p.toString() ? '?' + p : ''));
    });

    function desenhar(focar) {
      const marcados = GCM.estado.get().flashcards;
      const sabidos = baralho.filter(function (c) { return marcados[c.id] === 'sei'; }).length;
      if (!fila.length) { mesa.innerHTML = '<p class="vazio">Nenhum cartão neste filtro.</p>'; return; }
      if (pos >= fila.length) {
        mesa.innerHTML = '<div class="cartao centro"><h2>Rodada concluída</h2><p>Você sabe ' + sabidos + ' de ' + baralho.length + ' cartões deste filtro.</p><button type="button" class="botao" data-acao="reiniciar">Nova rodada</button></div>';
        return;
      }
      const c = fila[pos];
      const nome = c.materia === 'concurso' ? 'Concurso' : u.materia(c.materia).curto;
      mesa.innerHTML = '<p class="progresso-lista"><span>Cartão ' + (pos + 1) + ' de ' + fila.length + '</span><span>Sei: ' + sabidos + '/' + baralho.length + '</span></p>' +
        '<button type="button" class="flashcard' + (virado ? ' virado' : '') + '" data-acao="virar" aria-live="polite">' +
        '<span class="etiqueta">' + u.escapar(nome) + ' · ' + (virado ? 'resposta' : 'pergunta') + '</span>' +
        '<span class="face">' + u.linha(virado ? c.verso : c.frente) + '</span><span class="suave">Toque para virar</span></button>' +
        '<div class="acoes"><button type="button" class="botao secundario" data-acao="revisar">↻ Revisar</button><button type="button" class="botao" data-acao="sei">✓ Sei</button></div>';
      if (focar) mesa.querySelector('.flashcard').focus({ preventScroll: true });
    }

    mesa.addEventListener('click', function (e) {
      const b = e.target.closest('[data-acao]');
      if (!b) return;
      const acao = b.dataset.acao;
      if (acao === 'virar') virado = !virado;
      if (acao === 'sei' || acao === 'revisar') {
        GCM.estado.get().flashcards[fila[pos].id] = acao;
        GCM.estado.salvar();
        pos++;
        virado = false;
      }
      if (acao === 'reiniciar') {
        if (pendentes) { GCM.router.atualizar(); return; }
        pos = 0; virado = false;
        fila.splice.apply(fila, [0, fila.length].concat(u.embaralhar(baralho)));
      }
      desenhar(true);
    });
    desenhar(false);
  }

  GCM.views.flashcards = { titulo: 'Flashcards', render: render };
}(window.GCM));
