/* Busca em guia e questões, sem diferenciar acentos nem maiúsculas. */
(function (GCM) {
  'use strict';
  const u = GCM.util;
  let base = null;

  function indexar() {
    const topicos = GCM.dados.guia.map(function (t) {
      const texto = u.textoPuro(t.titulo + '. ' + t.corpo);
      return { tipo: 'topico', id: t.id, materia: t.materia, titulo: t.titulo, texto: texto };
    });
    const questoes = GCM.dados.questoes.map(function (q) {
      const texto = u.textoPuro([q.enunciado].concat(q.alternativas, q.comentario).join(' '));
      return { tipo: 'questao', id: q.id, materia: q.materia, titulo: q.fonte + ', questão ' + q.numero, texto: texto };
    });
    return topicos.concat(questoes).map(function (d) {
      d.chave = normalizar(d.titulo + ' ' + d.texto);
      return d;
    });
  }

  /* Normaliza caractere a caractere para manter as posições do texto original. */
  function normalizar(texto) {
    let saida = '';
    for (let i = 0; i < texto.length; i++) saida += u.semAcento(texto[i]).charAt(0) || ' ';
    return saida;
  }

  function trecho(texto, termos) {
    const chave = normalizar(texto);
    let inicio = -1;
    termos.some(function (t) { inicio = chave.indexOf(t); return inicio >= 0; });
    const de = Math.max(0, inicio - 60);
    const parte = texto.slice(de, de + 200);
    const parteChave = chave.slice(de, de + 200);
    const marcas = [];
    termos.forEach(function (t) {
      for (let i = parteChave.indexOf(t); i >= 0; i = parteChave.indexOf(t, i + t.length)) marcas.push([i, i + t.length]);
    });
    marcas.sort(function (a, b) { return a[0] - b[0]; });
    let html = '';
    let cursor = 0;
    marcas.forEach(function (m) {
      if (m[0] < cursor) return;
      html += u.escapar(parte.slice(cursor, m[0])) + '<mark>' + u.escapar(parte.slice(m[0], m[1])) + '</mark>';
      cursor = m[1];
    });
    html += u.escapar(parte.slice(cursor));
    return (de ? '…' : '') + html + (de + 200 < texto.length ? '…' : '');
  }

  GCM.busca = function (consulta) {
    const termos = normalizar(consulta).split(/\s+/).filter(function (t) { return t.length > 1; });
    if (!termos.length) return [];
    if (!base) base = indexar();
    return base.filter(function (d) {
      return termos.every(function (t) { return d.chave.indexOf(t) >= 0; });
    }).map(function (d) {
      return { tipo: d.tipo, id: d.id, materia: d.materia, titulo: d.titulo, trecho: trecho(d.texto, termos) };
    });
  };
}(window.GCM));
