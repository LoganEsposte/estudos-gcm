/* Dados do Edital 01/2026 (IDIB) e da Retificação nº 01. Confira sempre no site da banca. */
GCM.dados.materias = [
  { id: 'portugues', nome: 'Língua Portuguesa', curto: 'Português', grupo: 'geral' },
  { id: 'logica', nome: 'Raciocínio Lógico-Matemático', curto: 'Lógica', grupo: 'geral' },
  { id: 'administrativo', nome: 'Direito Administrativo', curto: 'Administrativo', grupo: 'geral' },
  { id: 'constitucional', nome: 'Direito Constitucional', curto: 'Constitucional', grupo: 'geral' },
  { id: 'informatica', nome: 'Informática', curto: 'Informática', grupo: 'geral' },
  { id: 'direitos-humanos', nome: 'Direitos Humanos', curto: 'Dir. Humanos', grupo: 'especificos' },
  { id: 'penal', nome: 'Direito Penal e Processual Penal', curto: 'Penal', grupo: 'especificos' },
  { id: 'legislacao', nome: 'Legislação Específica', curto: 'Legislação', grupo: 'especificos' }
];

GCM.dados.edital = {
  cargo: 'Guarda Civil Municipal de Angra dos Reis',
  numero: 'Edital nº 01/2026',
  banca: 'IDIB',
  dataProva: '2027-01-31',
  duracaoMin: 300,
  /* Disciplinas da prova objetiva. */
  prova: [
    { id: 'portugues', nome: 'Língua Portuguesa', materias: ['portugues'], questoes: 10, peso: 1, minimo: 1 },
    { id: 'logica', nome: 'Raciocínio Lógico-Matemático', materias: ['logica'], questoes: 5, peso: 1, minimo: 1 },
    { id: 'direito', nome: 'Dir. Administrativo e Constitucional', materias: ['administrativo', 'constitucional'], questoes: 20, peso: 1, minimo: 1 },
    { id: 'informatica', nome: 'Informática', materias: ['informatica'], questoes: 5, peso: 1, minimo: 1 },
    { id: 'especificos', nome: 'Conhecimentos Específicos', materias: ['direitos-humanos', 'penal', 'legislacao'], questoes: 20, peso: 2, minimo: 2 }
  ],
  notaMinima: 40,
  resumo: [
    ['Vagas', '200 imediatas (AC 120, PcD 20, PPP 50, PI 6, PQ 4) e 250 em cadastro de reserva'],
    ['Remuneração', 'R$ 3.872,27 + 30% de periculosidade; 35 horas semanais'],
    ['Requisitos', 'Nível médio, CNH AB, 18 anos, altura mínima 1,60 m (homens) e 1,55 m (mulheres)'],
    ['Taxa', 'R$ 133,00'],
    ['Redação', '20 a 30 linhas, de 0 a 30 pontos, mínimo 15'],
    ['Dia da prova', '5 horas, à tarde (portões das 12h às 13h; prova das 13h às 18h). Saída só após 4 horas; caderno apenas nos 30 minutos finais. Caneta azul ou preta de corpo transparente'],
    ['Etapas', 'Objetiva, redação, inspeção de saúde (com toxicológico), TAF, avaliação psicológica, investigação social e curso de formação'],
    ['TAF', 'Barra: 6 repetições (H) ou 30 s em isometria (M). 50 m: 10 s (H), 12 s (M). 12 minutos: 2.400 m (H), 2.200 m (M). Natação 25 m: 2 min (H), 2 min 20 s (M)'],
    ['Curso de formação', 'Mínimo de 524 horas, bolsa de 70%, frequência mínima de 70%'],
    ['Validade', '2 anos, prorrogável uma vez']
  ],
  cronograma: [
    ['2026-11-18', '2026-12-21', 'Inscrições'],
    ['2026-12-03', '2026-12-04', 'Recurso contra a isenção'],
    ['2026-12-16', '', 'Resultado da isenção'],
    ['2026-12-21', '', 'Documentos PcD'],
    ['2026-12-22', '', 'Último dia para pagar o boleto'],
    ['2026-12-28', '', 'Inscrições: resultado preliminar'],
    ['2026-12-29', '2026-12-30', 'Recurso das inscrições'],
    ['2027-01-08', '', 'Inscrições: resultado definitivo'],
    ['2027-01-15', '', 'Locais de prova'],
    ['2027-01-31', '', 'Provas objetiva e redação'],
    ['2027-02-01', '', 'Gabarito preliminar'],
    ['2027-02-02', '2027-02-03', 'Recurso do gabarito'],
    ['2027-02-15', '', 'Gabarito definitivo e resultado preliminar'],
    ['2027-02-16', '2027-02-17', 'Recurso do resultado'],
    ['2027-03-02', '', 'Resultado definitivo da objetiva'],
    ['2027-03-16', '', 'Resultado preliminar da redação'],
    ['2027-03-17', '2027-03-18', 'Recurso da redação'],
    ['2027-03-31', '', 'Resultado definitivo da redação']
  ]
};
