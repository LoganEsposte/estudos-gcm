/* Namespace único da aplicação. Carregado antes de todos os outros scripts. */
(function (global) {
  'use strict';

  const GCM = global.GCM || (global.GCM = {});
  GCM.views = {};
  GCM.dados = { questoes: [], textos: {}, guia: [], correcoes: {}, flashcards: [] };

  const LETRAS = 'ABCDE';

  /**
   * Registra um lote de questões no banco.
   * @param {{prefixo:string, origem:'simulado'|'prova'|'extra', fonte?:string}} lote
   * @param {Array<{n:number, m:string, e:string, a:string[], g:string, c:string, t?:string, aviso?:string}>} lista
   */
  GCM.registrarQuestoes = function (lote, lista) {
    lista.forEach(function (q) {
      GCM.dados.questoes.push({
        id: lote.prefixo + '-' + String(q.n).padStart(3, '0'),
        numero: q.n,
        materia: q.m,
        origem: lote.origem,
        fonte: lote.fonte || '',
        textoId: q.t || '',
        enunciado: q.e,
        alternativas: q.a,
        correta: LETRAS.indexOf(q.g),
        comentario: q.c,
        aviso: q.aviso || ''
      });
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
