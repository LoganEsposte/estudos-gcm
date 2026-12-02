/* Flashcards de prazos, números e conceitos. Resumidos a partir do conteúdo do site (gerados por IA). */
(function () {
  'use strict';
  const baralhos = {
    administrativo: [
      ['Princípios expressos do art. 37 da CF', 'Legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE).'],
      ['Atributos do ato administrativo', 'Presunção de legitimidade, imperatividade, autoexecutoriedade e tipicidade.'],
      ['Elementos (requisitos) do ato administrativo', 'Competência, finalidade, forma, motivo e objeto.'],
      ['Anulação x revogação', 'Anulação: ilegalidade (Administração ou Judiciário). Revogação: conveniência e oportunidade (só a Administração).'],
      ['Posse e exercício na Lei Municipal 412/1995 (Angra)', 'Posse em 30 dias, prorrogáveis por mais 30 uma vez. Exercício em 48 horas.']
    ],
    constitucional: [
      ['Fundamentos da República (art. 1º)', 'Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, pluralismo político.'],
      ['Guardas municipais na CF', 'Art. 144, § 8º: os Municípios podem constituí-las para proteger bens, serviços e instalações.'],
      ['Remédios constitucionais', 'Habeas corpus (locomoção), habeas data (informações pessoais), mandado de segurança (direito líquido e certo), mandado de injunção (falta de norma), ação popular (ato lesivo).']
    ],
    'direitos-humanos': [
      ['Formas de violência na Lei Maria da Penha (art. 7º)', 'Física, psicológica, sexual, patrimonial, moral e vicária.'],
      ['A violência doméstica exige coabitação?', 'Não. Na relação íntima de afeto, independe de coabitação (art. 5º, III).']
    ],
    penal: [
      ['Furto x roubo', 'Furto: subtrair sem violência. Roubo: com violência, grave ameaça ou redução da resistência.'],
      ['Vicaricídio (art. 121-B)', 'Matar descendente, ascendente, dependente, enteado ou pessoa sob guarda da mulher para causar-lhe sofrimento, punição ou controle. 20 a 40 anos.'],
      ['Feminicídio', 'Crime autônomo (art. 121-A): matar mulher por razões da condição do sexo feminino.'],
      ['Penas do furto e do roubo (Lei 15.397/2026)', 'Furto: 1 a 6 anos. Roubo: 6 a 10 anos.'],
      ['Legítima defesa (art. 25)', 'Uso moderado dos meios necessários para repelir agressão injusta, atual ou iminente, a direito seu ou de outrem.'],
      ['Prazo para apresentar o preso à audiência de custódia', '24 horas.']
    ],
    legislacao: [
      ['Lei 13.022/2014', 'Estatuto Geral das Guardas Municipais.'],
      ['Lei 13.675/2018', 'Cria o Sistema Único de Segurança Pública (SUSP).'],
      ['Quem fiscaliza estacionamento irregular (CTB art. 181)', 'O órgão de trânsito com competência municipal; a guarda atua quando designada ou conveniada.']
    ],
    portugues: [
      ['Fechos na redação oficial', 'Respeitosamente (superior). Atenciosamente (mesma hierarquia ou inferior).'],
      ['Teste da crase', 'Troque o termo feminino por um masculino. Se aparecer “ao”, há crase.'],
      ['Verbos impessoais comuns', 'Haver (existir) e fazer (tempo decorrido): sempre no singular.']
    ],
    logica: [
      ['Quando p → q é falsa?', 'Somente quando p é V e q é F.'],
      ['Negação de p → q', 'p e não q.'],
      ['Equivalências de p → q', '~q → ~p e ~p ∨ q.'],
      ['Negação de “todo A é B”', 'Algum A não é B.'],
      ['Arranjo ou combinação?', 'Ordem importa: arranjo. Não importa: combinação.']
    ],
    informatica: [
      ['Dado pessoal sensível (LGPD, art. 5º, II)', 'Raça ou etnia, religião, opinião política, filiação sindical ou a organização, saúde, vida sexual, dado genético ou biométrico.'],
      ['Phishing', 'Mensagem falsa que imita fonte confiável para roubar dados.'],
      ['Intranet', 'Rede interna da organização com tecnologia de internet e acesso restrito.'],
      ['No Excel, “:” e “;”', 'Dois-pontos: intervalo (até). Ponto e vírgula: separa itens (e).']
    ],
    concurso: [
      ['Data da prova objetiva (retificada)', '31/01/2027, à tarde.'],
      ['Cortes da prova objetiva', 'Mínimo 40 de 80 pontos, ao menos 1 ponto em cada matéria geral e 2 em Específicos.'],
      ['Barra fixa no TAF', 'Homens: 6 repetições. Mulheres: 30 segundos em isometria.'],
      ['Corrida de 12 minutos', 'Homens: 2.400 m. Mulheres: 2.200 m.'],
      ['Corrida de 50 m e natação de 25 m', '50 m: até 10 s (H) e 12 s (M). Natação: até 2 min (H) e 2 min 20 s (M).']
    ]
  };
  Object.keys(baralhos).forEach(function (materia) {
    baralhos[materia].forEach(function (par, i) {
      GCM.dados.flashcards.push({ id: 'fc-' + materia + '-' + (i + 1), materia: materia, frente: par[0], verso: par[1] });
    });
  });
}());
