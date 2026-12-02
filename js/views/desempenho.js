(function (GCM) {
  'use strict';
  const u = GCM.util;

  function render(el) {
    const estado = GCM.estado.get();
    let acertos = 0;
    let erros = 0;
    Object.keys(estado.respostas).forEach(function (id) { acertos += estado.respostas[id].acertos; erros += estado.respostas[id].erros; });
    const linhas = GCM.dados.materias.map(function (m) {
      const p = GCM.progressoMateria(m.id);
      return '<tr><th scope="row">' + u.escapar(m.nome) + '</th><td>' + p.respondidas + '/' + p.questoes + '</td><td>' +
        (p.respondidas ? u.percentual(p.certas, p.respondidas) + '%' + u.barra(p.certas, p.respondidas, 'Acerto em ' + m.nome) : '—') + '</td></tr>';
    }).join('');
    const historico = estado.simulados.slice().reverse().map(function (s) {
      return '<tr><td>' + u.formatarData(s.data) + '</td><td>' + (s.modo === 'oficial' ? 'Oficial' : 'Livre') + '</td><td>' + s.nota + '/' + s.maximo + '</td><td>' + u.relogio(s.tempo) + '</td><td>' +
        (s.modo !== 'oficial' ? '—' : s.aprovado ? '<span class="ok">✓ atingiu os cortes</span>' : '<span class="nao">✗ abaixo do corte</span>') + '</td></tr>';
    }).join('');

    el.innerHTML = '<h1>Desempenho</h1><div class="grade numeros">' +
      '<div class="cartao centro"><p class="grande">' + (acertos + erros) + '</p><p>respostas</p></div>' +
      '<div class="cartao centro"><p class="grande">' + u.percentual(acertos, acertos + erros) + '%</p><p>de acerto geral</p></div>' +
      '<div class="cartao centro"><p class="grande">' + estado.simulados.length + '</p><p>simulados</p></div></div>' +
      '<h2>Por matéria</h2><p class="suave">Considera a última resposta de cada questão.</p><div class="cartao rolagem"><table><thead><tr><th scope="col">Matéria</th><th scope="col">Respondidas</th><th scope="col">Acerto</th></tr></thead><tbody>' + linhas + '</tbody></table></div>' +
      '<h2>Simulados</h2><div class="cartao rolagem">' + (historico ? '<table><thead><tr><th scope="col">Data</th><th scope="col">Modo</th><th scope="col">Nota</th><th scope="col">Tempo</th><th scope="col">Situação</th></tr></thead><tbody>' + historico + '</tbody></table>' : '<p class="vazio">Nenhum simulado entregue ainda.</p>') + '</div>' +
      '<h2>Levar o progresso para outro aparelho</h2><div class="cartao"><p>O progresso fica salvo só neste navegador. Exporte aqui e importe no outro aparelho. A importação <strong>substitui</strong> o progresso atual.</p>' +
      '<div class="acoes"><button type="button" class="botao" data-acao="exportar">Baixar arquivo</button><button type="button" class="botao secundario" data-acao="copiar">Copiar como texto</button></div>' +
      '<label>Importar de arquivo<input type="file" accept=".json,application/json"></label>' +
      '<label>Ou cole o texto aqui<textarea rows="3" spellcheck="false"></textarea></label>' +
      '<div class="acoes"><button type="button" class="botao secundario" data-acao="importar">Importar texto</button></div>' +
      '<p class="mensagem" role="status"></p></div>' +
      '<h2>Recomeçar</h2><div class="cartao"><p>Apaga respostas, marcações e histórico deste navegador.</p><button type="button" class="botao perigo" data-acao="apagar">Apagar progresso</button></div>';

    const mensagem = el.querySelector('.mensagem');
    const texto = el.querySelector('textarea');
    let confirmaApagar = false;

    function importar(conteudo) {
      try {
        GCM.estado.importar(conteudo);
      } catch (e) {
        mensagem.textContent = 'Não foi possível importar: o conteúdo não é um progresso válido.';
        return;
      }
      GCM.tema.aplicar();
      GCM.router.atualizar();
      GCM.avisar('Progresso importado.');
    }

    el.querySelector('input[type="file"]').addEventListener('change', function (e) {
      const arquivo = e.target.files[0];
      if (!arquivo) return;
      if (arquivo.size > 2000000) { mensagem.textContent = 'Arquivo grande demais para ser um progresso.'; return; }
      arquivo.text().then(importar);
    });

    el.addEventListener('click', function (e) {
      const b = e.target.closest('[data-acao]');
      if (!b) return;
      const acao = b.dataset.acao;
      if (acao === 'exportar') {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([GCM.estado.exportar()], { type: 'application/json' }));
        link.download = 'progresso-gcm-' + u.hoje() + '.json';
        link.click();
        window.setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
        mensagem.textContent = 'Arquivo gerado.';
      }
      if (acao === 'copiar') {
        texto.value = GCM.estado.exportar();
        texto.select();
        const falhou = function () { mensagem.textContent = 'Texto selecionado abaixo: copie manualmente.'; };
        if (navigator.clipboard) navigator.clipboard.writeText(texto.value).then(function () { mensagem.textContent = 'Copiado.'; }, falhou);
        else falhou();
      }
      if (acao === 'importar') {
        if (texto.value.trim()) importar(texto.value);
        else mensagem.textContent = 'Cole o texto exportado antes de importar.';
      }
      if (acao === 'apagar') {
        if (!confirmaApagar) { confirmaApagar = true; b.textContent = 'Toque de novo para confirmar'; return; }
        GCM.estado.apagar();
        GCM.router.atualizar();
        GCM.avisar('Progresso apagado.');
      }
    });
  }

  GCM.views.desempenho = { titulo: 'Desempenho', render: render };
}(window.GCM));
