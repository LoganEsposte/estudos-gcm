/**
 * Confere os dados do site: node tools/validar-dados.mjs
 * Carrega os mesmos arquivos que o index.html, na mesma ordem.
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const SITE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(SITE, 'index.html'), 'utf8');
const referencias = [...html.matchAll(/(?:src|href)="((?:css|js)\/[^"]+)"/g)].map((m) => m[1]);

const erros = [];
const exigir = (condicao, mensagem) => { if (!condicao) erros.push(mensagem); };

referencias.forEach((r) => exigir(existsSync(join(SITE, r)), `arquivo ausente: ${r}`));

const contexto = vm.createContext({});
contexto.window = contexto;
for (const r of referencias.filter((x) => x === 'js/core/namespace.js' || x.startsWith('js/dados/'))) {
  vm.runInContext(readFileSync(join(SITE, r), 'utf8'), contexto, { filename: r });
}
const { dados } = contexto.GCM;
const materias = new Set(dados.materias.map((m) => m.id));

function unicos(lista, nome) {
  const vistos = new Set();
  lista.forEach((x) => { exigir(!vistos.has(x.id), `${nome}: ID repetido ${x.id}`); vistos.add(x.id); });
}
unicos(dados.questoes, 'questões');
unicos(dados.guia, 'guia');
unicos(dados.flashcards, 'flashcards');

for (const q of dados.questoes) {
  exigir(materias.has(q.materia), `${q.id}: matéria inexistente "${q.materia}"`);
  exigir(q.enunciado && q.comentario, `${q.id}: enunciado ou comentário vazio`);
  exigir(q.alternativas.length >= 4 && q.alternativas.length <= 5, `${q.id}: ${q.alternativas.length} alternativas`);
  exigir(q.alternativas.every(Boolean), `${q.id}: alternativa vazia`);
  exigir(new Set(q.alternativas).size === q.alternativas.length, `${q.id}: alternativas repetidas`);
  exigir(q.correta >= 0 && q.correta < q.alternativas.length, `${q.id}: gabarito inválido`);
  exigir(!q.textoId || dados.textos[q.textoId], `${q.id}: texto inexistente ${q.textoId}`);
}

exigir(dados.questoes.filter((q) => q.origem === 'simulado').length === 100, 'o simulado deveria ter 100 questões');

for (const d of dados.edital.prova) {
  const banco = dados.questoes.filter((q) => d.materias.includes(q.materia)).length;
  exigir(banco >= d.questoes, `${d.nome}: banco com ${banco}, o simulado oficial pede ${d.questoes}`);
}

for (const t of dados.guia) {
  exigir(materias.has(t.materia) || t.materia === 'resumo', `${t.id}: matéria inexistente`);
  exigir(t.corpo.trim(), `${t.id}: tópico vazio`);
  for (const [, id] of t.corpo.matchAll(/\{\{c:([\w-]+)\}\}/g)) exigir(dados.correcoes[id], `${t.id}: correção inexistente ${id}`);
}
dados.flashcards.forEach((c) => exigir(materias.has(c.materia) || c.materia === 'concurso', `${c.id}: matéria inexistente`));

if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}
const contar = (campo) => dados.questoes.reduce((s, q) => ({ ...s, [q[campo]]: (s[q[campo]] || 0) + 1 }), {});
console.log('OK');
console.log('questões:', dados.questoes.length, contar('origem'));
console.log('por matéria:', contar('materia'));
console.log('tópicos:', dados.guia.length, '| flashcards:', dados.flashcards.length, '| correções:', Object.keys(dados.correcoes).length);
