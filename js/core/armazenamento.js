/* Progresso salvo no navegador. Funciona (sem persistir) se o localStorage estiver indisponível. */
(function (GCM) {
  'use strict';

  const CHAVE = 'gcm-angra:progresso';
  const VERSAO = 1;

  function vazio() {
    return { versao: VERSAO, estudados: {}, favoritos: { topicos: {}, questoes: {} }, respostas: {}, simulados: [], flashcards: {}, andamento: null, ultimo: null, tema: '' };
  }

  function objeto(v) {
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  }

  /* Reconstrói o estado só com campos conhecidos e do tipo esperado. */
  function normalizar(bruto) {
    const b = objeto(bruto);
    if (b.versao !== VERSAO) throw new Error('Arquivo de progresso inválido ou de outra versão.');
    const s = vazio();
    Object.keys(objeto(b.estudados)).forEach(function (k) { if (b.estudados[k]) s.estudados[k] = true; });
    ['topicos', 'questoes'].forEach(function (t) {
      const origem = objeto(objeto(b.favoritos)[t]);
      Object.keys(origem).forEach(function (k) { if (origem[k]) s.favoritos[t][k] = true; });
    });
    Object.keys(objeto(b.respostas)).forEach(function (k) {
      const r = objeto(b.respostas[k]);
      s.respostas[k] = { acertos: Number(r.acertos) || 0, erros: Number(r.erros) || 0, ultima: Boolean(r.ultima) };
    });
    s.simulados = (Array.isArray(b.simulados) ? b.simulados : []).filter(function (x) {
      return x && typeof x.data === 'string' && Number.isFinite(x.nota) && Number.isFinite(x.maximo);
    }).map(function (x) {
      return { data: x.data, modo: x.modo === 'oficial' ? 'oficial' : 'livre', nota: x.nota, maximo: x.maximo, acertos: Number(x.acertos) || 0, total: Number(x.total) || 0, aprovado: Boolean(x.aprovado), tempo: Number(x.tempo) || 0 };
    }).slice(-50);
    Object.keys(objeto(b.flashcards)).forEach(function (k) {
      if (b.flashcards[k] === 'sei' || b.flashcards[k] === 'revisar') s.flashcards[k] = b.flashcards[k];
    });
    const a = b.andamento;
    if (a && Array.isArray(a.itens) && a.itens.length && Number.isFinite(a.fim) && a.itens.every(function (i) { return i && typeof i.id === 'string' && Array.isArray(i.ordem); })) {
      s.andamento = { modo: a.modo === 'oficial' ? 'oficial' : 'livre', inicio: Number(a.inicio) || 0, fim: a.fim, atual: Number(a.atual) || 0, itens: a.itens };
    }
    if (b.ultimo && typeof b.ultimo.rota === 'string' && b.ultimo.rota.charAt(0) === '#') {
      s.ultimo = { rota: b.ultimo.rota, titulo: String(b.ultimo.titulo || '') };
    }
    if (b.tema === 'claro' || b.tema === 'escuro') s.tema = b.tema;
    return s;
  }

  function carregar() {
    try {
      const texto = window.localStorage.getItem(CHAVE);
      return texto ? normalizar(JSON.parse(texto)) : vazio();
    } catch (e) {
      return vazio();
    }
  }

  let estado = carregar();

  function salvar() {
    try {
      window.localStorage.setItem(CHAVE, JSON.stringify(estado));
      return true;
    } catch (e) {
      return false;
    }
  }

  /* Outra aba alterou o progresso: recarrega para não sobrescrever. */
  window.addEventListener('storage', function (e) {
    if (e.key === CHAVE) estado = carregar();
  });

  GCM.estado = {
    get: function () { return estado; },
    salvar: salvar,
    alternar: function (mapa, id) {
      if (mapa[id]) delete mapa[id]; else mapa[id] = true;
      salvar();
      return Boolean(mapa[id]);
    },
    registrarResposta: function (id, acertou) {
      const r = estado.respostas[id] || (estado.respostas[id] = { acertos: 0, erros: 0, ultima: false });
      if (acertou) r.acertos++; else r.erros++;
      r.ultima = acertou;
      salvar();
    },
    exportar: function () { return JSON.stringify(estado, null, 1); },
    importar: function (texto) {
      estado = normalizar(JSON.parse(texto));
      salvar();
    },
    apagar: function () {
      const tema = estado.tema;
      estado = vazio();
      estado.tema = tema;
      salvar();
    }
  };
}(window.GCM));
