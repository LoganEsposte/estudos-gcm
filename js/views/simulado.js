(function (GCM) {
  'use strict';
  const u = GCM.util;
  let resultado = null; /* último simulado finalizado nesta visita */

  function totalOficial() {
    return GCM.dados.edital.prova.reduce(function (s, d) { return s + d.questoes; }, 0);
  }

  function configurar(el) {
    el.innerHTML = '<h1>Simulado</h1>' +
      '<form class="cartao" data-modo="oficial"><h2>Modo oficial</h2><p>' + totalOficial() + ' questões, na proporção e com os pesos do edital. O sorteio prioriza o que você ainda não respondeu ou errou.</p>' +
      '<label>Tempo (minutos)<input type="number" name="minutos" min="10" max="600" value="240" required></label>' +
      '<p class="suave">No dia, são ' + GCM.dados.edital.duracaoMin / 60 + ' horas para a objetiva <em>e</em> a redação. O padrão de 240 minutos reserva 1 hora para a redação.</p>' +
      '<button class="botao">Começar simulado oficial</button></form>' +
      '<form class="cartao" data-modo="livre"><h2>Modo livre</h2><fieldset class="caixas"><legend>Matérias</legend>' +
      GCM.dados.materias.map(function (m) { return '<label class="marcar"><input type="checkbox" name="materia" value="' + m.id + '" checked> ' + u.escapar(m.nome) + '</label>'; }).join('') +
      '</fieldset><div class="filtros"><label>Questões<input type="number" name="quantidade" min="1" max="' + GCM.dados.questoes.length + '" value="20" required></label>' +
      '<label>Tempo (minutos)<input type="number" name="minutos" min="1" max="600" value="60" required></label></div>' +
      '<p class="erro" role="alert"></p><button class="botao">Começar simulado livre</button></form>';

    el.addEventListener('submit', function (e) {
      e.preventDefault();
      const form = e.target;
      const modo = form.dataset.modo;
      let itens;
      if (modo === 'oficial') {
        itens = GCM.quiz.montarOficial();
      } else {
        const materias = Array.from(form.querySelectorAll('[name="materia"]:checked')).map(function (c) { return c.value; });
        if (!materias.length) { form.querySelector('.erro').textContent = 'Escolha ao menos uma matéria.'; return; }
        itens = GCM.quiz.montarLivre(materias, Number(form.quantidade.value));
      }
      const agora = Date.now();
      resultado = null;
      GCM.estado.get().andamento = { modo: modo, inicio: agora, fim: agora + Number(form.minutos.value) * 60000, atual: 0, itens: itens };
      GCM.estado.salvar();
      GCM.router.atualizar();
    });
  }

  function finalizar() {
    const estado = GCM.estado.get();
    const a = estado.andamento;
    if (!a) return;
    const res = GCM.quiz.corrigir(a.itens, a.modo === 'oficial');
    const tempo = Math.round((Math.min(Date.now(), a.fim) - a.inicio) / 1000);
    a.itens.forEach(function (item) {
      if (item.marcada >= 0) GCM.estado.registrarResposta(item.id, item.marcada === GCM.quiz.questao(item.id).correta);
    });
    estado.simulados.push({ data: u.hoje(), modo: a.modo, nota: res.nota, maximo: res.maximo, acertos: res.acertos, total: res.total, aprovado: res.aprovado, tempo: tempo });
    estado.simulados = estado.simulados.slice(-50);
    resultado = { modo: a.modo, itens: a.itens, res: res, tempo: tempo };
    estado.andamento = null;
    GCM.estado.salvar();
    GCM.router.atualizar();
  }

  function executar(el) {
    const a = GCM.estado.get().andamento;
    a.atual = Math.min(Math.max(a.atual, 0), a.itens.length - 1);

    el.innerHTML = '<div class="barra-simulado"><div><span class="suave">Tempo restante</span><strong class="relogio" role="timer"></strong></div>' +
      '<span class="respondidas" aria-live="polite"></span><button type="button" class="botao" data-acao="entregar">Entregar</button></div>' +
      '<div class="confirmar cartao" hidden><p></p><div class="acoes"><button type="button" class="botao" data-acao="confirmar">Entregar agora</button><button type="button" class="botao secundario" data-acao="voltar">Continuar fazendo</button><button type="button" class="botao perigo" data-acao="descartar">Descartar simulado</button></div></div>' +
      '<div class="area"></div><div class="acoes"><button type="button" class="botao secundario" data-acao="anterior">Anterior</button><button type="button" class="botao secundario" data-acao="proxima">Próxima</button></div>' +
      '<nav class="mapa" aria-label="Mapa de questões"></nav>';

    const area = el.querySelector('.area');
    const confirmar = el.querySelector('.confirmar');

    function mapa() {
      const feitas = a.itens.filter(function (i) { return i.marcada >= 0; }).length;
      el.querySelector('.respondidas').textContent = feitas + '/' + a.itens.length + ' respondidas';
      el.querySelector('.mapa').innerHTML = a.itens.map(function (item, n) {
        return '<button type="button" data-ir="' + n + '" class="' + (item.marcada >= 0 ? 'feita' : '') + '"' + (n === a.atual ? ' aria-current="true"' : '') +
          ' aria-label="Questão ' + (n + 1) + (item.marcada >= 0 ? ', respondida' : ', em branco') + '">' + (n + 1) + '</button>';
      }).join('');
    }

    function desenhar() {
      area.innerHTML = GCM.quiz.htmlQuestao(a.itens[a.atual], { numero: a.atual + 1, revelar: false, favorito: true, textoAberto: true });
      el.querySelector('[data-acao="anterior"]').disabled = a.atual === 0;
      el.querySelector('[data-acao="proxima"]').disabled = a.atual === a.itens.length - 1;
      mapa();
    }

    function ir(n) {
      if (n < 0 || n >= a.itens.length) return;
      a.atual = n;
      GCM.estado.salvar();
      desenhar();
      el.scrollIntoView({ block: 'start' });
    }

    function marcar(original) {
      a.itens[a.atual].marcada = original;
      GCM.estado.salvar();
      mapa();
    }

    function tique() {
      const resta = (a.fim - Date.now()) / 1000;
      const r = el.querySelector('.relogio');
      r.textContent = u.relogio(resta);
      r.classList.toggle('acabando', resta < 600);
      if (resta <= 0) finalizar();
    }

    area.addEventListener('change', function (e) {
      if (e.target.type === 'radio') marcar(Number(e.target.value));
    });

    el.addEventListener('click', function (e) {
      const fav = e.target.closest('[data-favoritar]');
      if (fav) fav.setAttribute('aria-pressed', GCM.estado.alternar(GCM.estado.get().favoritos.questoes, fav.dataset.favoritar));
      const salto = e.target.closest('[data-ir]');
      if (salto) ir(Number(salto.dataset.ir));
      const b = e.target.closest('[data-acao]');
      if (!b) return;
      const acao = b.dataset.acao;
      if (acao === 'anterior') ir(a.atual - 1);
      if (acao === 'proxima') ir(a.atual + 1);
      if (acao === 'entregar') {
        const brancas = a.itens.filter(function (i) { return i.marcada < 0; }).length;
        confirmar.querySelector('p').textContent = brancas ? 'Ainda há ' + brancas + ' questões em branco. Entregar mesmo assim?' : 'Todas respondidas. Entregar o simulado?';
        confirmar.hidden = false;
        confirmar.scrollIntoView({ block: 'nearest' });
        confirmar.querySelector('button').focus();
      }
      if (acao === 'voltar') confirmar.hidden = true;
      if (acao === 'confirmar') finalizar();
      if (acao === 'descartar') {
        GCM.estado.get().andamento = null;
        GCM.estado.salvar();
        GCM.router.atualizar();
      }
    });

    function tecla(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || document.querySelector('dialog[open]')) return;
      const letra = 'ABCDE'.indexOf(e.key.toUpperCase());
      const item = a.itens[a.atual];
      if (e.key.length === 1 && letra >= 0 && letra < item.ordem.length) { marcar(item.ordem[letra]); desenhar(); }
      else if (e.key === 'ArrowRight') ir(a.atual + 1);
      else if (e.key === 'ArrowLeft') ir(a.atual - 1);
    }

    document.addEventListener('keydown', tecla);
    desenhar();
    const intervalo = window.setInterval(tique, 1000);
    const limpar = function () {
      window.clearInterval(intervalo);
      document.removeEventListener('keydown', tecla);
    };
    /* Adiado: se o tempo já acabou, finalizar() só pode rodar depois que a tela existir. */
    const primeiro = window.setTimeout(tique, 0);
    return function () { window.clearTimeout(primeiro); limpar(); };
  }

  function mostrarResultado(el) {
    const r = resultado.res;
    const oficial = resultado.modo === 'oficial';
    const veredito = !oficial ? '' : r.aprovado
      ? '<p class="veredito ok">Atingiu os cortes da prova objetiva</p>'
      : '<p class="veredito nao">Não atingiu os cortes da prova objetiva</p>';
    el.innerHTML = '<h1>Resultado</h1><div class="cartao centro">' + veredito + '<p class="grande">' + r.nota + ' de ' + r.maximo + ' pontos</p>' +
      '<p>' + r.acertos + ' de ' + r.total + ' acertos (' + u.percentual(r.acertos, r.total) + '%) · tempo usado: ' + u.relogio(resultado.tempo) + '</p>' +
      (oficial ? '<p class="suave">Corte: ' + GCM.dados.edital.notaMinima + ' pontos no total e o mínimo de cada disciplina. Aprovação na objetiva não garante classificação.</p>' : '') + '</div>' +
      '<div class="cartao"><div class="rolagem"><table><thead><tr><th scope="col">Disciplina</th><th scope="col">Acertos</th><th scope="col">Pontos</th>' + (oficial ? '<th scope="col">Mínimo</th>' : '') + '</tr></thead><tbody>' +
      r.disciplinas.map(function (d) {
        return '<tr><td>' + u.escapar(d.nome) + '</td><td>' + d.acertos + '/' + d.total + '</td><td>' + d.pontos + '/' + d.maximo + '</td>' +
          (oficial ? '<td class="' + (d.atingiu ? 'ok' : 'nao') + '">' + (d.atingiu ? '✓ ' : '✗ ') + d.minimo + '</td>' : '') + '</tr>';
      }).join('') + '</tbody></table></div></div>' +
      '<div class="acoes"><button type="button" class="botao" data-acao="novo">Novo simulado</button><a class="botao secundario" href="#/revisao">Revisar erros</a></div>' +
      '<h2>Correção</h2><label class="marcar"><input type="checkbox" class="so-erros"> Mostrar só erradas e em branco</label><div class="correcao"></div>';

    const lista = el.querySelector('.correcao');
    function corrigir(soErros) {
      lista.innerHTML = resultado.itens.map(function (item, n) {
        if (soErros && item.marcada === GCM.quiz.questao(item.id).correta) return '';
        return GCM.quiz.htmlQuestao(item, { numero: n + 1, revelar: true, favorito: true });
      }).join('') || '<p class="vazio">Nenhum erro. Excelente!</p>';
    }
    el.querySelector('.so-erros').addEventListener('change', function (e) { corrigir(e.target.checked); });
    el.addEventListener('click', function (e) {
      const fav = e.target.closest('[data-favoritar]');
      if (fav) fav.setAttribute('aria-pressed', GCM.estado.alternar(GCM.estado.get().favoritos.questoes, fav.dataset.favoritar));
      if (e.target.closest('[data-acao="novo"]')) { resultado = null; GCM.router.atualizar(); }
    });
    corrigir(false);
  }

  function render(el) {
    const estado = GCM.estado.get();
    const a = estado.andamento;
    if (a && !a.itens.every(function (i) { return GCM.quiz.questao(i.id); })) {
      estado.andamento = null; /* o banco de questões mudou */
      GCM.estado.salvar();
    }
    if (estado.andamento) return executar(el);
    if (resultado) mostrarResultado(el); else configurar(el);
  }

  GCM.views.simulado = { titulo: 'Simulado', render: render };
}(window.GCM));
