/* Resumos de Língua Portuguesa, Raciocínio Lógico e Informática, que o guia original não cobria.
   Escritos por IA para este site, com base no Anexo II do edital. */
(function () {
  'use strict';
  function topico(materia, n, titulo, linhas) {
    GCM.dados.guia.push({ id: materia + '-' + n, materia: materia, titulo: titulo, destaque: '', ia: true, corpo: linhas.join('\n') });
  }

  /* ---------- Língua Portuguesa ---------- */
  topico('portugues', 1, 'Interpretação, tipologia e gêneros', [
    '* **Ideia central:** o assunto mais a posição do autor. Teste: ela precisa abranger o texto inteiro.',
    '* **Inferência:** conclusão autorizada pelo texto. Se depende de opinião sua, não vale.',
    '* **Pressuposto:** informação marcada por uma palavra. "João **parou** de fumar" pressupõe que fumava.',
    '* **Subentendido:** depende do contexto e pode ser negado por quem falou.',
    '* **Armadilhas:** generalizações ("sempre", "nunca", "apenas", "totalmente"), troca de causa e consequência e informação que não está no texto.',
    '',
    '**Tipos textuais**',
    '',
    '| Tipo | Finalidade | Marca |',
    '| --- | --- | --- |',
    '| Narrativo | contar fatos | personagens, tempo, verbos de ação |',
    '| Descritivo | caracterizar | adjetivos, verbos de ligação |',
    '| Dissertativo-expositivo | explicar | objetividade |',
    '| Dissertativo-argumentativo | convencer | tese e argumentos |',
    '| Injuntivo | orientar | imperativo ou infinitivo |',
    '',
    '**Gêneros do serviço**',
    '',
    '* **Notícia:** informa fato recente com objetividade (o quê, quem, quando, onde, como, por quê).',
    '* **Relatório:** narra e analisa atividades ou fatos, com conclusão.',
    '* **Comunicado:** avisa um público sobre decisão ou fato.',
    '* **Boletim de ocorrência:** registro impessoal e cronológico, sem opinião de quem redige.'
  ]);

  topico('portugues', 2, 'Ortografia e acentuação', [
    '* **Proparoxítonas:** todas acentuadas (*lâmpada, público*).',
    '* **Oxítonas:** acentuam-se as terminadas em *a, e, o* (com ou sem s), *em, ens* (*sofá, você, também*).',
    '* **Paroxítonas:** acentuam-se as terminadas em *l, n, r, x, ps, i, is, us, um, uns, ão, ã* e em **ditongo** (*fácil, tórax, júri, órgão, história*).',
    '* **Monossílabos tônicos:** *a, e, o* (*pá, pé, pó*).',
    '* **Hiato:** *i* e *u* tônicos sozinhos ou com s (*saída, baú*).',
    '',
    '**Acordo Ortográfico (Decreto nº 6.583/2008)**',
    '',
    '* Fim do **trema** (*frequência*).',
    '* Sem acento nos ditongos abertos *ei, oi* em **paroxítonas** (*ideia, heroico*); nas oxítonas continua (*herói, papéis*).',
    '* Sem circunflexo em *voo, enjoo, leem, veem, creem, deem*.',
    '* Permanecem: *pôde* (passado), *pôr* (verbo), *têm/vêm* (plural).',
    '* **Hífen:** usa-se antes de **h** e entre **letras iguais** (*anti-inflamatório, super-homem*). Letras diferentes: junto (*autoescola, microautonomia*). Vogal + r ou s: dobra a consoante (*antirracismo, minissaia*).',
    '',
    '**Porquês:** *por que* (pergunta ou "pelo qual"), *por quê* (fim de frase), *porque* (explicação), *porquê* (substantivo, com artigo).'
  ]);

  topico('portugues', 3, 'Classes de palavras, pronomes e verbos', [
    '* **Variáveis:** substantivo, artigo, adjetivo, numeral, pronome, verbo.',
    '* **Invariáveis:** advérbio, preposição, conjunção, interjeição.',
    '',
    '**Colocação pronominal**',
    '',
    '* **Próclise** (antes do verbo) com palavra atrativa: negação, advérbio sem vírgula, pronome relativo, indefinido ou interrogativo, conjunção subordinativa (*Não **me** disse; Quando **se** viu*).',
    '* **Ênclise** (depois): início de frase, imperativo afirmativo, sem atrativo (*Informaram-**me***).',
    '* **Mesóclise:** futuro do presente ou do pretérito sem atrativo (*Dir-**se**-ia*).',
    '* **Emprego:** *eu/tu* são sujeito; *mim/ti* vêm após preposição (*entre mim e ti*). *O/a* substituem objeto direto; *lhe*, objeto indireto.',
    '',
    '**Verbos**',
    '',
    '* **Indicativo** (certeza), **subjuntivo** (hipótese: *se eu fosse*), **imperativo** (ordem ou pedido).',
    '* **Pretérito perfeito** (*fiz*), **imperfeito** (*fazia*), **mais-que-perfeito** (*fizera*).',
    '* **Voz ativa:** *O guarda deteve o suspeito.*',
    '* **Passiva analítica:** *O suspeito foi detido pelo guarda.*',
    '* **Passiva sintética:** *Detiveram-se os suspeitos* (verbo concorda com o sujeito).',
    '* **Reflexiva:** *Ele se feriu.*'
  ]);

  topico('portugues', 4, 'Sintaxe: termos da oração e períodos', [
    '* **Sujeito:** concorda com o verbo. **Predicado:** verbal, nominal ou verbo-nominal.',
    '* **Objeto direto** (sem preposição obrigatória) e **indireto** (com preposição).',
    '* **Complemento nominal:** completa nome e sofre a ação (*necessidade **de apoio***). **Adjunto adnominal:** caracteriza ou pratica a ação (*apoio **do amigo***).',
    '* **Aposto** explica; **vocativo** chama. Ambos vêm isolados por vírgula.',
    '',
    '**Coordenadas**',
    '',
    '| Tipo | Conectivos |',
    '| --- | --- |',
    '| Aditiva | e, nem, não só... mas também |',
    '| Adversativa | mas, porém, contudo, entretanto |',
    '| Alternativa | ou, ora... ora |',
    '| Conclusiva | logo, portanto, pois (depois do verbo) |',
    '| Explicativa | porque, que, pois (antes do verbo) |',
    '',
    '**Subordinadas**',
    '',
    '* **Substantivas:** equivalem a "isso" (*Disse **que viria***).',
    '* **Adjetivas:** com pronome relativo. **Explicativa** tem vírgula; **restritiva** não.',
    '* **Adverbiais:** causal (*porque, como*), condicional (*se, caso*), concessiva (*embora, ainda que*), consecutiva (*tanto que*), final (*para que*), temporal (*quando*), proporcional (*à medida que*), comparativa (*como*), conformativa (*conforme*).'
  ]);

  topico('portugues', 5, 'Concordância, regência e crase', [
    '* **Verbal:** o verbo concorda com o núcleo do sujeito.',
    '* **Haver** (= existir) e **fazer** (tempo) são impessoais: *Havia muitas pessoas; Faz dois anos.*',
    '* **Existir** é pessoal: *Existiam muitas pessoas.*',
    '* *É proibido entrada* / *É proibida **a** entrada.* *Meio* (= um pouco) é invariável: *meio cansada.* *Anexo* concorda: *seguem anexas as cópias.*',
    '',
    '**Regência**',
    '',
    '* **Assistir** (ver): *assistir **ao** jogo*. (Ajudar): *assistir o doente*.',
    '* **Obedecer/desobedecer:** *a*. **Preferir** X **a** Y (sem "mais" ou "do que").',
    '* **Visar** (almejar): *a*. **Chegar/ir:** *a*. **Aspirar** (desejar): *a*.',
    '* **Implicar** (acarretar): sem preposição.',
    '',
    '**Crase = preposição a + artigo a(s)** (ou *a* + *aquele/aquela*)',
    '',
    '* **Teste:** troque por palavra masculina. Virou *ao*? Há crase.',
    '* **Obrigatória:** horas (*às 14h*), locuções femininas (*à vista, à noite, à medida que*).',
    '* **Proibida:** antes de masculino, de verbo, de artigo indefinido, de pronomes que repelem artigo (*a ela, a você, a esta*), entre palavras repetidas (*cara a cara*) e *a* singular antes de plural.',
    '* **Facultativa:** antes de nome próprio feminino, de possessivo feminino singular e após *até*.'
  ]);

  topico('portugues', 6, 'Pontuação, sentido, coesão e reescrita', [
    '* **Nunca** use vírgula entre sujeito e verbo, nem entre verbo e complemento.',
    '* **Vírgula:** enumeração, aposto, vocativo, adjunto adverbial deslocado e longo, oração adjetiva explicativa, antes de *mas/porém*.',
    '* **Dois-pontos:** anunciam explicação, enumeração ou citação. **Ponto e vírgula:** separa itens complexos.',
    '* **Sinônimos** (sentido próximo), **antônimos** (oposto), **polissemia** (uma palavra, vários sentidos).',
    '* **Denotação:** sentido literal. **Conotação:** sentido figurado.',
    '* **Coesão:** ligação por pronomes, conectivos, repetição e substituição. **Coerência:** lógica do sentido.',
    '* **Reescrita correta** mantém o sentido **e** a norma. Confira conectivo, tempo verbal, regência e pontuação.'
  ]);

  topico('portugues', 7, 'Redação oficial (Manual da Presidência, 3ª ed.)', [
    '* **Atributos:** clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização, norma-padrão.',
    '* **Padrão ofício:** a 3ª edição unificou *ofício, aviso* e *memorando* sob o nome **ofício**.',
    '* **Vocativo:** *Excelentíssimo Senhor* para chefes de Poder; *Senhor/Senhora* + cargo para os demais.',
    '* **Pronome de tratamento:** concorda em **3ª pessoa** (*Vossa Excelência **informará** sua decisão*).',
    '* **Fechos:** ***Respeitosamente*** (autoridade de hierarquia superior) e ***Atenciosamente*** (mesma hierarquia ou inferior).',
    '* Abolidos *digníssimo* e *ilustríssimo*.'
  ]);

  /* ---------- Raciocínio Lógico ---------- */
  topico('logica', 1, 'Proposições, conectivos e tabela-verdade', [
    '* **Proposição:** frase declarativa que é verdadeira (V) ou falsa (F). Perguntas, ordens e exclamações não são.',
    '',
    'Legenda: **∧** "e"; **∨** "ou"; **⊻** "ou... ou"; **→** "se... então"; **↔** "se e somente se".',
    '',
    '| p | q | p∧q | p∨q | p⊻q | p→q | p↔q |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    '| V | V | V | V | F | V | V |',
    '| V | F | F | V | V | F | F |',
    '| F | V | F | V | V | V | F |',
    '| F | F | F | F | F | V | V |',
    '',
    '* **E:** só é V se tudo for V. **OU:** só é F se tudo for F.',
    '* **Se... então:** só é F em **V → F** ("Vera Fischer").',
    '* **Se e somente se:** V quando os valores são iguais.',
    '* Linhas da tabela: **2ⁿ** (n = proposições simples).',
    '* **Tautologia:** sempre V (*p ∨ ~p*). **Contradição:** sempre F (*p ∧ ~p*). **Contingência:** depende.',
    '* Em *p → q*: **p é condição suficiente** para q; **q é condição necessária** para p.'
  ]);

  topico('logica', 2, 'Negações e equivalências', [
    '| Proposição | Negação |',
    '| --- | --- |',
    '| p e q | ~p **ou** ~q |',
    '| p ou q | ~p **e** ~q |',
    '| se p, então q | p **e** ~q |',
    '| p se e somente se q | ou p ou q |',
    '| todo A é B | **algum** A **não** é B |',
    '| algum A é B | **nenhum** A é B |',
    '',
    '**Equivalências de p → q**',
    '',
    '* **Contrapositiva:** ~q → ~p (inverte e nega).',
    '* **Disjunção:** ~p ∨ q (nega a primeira, mantém a segunda, usa "ou").',
    '* *q → p* (recíproca) e *~p → ~q* (inversa) **não** são equivalentes.'
  ]);

  topico('logica', 3, 'Quantificadores, diagramas e argumentos', [
    '* **Todo A é B:** conjunto A dentro de B.',
    '* **Nenhum A é B:** conjuntos separados.',
    '* **Algum A é B:** há interseção.',
    '* **Argumento válido:** se as premissas forem verdadeiras, a conclusão **obrigatoriamente** é verdadeira. Validade é forma, não conteúdo.',
    '* **Modus ponens (válido):** p → q; p; logo q.',
    '* **Modus tollens (válido):** p → q; ~q; logo ~p.',
    '* **Falácias:** afirmar o consequente (p → q; q; logo p) e negar o antecedente (p → q; ~p; logo ~q).',
    '* **Em questões de verdade e mentira**, comece pela proposição simples afirmada (ou pela conjunção) e propague.'
  ]);

  topico('logica', 4, 'Sequências e contagem', [
    '* **Sequências:** teste soma, multiplicação, diferenças das diferenças, duas sequências intercaladas e letras do alfabeto.',
    '* **PA:** aₙ = a₁ + (n−1)·r. **PG:** aₙ = a₁·qⁿ⁻¹.',
    '* **Princípio multiplicativo:** etapas sucessivas **multiplicam**; alternativas excludentes **somam**.',
    '* **Permutação:** n!. Com repetição: divida pelos fatoriais das letras repetidas.',
    '* **Arranjo** (a ordem importa): A = n!/(n−p)!. **Combinação** (não importa): C = n!/[p!(n−p)!].',
    '* Pergunta-chave: trocar a ordem muda o resultado? Sim: arranjo. Não: combinação.'
  ]);

  topico('logica', 5, 'Probabilidade, proporção e porcentagem', [
    '* **Probabilidade:** favoráveis / possíveis. Complementar: P(não A) = 1 − P(A).',
    '* **"E"** com eventos independentes: multiplique. **"Ou":** P(A) + P(B) − P(A e B).',
    '* **Razão e proporção:** a/b = c/d ⇒ a·d = b·c.',
    '* **Regra de três:** diretamente proporcionais mantêm a fração; inversamente proporcionais invertem.',
    '* **Composta:** compare cada grandeza com a incógnita, separadamente.',
    '* **Porcentagem:** aumento de x%: multiplique por (1 + x/100). Desconto: (1 − x/100). Sucessivos: **multiplique os fatores**, não some as taxas.'
  ]);

  /* ---------- Informática ---------- */
  topico('informatica', 1, 'Hardware, software e Windows', [
    '* **Hardware:** parte física. **Software:** programas.',
    '* **CPU** processa; **RAM** é memória volátil; **SSD/HD** armazenam; SSD é mais rápido e sem partes móveis.',
    '* **Entrada:** teclado, mouse, scanner, microfone. **Saída:** monitor, impressora, caixa de som. **Ambos:** tela sensível ao toque, pendrive, multifuncional.',
    '* **Unidades:** 1 byte = 8 bits; KB < MB < GB < TB.',
    '* **Software básico** (sistema operacional) e **aplicativo** (editor, navegador).',
    '',
    '**Atalhos do Windows 10/11**',
    '',
    '| Atalho | Ação |',
    '| --- | --- |',
    '| Ctrl+C, Ctrl+X, Ctrl+V | copiar, recortar, colar |',
    '| Ctrl+Z | desfazer |',
    '| Windows+E | Explorador de Arquivos |',
    '| Windows+L | bloquear o computador |',
    '| Windows+D | mostrar a área de trabalho |',
    '| Alt+Tab | alternar janelas |',
    '| F2 | renomear |',
    '| Shift+Delete | excluir sem passar pela Lixeira |'
  ]);

  topico('informatica', 2, 'Word e Excel (Microsoft 365)', [
    '* **Word:** estilos, cabeçalho e rodapé, numeração de páginas, tabelas, margens, ortografia. *.docx* é o formato padrão; *.pdf* preserva o layout.',
    '* **Excel:** célula = coluna + linha (*B3*). Toda fórmula começa com **=**.',
    '',
    '| Fórmula | Resultado |',
    '| --- | --- |',
    '| =SOMA(A1:A5) | soma o intervalo (**:** significa "até") |',
    '| =SOMA(A1;A5) | soma só A1 e A5 (**;** significa "e") |',
    '| =MÉDIA(A1:A5) | média aritmética |',
    '| =MÁXIMO( ) / =MÍNIMO( ) | maior e menor valor |',
    '| =CONT.NÚM( ) | conta células com número |',
    '| =SE(A1>=5;"Sim";"Não") | teste lógico |',
    '| =CONT.SE(A1:A5;">3") | conta o que atende ao critério |',
    '',
    '* **$** fixa a referência: *$A$1* não muda ao copiar.'
  ]);

  topico('informatica', 3, 'Internet, e-mail e nuvem', [
    '* **Internet:** rede pública mundial. **Intranet:** rede interna da organização, com a mesma tecnologia. **Extranet:** acesso externo autorizado à intranet.',
    '* **Navegador:** Edge, Chrome, Firefox. **Buscador:** Google, Bing.',
    '* **URL:** endereço do recurso. **HTTPS:** conexão criptografada (não garante que o site seja confiável).',
    '* **Busca:** "aspas" (frase exata), *-termo* (excluir), *site:* (um domínio), *filetype:* (tipo de arquivo).',
    '* **E-mail:** *Cc* é visível a todos; *Cco* oculta os destinatários.',
    '* **Nuvem:** arquivos em servidores remotos, com acesso e compartilhamento pela internet (OneDrive, Google Drive).',
    '* **Videoconferência:** Teams, Meet, Zoom. Silencie o microfone e cuidado ao compartilhar a tela.'
  ]);

  topico('informatica', 4, 'Segurança da informação e LGPD', [
    '* **Pilares:** confidencialidade, integridade e disponibilidade (mais autenticidade e não repúdio).',
    '* **Vírus** precisa de hospedeiro e execução; **worm** se propaga sozinho; **trojan** se disfarça; **ransomware** sequestra dados; **spyware** espiona; **keylogger** captura teclas.',
    '* **Phishing:** mensagem falsa para roubar dados. **Engenharia social:** manipulação de pessoas.',
    '* **Proteção:** antivírus e sistema atualizados, firewall, senhas longas e únicas, **autenticação em dois fatores**, **backup** em local separado.',
    '',
    '**LGPD (Lei nº 13.709/2018)**',
    '',
    '* **Dado pessoal** (art. 5º, I): informação de pessoa natural identificada ou identificável.',
    '* **Dado sensível** (art. 5º, II): origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização religiosa, filosófica ou política, saúde ou vida sexual, dado genético ou biométrico.',
    '* **Princípios** (art. 6º, com boa-fé): finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação, responsabilização e prestação de contas.'
  ]);
}());
