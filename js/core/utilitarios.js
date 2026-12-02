(function (GCM) {
  'use strict';

  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, function (c) { return ESCAPES[c]; });
  }

  function selo(id) {
    const c = GCM.dados.correcoes[id];
    if (!c) return '';
    const rotulos = { corrigido: 'corrigido', acrescentado: 'acrescentado', conferir: 'conferir' };
    return '<button type="button" class="selo selo-' + escapar(c.status) + '" data-correcao="' + escapar(id) + '">' + (rotulos[c.status] || 'nota') + '</button>';
  }

  /* Markdown mínimo: escapa tudo antes e só então aplica a formatação. */
  function linha(texto) {
    return escapar(texto)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(?!\s)([^*]+?)\*/g, '<em>$1</em>')
      .replace(/\{\{c:([\w-]+)\}\}/g, function (_, id) { return selo(id); });
  }

  function tabela(linhas) {
    const celulas = function (l) { return l.trim().replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); }); };
    const cabeca = celulas(linhas[0]);
    const corpo = linhas.slice(2).map(celulas);
    return '<div class="rolagem"><table><thead><tr>' +
      cabeca.map(function (c) { return '<th scope="col">' + linha(c) + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
      corpo.map(function (l) { return '<tr>' + l.map(function (c) { return '<td>' + linha(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
  }

  function markdown(texto) {
    const linhas = texto.split('\n');
    const pilha = []; /* listas abertas: {recuo, tag} */
    let html = '';

    function fecharAte(recuo) {
      while (pilha.length && pilha[pilha.length - 1].recuo > recuo) {
        html += '</li></' + pilha.pop().tag + '>';
      }
    }

    for (let i = 0; i < linhas.length; i++) {
      const atual = linhas[i];
      const item = atual.match(/^(\s*)(\*|-|\d+\.)\s+(.*)$/);
      if (item) {
        const recuo = item[1].length;
        const tag = /\d/.test(item[2]) ? 'ol' : 'ul';
        fecharAte(recuo);
        let topo = pilha[pilha.length - 1];
        if (topo && topo.recuo === recuo && topo.tag !== tag) {
          html += '</li></' + pilha.pop().tag + '>';
          topo = pilha[pilha.length - 1];
        }
        if (topo && topo.recuo === recuo) {
          html += '</li><li>';
        } else {
          const inicio = tag === 'ol' && item[2] !== '1.' ? ' start="' + parseInt(item[2], 10) + '"' : '';
          html += '<' + tag + inicio + '><li>';
          pilha.push({ recuo: recuo, tag: tag });
        }
        html += linha(item[3]);
        continue;
      }
      fecharAte(-1);
      if (!atual.trim()) continue;
      if (atual.charAt(0) === '|') {
        const bloco = [];
        while (i < linhas.length && linhas[i].charAt(0) === '|') bloco.push(linhas[i++]);
        i--;
        html += tabela(bloco);
        continue;
      }
      const titulo = atual.match(/^#{1,6}\s+(.*)$/);
      html += titulo ? '<h3>' + linha(titulo[1]) + '</h3>' : '<p>' + linha(atual) + '</p>';
    }
    fecharAte(-1);
    return html;
  }

  function semAcento(texto) {
    return String(texto).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  /* Texto sem marcação, para busca e trechos. */
  function textoPuro(texto) {
    return String(texto).replace(/\{\{c:[\w-]+\}\}/g, '').replace(/^\s*(\*|-|\d+\.)\s+/gm, '').replace(/[*#|]/g, '').replace(/\s+/g, ' ').trim();
  }

  function embaralhar(lista) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = copia[i]; copia[i] = copia[j]; copia[j] = t;
    }
    return copia;
  }

  /* Datas no formato AAAA-MM-DD, tratadas no fuso local. */
  function data(iso) {
    const p = iso.split('-').map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }

  function diasAte(iso) {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    return Math.round((data(iso) - hoje) / 86400000);
  }

  function formatarData(iso) {
    return data(iso).toLocaleDateString('pt-BR');
  }

  function hoje() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function relogio(segundos) {
    const s = Math.max(0, Math.round(segundos));
    const h = Math.floor(s / 3600);
    return (h ? h + ':' : '') + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function percentual(parte, todo) {
    return todo ? Math.round((parte / todo) * 100) : 0;
  }

  function barra(parte, todo, rotulo) {
    const p = percentual(parte, todo);
    return '<div class="barra" role="progressbar" aria-label="' + escapar(rotulo) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><span style="width:' + p + '%"></span></div>';
  }

  function materia(id) {
    return GCM.dados.materias.find(function (m) { return m.id === id; }) || { id: id, nome: 'Revisão rápida', curto: 'Revisão' };
  }

  function opcoesMateria(selecionada) {
    return '<option value="">Todas as matérias</option>' + GCM.dados.materias.map(function (m) {
      return '<option value="' + m.id + '"' + (m.id === selecionada ? ' selected' : '') + '>' + escapar(m.nome) + '</option>';
    }).join('');
  }

  GCM.util = {
    escapar: escapar, linha: linha, markdown: markdown, semAcento: semAcento, textoPuro: textoPuro,
    embaralhar: embaralhar, diasAte: diasAte, formatarData: formatarData, hoje: hoje, relogio: relogio,
    percentual: percentual, barra: barra, materia: materia, opcoesMateria: opcoesMateria
  };
}(window.GCM));
