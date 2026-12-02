/**
 * Converte o guia e o simulado (Markdown) em arquivos de dados do site,
 * aplicando as correções de correcoes.mjs, e gera o CORRECOES.md.
 *
 * Uso: node tools/converter.mjs [pasta-dos-originais]
 * Padrão: a pasta acima de site/. O site não precisa disso para funcionar;
 * só é necessário rodar se os originais ou as correções mudarem.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FONTES, CORRECOES_GUIA, NOTAS_EXTRAS, CORRECOES_SIMULADO } from './correcoes.mjs';

const SITE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGEM = resolve(process.argv[2] || join(SITE, '..'));
const ARQ_GUIA = 'guia_completo_de_estudos_gcm_angra_dos_reis_direito_e_conhecimentos_espec_ficos.md';
const ARQ_SIMULADO = 'simulado_100_quest_es_gcm_angra_dos_reis_direito_e_conhecimentos_espec_ficos.md';

const ler = (nome) => readFileSync(join(ORIGEM, nome), 'utf8').replace(/^﻿/, '').split(/\r?\n/);

function aplicarCorrecoes(linhas) {
  for (const c of CORRECOES_GUIA) {
    const i = linhas.findIndex((l) => l.startsWith(c.inicio));
    if (i < 0) throw new Error(`Correção "${c.id}": linha inicial não encontrada`);
    let j = i;
    if (c.fim) {
      j = linhas.findIndex((l, k) => k >= i && l.startsWith(c.fim));
      if (j < 0) throw new Error(`Correção "${c.id}": linha final não encontrada`);
    }
    linhas.splice(i, j - i + 1, ...c.novo.split('\n'));
  }
  return linhas;
}

function converterGuia(linhas) {
  const topicos = [];
  const contagem = {};
  let materia = '';
  let atual = null;

  const novoTopico = (mat, titulo) => {
    contagem[mat] = (contagem[mat] || 0) + 1;
    const m = titulo.match(/^(.*?)\s*\*\((.*)\)\*\s*$/);
    atual = {
      id: `${mat}-${contagem[mat]}`,
      materia: mat,
      titulo: (m ? m[1] : titulo).replace(/\*/g, ''),
      destaque: m ? m[2] : '',
      corpo: []
    };
    topicos.push(atual);
  };

  for (const linha of linhas) {
    let m;
    if (/^# BLOCO 1/.test(linha)) { materia = 'administrativo'; atual = null; }
    else if (/^# BLOCO 2/.test(linha)) { materia = 'constitucional'; atual = null; }
    else if (/^# BLOCO 3/.test(linha)) { materia = ''; atual = null; }
    else if (/^## PARTE III\b/.test(linha)) { materia = 'legislacao'; atual = null; }
    else if (/^## PARTE II\b/.test(linha)) { materia = 'penal'; atual = null; }
    else if (/^## PARTE I\b/.test(linha)) { materia = 'direitos-humanos'; atual = null; }
    else if (/^# RESUMO/.test(linha)) { materia = 'resumo'; novoTopico('resumo', 'Revisão rápida: pontos de ouro'); }
    else if ((m = linha.match(/^#{2,3} \d+\. (.*)$/)) && materia) { novoTopico(materia, m[1]); }
    else if (atual && linha.trim() !== '---') { atual.corpo.push(linha); }
  }

  return topicos.map((t) => ({ ...t, corpo: t.corpo.join('\n').trim() }));
}

function materiaDoSimulado(n) {
  if (n <= 20) return 'administrativo';
  if (n <= 40) return 'constitucional';
  if (n <= 55) return 'direitos-humanos';
  if (n <= 75) return 'penal';
  return 'legislacao';
}

function converterSimulado(linhas) {
  const questoes = new Map();
  let atual = null;
  let noGabarito = false;
  for (const linha of linhas) {
    let m;
    if (/^# GABARITO/.test(linha)) { noGabarito = true; continue; }
    if (noGabarito) {
      if ((m = linha.match(/^\* \*\*(\d+)\. ([A-E])\*\* — (.*)$/))) {
        const q = questoes.get(Number(m[1]));
        q.g = m[2];
        q.c = m[3].trim();
      }
    } else if ((m = linha.match(/^\*\*(\d+)\.\*\* (.*)$/))) {
      atual = { n: Number(m[1]), m: materiaDoSimulado(Number(m[1])), e: m[2].trim(), a: [] };
      questoes.set(atual.n, atual);
    } else if (atual && (m = linha.match(/^\* \*\*([A-E])\)\*\* (.*)$/))) {
      atual.a.push(m[2].trim());
    }
  }

  for (const [n, ajuste] of Object.entries(CORRECOES_SIMULADO)) {
    const q = questoes.get(Number(n));
    if (ajuste.enunciado) q.e = ajuste.enunciado;
    for (const [letra, texto] of Object.entries(ajuste.alternativas || {})) {
      q.a['ABCDE'.indexOf(letra)] = texto;
    }
    if (ajuste.comentario) q.c = ajuste.comentario;
    if (ajuste.substituir) {
      const [de, para] = ajuste.substituir;
      const trocar = (s) => s.split(de).join(para);
      q.e = trocar(q.e);
      q.c = trocar(q.c);
      q.a = q.a.map(trocar);
    }
    q.aviso = ajuste.aviso || '';
  }
  return [...questoes.values()];
}

function notas() {
  const saida = {};
  for (const c of [...CORRECOES_GUIA, ...NOTAS_EXTRAS]) {
    if (c.semNota) continue;
    saida[c.id] = {
      status: c.status,
      titulo: c.titulo,
      nota: c.nota,
      fontes: (c.fontes || []).map((f) => ({ nome: FONTES[f][0], url: FONTES[f][1] }))
    };
  }
  return saida;
}

function gravar(nome, conteudo) {
  const destino = join(SITE, nome);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, conteudo, 'utf8');
  console.log('gerado:', nome);
}

const cabecalho = '/* Arquivo gerado por tools/converter.mjs. Não edite à mão. */\n';

const guia = converterGuia(aplicarCorrecoes(ler(ARQ_GUIA)));
const simulado = converterSimulado(ler(ARQ_SIMULADO));
const correcoes = notas();

gravar('js/dados/guia.js',
  `${cabecalho}GCM.dados.guia.push(...${JSON.stringify(guia, null, 1)});\nObject.assign(GCM.dados.correcoes, ${JSON.stringify(correcoes, null, 1)});\n`);

gravar('js/dados/questoes-simulado.js',
  `${cabecalho}GCM.registrarQuestoes({ prefixo: 'sim', origem: 'simulado', fonte: 'Simulado do guia' }, ${JSON.stringify(simulado, null, 1)});\n`);

const rotulo = { corrigido: 'Corrigido', acrescentado: 'Acrescentado', conferir: 'Conferir' };
const md = [
  '# Correções em relação ao material original',
  '',
  'Os arquivos originais não foram alterados. No site, cada ponto abaixo aparece com um selo.',
  'Referência temporal: legislação vigente na publicação do edital (18/11/2026).',
  '',
  '## Guia',
  '',
  ...Object.values(correcoes).flatMap((c) => [
    `### ${c.titulo} — ${rotulo[c.status]}`,
    '',
    c.nota,
    '',
    ...c.fontes.map((f) => `- Fonte: [${f.nome}](${f.url})`),
    ''
  ]),
  '## Simulado',
  '',
  ...Object.entries(CORRECOES_SIMULADO).map(([n, a]) => `- **Questão ${n}:** ${a.aviso}`),
  ''
].join('\n');
gravar('CORRECOES.md', md);

console.log(`${guia.length} tópicos do guia, ${simulado.length} questões do simulado.`);
