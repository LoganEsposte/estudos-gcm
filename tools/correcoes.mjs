/**
 * Correções aplicadas sobre os arquivos originais (guia e simulado).
 * Os originais nunca são alterados: o converter.mjs aplica este arquivo em memória.
 *
 * status: 'corrigido'   -> estava errado ou desatualizado
 *         'acrescentado'-> faltava conteúdo cobrado no edital
 *         'conferir'    -> não foi possível confirmar na fonte oficial
 */

export const FONTES = {
  l15384: ['Lei nº 15.384/2026', 'https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15384.htm'],
  cp: ['Código Penal compilado', 'https://planalto.gov.br/ccivil_03/decreto-lei/Del2848compilado.htm'],
  l15358: ['Lei nº 15.358/2026', 'https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15358.htm'],
  l15397: ['Lei nº 15.397/2026', 'https://legis.senado.leg.br/norma/43212112/publicacao/43212927'],
  ctb: ['Código de Trânsito compilado', 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm'],
  d12341: ['Decreto nº 12.341/2024', 'https://planalto.gov.br/ccivil_03/_Ato2023-2026/2024/Decreto/D12341.htm'],
  r909: ['Resolução CONTRAN nº 909/2022', 'https://www.gov.br/infraestrutura/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao9092022.pdf'],
  r947: ['Resolução CONTRAN nº 947/2022', 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao9472022.pdf/@@download/file'],
  r996: ['Resolução CONTRAN nº 996/2023', 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao9962023.pdf/@@download/file'],
  l412: ['Lei Municipal nº 412/1995 (Angra dos Reis)', 'https://www.angradosreis.rj.leg.br/transparencia/recursos-humanos/Lei41295.pdf/at_download/file'],
  edital: ['Edital nº 01/2026', 'https://arquivos.qconcursos.com/f/edital-concurso-gcm-angra-dos-reis-rj-2026.pdf']
};

/**
 * Cada item substitui as linhas do guia entre a que começa com `inicio`
 * e a que começa com `fim` (inclusive). Sem `fim`, só uma linha.
 * A marca {{c:id}} vira o selo exibido no site.
 */
export const CORRECOES_GUIA = [
  {
    id: 'posse-exercicio', status: 'corrigido', fontes: ['l412'],
    titulo: 'Prazo para entrar em exercício (Lei Mun. 412/1995)',
    nota: 'O guia original dizia 15 dias. O art. 14, § 1º, da Lei nº 412/1995 fixa 48 horas contadas da posse.',
    inicio: '    * **Exercício:** Efetivo desempenho',
    novo: '    * **Exercício:** Efetivo desempenho das atribuições do cargo público. Prazo de **48 horas** contadas da posse (art. 14, § 1º). Se o servidor tomar posse e não entrar em exercício no prazo, será **exonerado** do cargo. {{c:posse-exercicio}}'
  },
  {
    id: 'cf144', status: 'acrescentado', fontes: ['edital'],
    titulo: 'CF, art. 144, §§ 1º a 7º e 9º',
    nota: 'O edital cobra os incisos e os §§ 1º a 10 do art. 144. O guia original trazia só os §§ 8º e 10.',
    inicio: '  6. Polícias Penais federal, estaduais e distrital.',
    novo: [
      '  6. Polícias Penais federal, estaduais e distrital.',
      '* **Atribuições de cada órgão (art. 144, §§ 1º a 7º e 9º):** {{c:cf144}}',
      '  * **Polícia Federal (§ 1º):** apurar infrações contra a ordem política e social ou contra bens, serviços e interesses da União, suas autarquias e empresas públicas, e infrações com repercussão interestadual ou internacional que exijam repressão uniforme; prevenir e reprimir o tráfico de drogas, o contrabando e o descaminho; exercer a polícia marítima, aeroportuária e de fronteiras; exercer, **com exclusividade**, a polícia judiciária da União.',
      '  * **Polícia Rodoviária Federal (§ 2º):** patrulhamento ostensivo das **rodovias** federais.',
      '  * **Polícia Ferroviária Federal (§ 3º):** patrulhamento ostensivo das **ferrovias** federais.',
      '  * **Polícias Civis (§ 4º):** dirigidas por delegados de polícia de carreira; polícia judiciária e apuração de infrações penais, **exceto as militares**, ressalvada a competência da União.',
      '  * **Polícias Militares (§ 5º):** polícia ostensiva e preservação da ordem pública. **Corpos de Bombeiros Militares:** além das atribuições em lei, atividades de defesa civil.',
      '  * **Polícias Penais (§ 5º-A):** segurança dos estabelecimentos penais.',
      '  * **Subordinação (§ 6º):** PMs e Bombeiros (forças auxiliares e reserva do Exército), polícias civis e penais subordinam-se aos **Governadores**.',
      '  * **§ 7º:** a lei disciplinará a organização e o funcionamento dos órgãos de segurança pública, de modo a garantir a eficiência de suas atividades.',
      '  * **§ 9º:** a remuneração dos policiais desses órgãos é fixada por **subsídio** (art. 39, § 4º).'
    ].join('\n')
  },
  {
    id: 'susp-ano', status: 'corrigido', fontes: ['edital'],
    titulo: 'Ano da Lei do SUSP',
    nota: 'A lei do SUSP é a nº 13.675/2018. O edital grafa "13.675/2015", repetido pelo guia original. Se a prova usar 2015, trata-se da mesma lei.',
    inicio: '* **Sistema Único de Segurança Pública — SUSP',
    novo: '* **Sistema Único de Segurança Pública — SUSP (Lei nº 13.675/2018):** {{c:susp-ano}}'
  },
  {
    id: 'susp-titulo', status: 'corrigido', semNota: true,
    inicio: '## 4. Segurança Pública, Guardas Municipais e SUSP',
    novo: '## 4. Segurança Pública, Guardas Municipais e SUSP (CF, art. 144, Livro Azul e Lei nº 13.675/2018) *(Tópico Central)*'
  },
  {
    id: 'principios-forca', status: 'corrigido', fontes: ['d12341'],
    titulo: 'Princípios do uso da força',
    nota: 'O art. 2º do Decreto nº 12.341/2024 lista: legalidade, precaução, necessidade, proporcionalidade, razoabilidade, responsabilização e não discriminação. O guia original citava "moderação e conveniência" e omitia precaução e razoabilidade.',
    inicio: '  * **Princípios do Uso Diferenciado da Força:**',
    novo: '  * **Princípios do uso da força (Decreto nº 12.341/2024, art. 2º):** **Legalidade, precaução, necessidade, proporcionalidade, razoabilidade, responsabilização e não discriminação.** {{c:principios-forca}}'
  },
  {
    id: 'decreto-forca', status: 'corrigido', fontes: ['d12341'],
    titulo: 'O que o Decreto nº 12.341/2024 determina',
    nota: 'O Decreto não menciona "tiro de advertência" nem "mata-leão". O guia original atribuía essas vedações ao Decreto e à Portaria MJSP nº 855/2025; o texto da Portaria não foi conferido.',
    inicio: '  * **Inovações do Decreto nº 12.341/2024',
    novo: [
      '  * **Regras do Decreto nº 12.341/2024 (art. 3º):** o uso da força é gradual; priorizam-se a **comunicação e a negociação**; a arma de fogo é **último recurso**; não é legítimo disparar contra pessoa em fuga desarmada ou sem risco, nem contra veículo que fure bloqueio sem risco; o emprego cabe a profissionais habilitados; havendo **ferimento ou morte**, é obrigatório **relatório circunstanciado**. {{c:decreto-forca}}',
      '  * **Portaria MJSP nº 855/2025:** regulamenta o decreto. Vedações específicas como "tiro de advertência" e "mata-leão" devem ser conferidas no texto da Portaria. {{c:portaria855}}'
    ].join('\n')
  },
  {
    id: 'injuria-racial', status: 'corrigido', semNota: true,
    inicio: '  * **Injúria Racial (art. 2º-A):**',
    novo: '  * **Injúria Racial (art. 2º-A):** Injuriar alguém, ofendendo-lhe a dignidade ou o decoro, em razão de raça, cor, etnia ou procedência nacional. Pena: reclusão de 2 a 5 anos e multa (aumentada de metade se cometida mediante concurso de 2 ou mais pessoas). *Equiparada ao racismo: inafiançável e imprescritível.*'
  },
  {
    id: 'violencia-vicaria', status: 'corrigido', fontes: ['l15384'],
    titulo: 'Maria da Penha: violência vicária',
    nota: 'A Lei nº 15.384/2026 incluiu o inciso VI no art. 7º: violência vicária. São 6 formas, e não mais 5.',
    inicio: '  * **5 Formas de Violência (art. 7º',
    novo: '  * **6 Formas de Violência (art. 7º):** **Física, Psicológica, Sexual, Patrimonial, Moral e Vicária** (inciso VI, incluído em 2026). {{c:violencia-vicaria}}'
  },
  {
    id: 'vicaricidio', status: 'corrigido', fontes: ['l15384'],
    titulo: 'Vicaricídio (art. 121-B)',
    nota: 'O guia original confundia o art. 121-B com o art. 122 (induzimento ao suicídio). O art. 121-B, criado pela Lei nº 15.384/2026, é o vicaricídio.',
    inicio: '* **Vicaricídio / Induzimento',
    novo: [
      '* **Vicaricídio (art. 121-B — Lei nº 15.384/2026):** Matar **descendente, ascendente, dependente, enteado ou pessoa sob guarda ou responsabilidade direta da mulher**, com o fim específico de causar-lhe **sofrimento, punição ou controle**, no contexto de violência doméstica e familiar. Pena: reclusão de **20 a 40 anos**. É crime **hediondo**. {{c:vicaricidio}}',
      '  * *Aumento de 1/3 até metade:* na presença da mulher; contra criança, adolescente, idoso ou pessoa com deficiência; em descumprimento de medida protetiva.'
    ].join('\n')
  },
  {
    id: 'art147', status: 'corrigido', fontes: ['cp', 'l15358'],
    titulo: 'Arts. 147, 147-A, 147-B e 147-C do CP',
    nota: 'O guia original tratava o art. 147-C como "divulgação de cena de estupro/nudez". O art. 147-C foi criado pela Lei nº 15.358/2026 (ameaça ligada ao crime organizado ultraviolento). Foram incluídas penas e regras de ação penal.',
    inicio: '* **Ameaça (art. 147), Perseguição',
    fim: '  * *Violência Psicológica contra a Mulher (art. 147-B):*',
    novo: [
      '* **Ameaça, Perseguição e Violência Psicológica (arts. 147 a 147-C):** {{c:art147}}',
      '  * *Ameaça (art. 147):* ameaçar alguém, por palavra, escrito, gesto ou outro meio simbólico, de causar-lhe mal injusto e grave. Detenção de 1 a 6 meses ou multa; **pena em dobro** se contra mulher por razões do sexo feminino. Depende de **representação**, salvo nesse último caso.',
      '  * *Perseguição / Stalking (art. 147-A):* perseguir alguém, reiteradamente e por qualquer meio, ameaçando-lhe a integridade física ou psicológica, restringindo-lhe a capacidade de locomoção ou invadindo/perturbando sua esfera de liberdade ou privacidade. Reclusão de 6 meses a 2 anos e multa; **+ metade** se contra criança, adolescente, idoso, contra mulher por razões do sexo feminino, ou com 2 ou mais pessoas ou arma. Depende de **representação**.',
      '  * *Violência Psicológica contra a Mulher (art. 147-B):* causar dano emocional à mulher que a prejudique e perturbe seu pleno desenvolvimento ou que vise a degradar ou controlar suas ações, comportamentos, crenças e decisões, mediante ameaça, constrangimento, humilhação, manipulação, isolamento, chantagem, ridicularização, limitação do direito de ir e vir ou outro meio. Reclusão de 6 meses a 2 anos e multa, se não constitui crime mais grave; **+ metade** com uso de inteligência artificial ou outra tecnologia que altere imagem ou som (Lei nº 15.123/2025).',
      '  * *Art. 147-C (Lei nº 15.358/2026):* ameaça praticada no contexto da atuação, ou para consecução das condutas, de **organização criminosa ultraviolenta, grupo paramilitar ou milícia privada**. Reclusão de 1 a 3 anos.'
    ].join('\n')
  },
  {
    id: 'furto', status: 'corrigido', fontes: ['l15397'],
    titulo: 'Furto (art. 155) após a Lei nº 15.397/2026',
    nota: 'O repouso noturno passou a aumentar a pena de metade (o guia dizia 1/3) e várias penas mudaram.',
    inicio: '  * **Furto (art. 155):**',
    novo: [
      '  * **Furto (art. 155):** Subtrair, para si ou para outrem, coisa alheia móvel (**sem** violência ou grave ameaça). Reclusão de **1 a 6 anos** e multa. **Repouso noturno aumenta a pena de metade.** {{c:furto}}',
      '    * Qualificado (§ 4º): 2 a 8 anos, incluído o furto de bens que comprometam órgãos públicos ou serviços essenciais.',
      '    * Fraude eletrônica (§ 4º-B): 4 a 10 anos. Veículo levado a outro Estado ou exterior, semovente ou animal doméstico, celular ou computador, uso de explosivo ou furto de arma de fogo: 4 a 10 anos. Fios e cabos: 2 a 8 anos.'
    ].join('\n')
  },
  {
    id: 'roubo', status: 'corrigido', fontes: ['l15397'],
    titulo: 'Roubo (art. 157) após a Lei nº 15.397/2026',
    nota: 'Penas e causas de aumento atualizadas. A pena do § 3º, I (lesão grave) deve ser conferida: há divergência na publicação consultada.',
    inicio: '  * **Roubo (art. 157):**',
    novo: [
      '  * **Roubo (art. 157):** Subtrair coisa móvel alheia, para si ou para outrem, **mediante grave ameaça ou violência a pessoa**, ou depois de havê-la, por qualquer meio, reduzido à impossibilidade de resistência. Reclusão de **6 a 10 anos** e multa. {{c:roubo}}',
      '    * § 1º-A (bens que comprometam serviços essenciais): 6 a 12 anos. Novas causas de aumento no § 2º: subtração de celular ou computador e de arma de fogo.',
      '    * § 3º: com lesão grave, 7 a 18 anos {{c:roubo-lesao}}; com morte (**latrocínio**), 24 a 30 anos.'
    ].join('\n')
  },
  {
    id: 'receptacao', status: 'corrigido', fontes: ['l15397'],
    titulo: 'Receptação (arts. 180 e 180-A) após a Lei nº 15.397/2026',
    nota: 'Penas atualizadas; o art. 180-A passou a abranger também animais domésticos.',
    inicio: '  * **Receptação (art. 180) e Receptação de Animal',
    novo: [
      '  * **Receptação (art. 180):** Adquirir, receber, transportar, conduzir ou ocultar, em proveito próprio ou alheio, coisa que sabe ser produto de crime, ou influir para que terceiro de boa-fé o faça. Reclusão de **2 a 6 anos** e multa; qualificada pela atividade comercial (§ 1º): 3 a 8 anos; culposa (§ 3º): detenção de 1 mês a 1 ano. Punível ainda que desconhecido ou isento de pena o autor do crime anterior; **em dobro** se o bem for do patrimônio público. {{c:receptacao}}',
      '  * **Receptação de animal (art. 180-A):** adquirir, receber, transportar, conduzir, ocultar, ter em depósito ou vender, com finalidade de produção ou comercialização, **semovente domesticável de produção** (abatido ou não) **ou animal doméstico**, que sabe ou deve saber ser produto de crime. Reclusão de **3 a 8 anos** e multa.'
    ].join('\n')
  },
  {
    id: 'lei2872', status: 'conferir',
    titulo: 'Lei Municipal nº 2.872/2012',
    nota: 'O texto oficial da lei não foi localizado. Confira este tópico na lei publicada pelo município.',
    inicio: '* **Criação e Natureza:** A Guarda Civil Municipal de Angra',
    novo: '* **Criação e Natureza:** A Guarda Civil Municipal de Angra dos Reis (GCMAR) é órgão integrante da Administração Direta do Poder Executivo Municipal (vinculada à Secretaria de Segurança Pública), de caráter civil, uniformizada e armada conforme legislação federal, destinada à proteção preventiva de bens, serviços, logradouros públicos e instalações do Município, além do apoio à defesa civil, trânsito e meio ambiente. {{c:lei2872}}'
  },
  {
    id: 'art24', status: 'corrigido', fontes: ['ctb'],
    titulo: 'CTB, art. 24, VI (redação da Lei nº 14.599/2023)',
    nota: 'Redação atual: o Município fiscaliza e autua as infrações do Código, exceto as privativas dos Estados e do DF.',
    inicio: '  * **Executar a fiscalização de trânsito em vias terrestres',
    novo: '  * **Executar a fiscalização de trânsito em vias terrestres, edificações de uso público e edificações privadas de uso coletivo, autuando e aplicando advertência por escrito, multa e medidas administrativas** pelas infrações do Código, **exceto as privativas dos Estados e do DF** (art. 22, § 2º). São de competência **exclusiva do Município**, entre outras, as infrações dos arts. 95, 181, 182, 183, 218 e 219 (art. 24, § 4º). {{c:art24}}'
  },
  {
    id: 'estacionamento', status: 'corrigido', fontes: ['ctb'],
    titulo: 'Infrações de estacionamento e parada (CTB, arts. 181 a 183)',
    nota: 'O guia original errava a gravidade de várias infrações (posições, canteiros, viadutos, ponto de ônibus, contramão, faixa de pedestres). A lista foi refeita pelo texto compilado do CTB.',
    inicio: '  * **Exemplos Clássicos de Estacionamento Irregular',
    fim: '    * *Atenção:* Nas infrações de **parada**',
    novo: [
      '  * **Estacionamento irregular (art. 181):** {{c:estacionamento}}',
      '    * *Leve (3 pontos):* afastado da guia de 50 cm a 1 m; no acostamento, salvo força maior.',
      '    * *Média (4 pontos):* nas esquinas e a menos de **5 m** da via transversal; em desacordo com as posições do CTB; junto ou sobre hidrantes e poços de visita; em guia rebaixada; impedindo a movimentação de outro veículo; em ponto de transporte coletivo; na contramão (**sem remoção**); em local proibido estacionar.',
      '    * *Grave (5 pontos):* afastado da guia mais de 1 m; no passeio, faixa de pedestres, ciclovia, ilhas, refúgios ou canteiros; em fila dupla; em área de cruzamento; em viadutos, pontes e túneis; em aclive ou declive sem calço (veículo com PBT acima de 3.500 kg); em desacordo com o estacionamento regulamentado; em local proibido parar e estacionar.',
      '    * *Gravíssima (7 pontos):* na pista de rolamento de estradas, rodovias, vias de trânsito rápido e vias com acostamento; em vaga reservada a **pessoa com deficiência ou idoso** sem credencial.',
      '    * *Medida administrativa:* **remoção do veículo** em todas as hipóteses acima, exceto na contramão.',
      '  * **Parada irregular (art. 182):**',
      '    * *Leve (3 pontos):* afastado da guia de 50 cm a 1 m; em desacordo com as posições; no passeio, faixa de pedestres, ilhas ou canteiros.',
      '    * *Média (4 pontos):* nas esquinas e a menos de 5 m; afastado mais de 1 m; no cruzamento; em viadutos, pontes e túneis; na contramão; em local proibido parar.',
      '    * *Grave (5 pontos):* na pista de rolamento de estradas, rodovias e vias com acostamento; em ciclovia ou ciclofaixa.',
      '    * **Art. 183:** parar sobre a faixa de pedestres na mudança de sinal é infração **média**.',
      '    * *Atenção:* nas infrações de **parada** não há remoção do veículo.'
    ].join('\n')
  },
  {
    id: 'contran', status: 'corrigido', fontes: ['r947', 'r996', 'r909'],
    titulo: 'Resoluções CONTRAN nº 947/2022, 996/2023 e 909/2022',
    nota: 'A Resolução nº 947/2022 não trata de videomonitoramento: tratava de ciclomotores e equipamentos autopropelidos e foi revogada pela nº 996/2023. Videomonitoramento é a Resolução nº 909/2022. O edital ainda cita a 947.',
    inicio: '* **Resoluções do CONTRAN nº 947/2022 e nº 996/2023:**',
    fim: '    * **Ciclomotor:** Veículo de 2 ou 3 rodas',
    novo: [
      '* **Resoluções do CONTRAN nº 947/2022 e nº 996/2023:** {{c:contran}}',
      '  * **Resolução nº 947/2022 (revogada):** tratava de ciclomotores, bicicletas com motor auxiliar e equipamentos autopropelidos. O edital a cita, mas a **Resolução nº 996/2023** a revogou (assim como a nº 934/2022) e vigora desde 03/07/2023.',
      '  * **Equipamento de mobilidade individual autopropelido (996, art. 2º):** uma ou mais rodas, motor de até **1.000 W** (monociclo autoequilibrado: até 4.000 W), velocidade máxima de fabricação de **32 km/h**, largura até 70 cm e entre-eixos até 130 cm. Exige indicador ou limitador de velocidade, campainha e sinalização noturna dianteira, traseira e lateral.',
      '  * **Bicicleta elétrica:** duas rodas, motor auxiliar de até **1.000 W**, **pedal assistido**, **sem acelerador**, assistência até **32 km/h**. Equipara-se à bicicleta. Exige indicador ou limitador de velocidade, campainha, sinalização noturna (inclusive nos pedais), retrovisor esquerdo e pneus em condições.',
      '  * **Ciclomotor:** 2 ou 3 rodas, até **50 cm³** ou motor elétrico de até **4 kW**, velocidade máxima de **50 km/h**. **Exige registro, licenciamento, placa, capacete e habilitação (categoria A ou ACC).**',
      '  * **Circulação:** quem regulamenta é o órgão com circunscrição sobre a via. Autopropelidos podem ser autorizados em áreas de pedestres (até 6 km/h), ciclovias e ciclofaixas (velocidade regulamentada) e vias com limite de até 40 km/h. Bicicletas elétricas e autopropelidos **dispensam registro, licenciamento e placa**.',
      '* **Videomonitoramento (Resolução CONTRAN nº 909/2022):** o agente pode autuar infrações detectadas em tempo real por câmeras, somente em vias **sinalizadas** para isso, registrando no campo "observações" do AIT a forma de constatação.'
    ].join('\n')
  },
  {
    id: 'seta-eca', semNota: true,
    inicio: '  * **Adolescente apreendido em flagrante de ato infracional (art. 172):**',
    novo: '  * **Adolescente apreendido em flagrante de ato infracional (art. 172):** Será, desde logo, encaminhado à **autoridade policial competente** (Delegacia Especializada — DEAI — ou repartição policial comum, em seção isolada dos adultos). *(Atenção à distinção: ordem judicial → autoridade judiciária; flagrante → autoridade policial).*'
  },
  {
    id: 'seta-resumo', semNota: true,
    inicio: '8. **ECA (Lei nº 8.069/1990):**',
    novo: '8. **ECA (Lei nº 8.069/1990):** Criança até 12 anos incompletos; adolescente de 12 a 18 anos. Flagrante de ato infracional → encaminhar à **autoridade policial**; ordem judicial → encaminhar à **autoridade judiciária**. Proibido transporte em compartimento fechado de viatura (art. 178).'
  }
];

/** Notas referenciadas por marcas, sem substituição própria. */
export const NOTAS_EXTRAS = [
  {
    id: 'portaria855', status: 'conferir', fontes: ['d12341'],
    titulo: 'Portaria MJSP nº 855/2025',
    nota: 'O texto da Portaria não foi conferido.'
  },
  {
    id: 'roubo-lesao', status: 'conferir', fontes: ['l15397'],
    titulo: 'Roubo com lesão grave (art. 157, § 3º, I)',
    nota: 'O texto publicado pelo Senado indica veto neste ponto. Confira no Planalto a pena vigente.'
  }
];

/** Ajustes em questões do simulado, indexados pelo número original. */
export const CORRECOES_SIMULADO = {
  8: {
    alternativas: { C: 'O prazo para o servidor empossado em cargo público entrar em exercício é de 48 horas, contadas da posse; caso não entre em exercício no prazo legal, será exonerado.' },
    comentario: 'Lei Municipal nº 412/1995: posse em 30 dias (prorrogáveis uma vez por mais 30) e exercício em 48 horas contadas da posse (art. 14, § 1º); quem não entra em exercício é exonerado.',
    aviso: 'Corrigida: o simulado original indicava 15 dias para o exercício.'
  },
  30: {
    substituir: ['13.675/2015', '13.675/2018'],
    aviso: 'O edital grafa "Lei nº 13.675/2015"; a lei do SUSP é de 2018.'
  },
  47: {
    alternativas: { B: 'Os princípios que regem o uso da força incluem a legalidade, a precaução, a necessidade, a proporcionalidade, a razoabilidade, a responsabilização e a não discriminação.' },
    comentario: 'Decreto nº 12.341/2024, art. 2º: legalidade, precaução, necessidade, proporcionalidade, razoabilidade, responsabilização e não discriminação.',
    aviso: 'Corrigida: o original listava "moderação" e "conveniência" no lugar de precaução e razoabilidade.'
  },
  49: {
    aviso: 'Desde a Lei nº 15.384/2026 o art. 7º também prevê a violência vicária (inciso VI).'
  },
  85: {
    aviso: 'A Lei nº 14.599/2023 alterou o art. 24, VI: o Município autua as infrações do Código, exceto as privativas dos Estados e do DF.'
  },
  90: {
    enunciado: 'Considerando as Resoluções CONTRAN nº 909/2022 (videomonitoramento) e nº 996/2023:',
    alternativas: {
      A: 'A Resolução CONTRAN nº 909/2022 proíbe a fiscalização de trânsito por meio de sistemas de videomonitoramento em vias urbanas.',
      B: 'A fiscalização de trânsito por videomonitoramento (Resolução CONTRAN nº 909/2022) exige que a via esteja devidamente sinalizada para esse fim, devendo o agente registrar no campo "observações" do AIT a forma como foi constatada a infração.'
    },
    comentario: 'Resolução CONTRAN nº 909/2022: o videomonitoramento exige via sinalizada e registro, no campo "observações" do AIT, da forma de constatação. Pela 996/2023, bicicleta elétrica dispensa registro e ciclomotor exige.',
    aviso: 'Corrigida: o original atribuía o videomonitoramento à Resolução nº 947/2022, que tratava de ciclomotores e foi revogada pela nº 996/2023.'
  }
};
