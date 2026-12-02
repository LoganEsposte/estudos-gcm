# Site de estudos GCM Angra dos Reis

Responda em português do Brasil. Para publicar, siga `PUBLICAR.md`.

## Regras
- HTML, CSS e JS puros. Sem framework, build ou dependências.
- Scripts clássicos com o namespace `GCM` (sem módulos ES nem `fetch`): o `index.html` precisa abrir com duplo clique e no GitHub Pages. Caminhos relativos.
- Script novo entra no `index.html`, na ordem de dependência (namespace, dados, core, views, app).
- Todo texto inserido na página passa por `GCM.util.escapar` ou `GCM.util.linha`.
- `js/core/quiz.js` é o único motor de questões.
- Mudou o formato salvo? Ajuste `normalizar` e a versão em `js/core/armazenamento.js`.

## Dados
- Depois de alterar dados: `node tools/validar-dados.mjs`.
- `js/dados/guia.js`, `js/dados/questoes-simulado.js` e `CORRECOES.md` são gerados por `tools/converter.mjs`, que precisa dos Markdown originais na pasta acima desta. Eles não vão no pacote; os arquivos gerados já estão prontos. Não edite à mão sem os originais saberem: uma nova conversão sobrescreve.
- IDs de questões e tópicos não devem mudar: o progresso salvo depende deles.
- Conteúdo de IA fica identificado (`ia: true` no guia, `origem: 'extra'` nas questões).
- Referência legal: legislação vigente na publicação do edital (18/11/2026).

## Publicação
Confirme com a pessoa antes de criar o repositório e enviar: o GitHub Pages gratuito exige repositório público. O login é feito por ela.
