# Estudos GCM Angra dos Reis

Site de estudos para o concurso da Guarda Civil Municipal de Angra dos Reis (Edital nº 01/2026, IDIB). Prova em **31/01/2027**, conforme a Retificação nº 01.

HTML, CSS e JavaScript puros: sem instalação, sem build e sem dependências. Para usar, abra o `index.html`.

> Material não oficial. Parte do conteúdo foi gerada por IA: confira na lei e no edital.

## O que tem

- **Início:** contagem regressiva, progresso, regras de aprovação e cronograma.
- **Matérias:** guia por tópico, com "estudado" e favoritos.
- **Questões:** 232 no total (100 do simulado do guia, 84 de provas anteriores da IDIB e 48 extras geradas por IA).
- **Simulado:** modo oficial (60 questões, pesos e cortes do edital) e modo livre, com cronômetro.
- **Revisão:** erradas e favoritas.
- **Cartões:** flashcards.
- **Progresso:** desempenho, exportar e importar.
- **Busca**, tema claro e escuro, celular e computador.

O progresso fica salvo no navegador de cada aparelho. Para levar de um para outro, use **Progresso → exportar / importar**.

## Conteúdo e correções

O guia e o simulado originais foram gerados por outra IA e revisados. Cada ponto alterado tem um selo no site e está em [CORRECOES.md](CORRECOES.md). Os itens "conferir" não puderam ser confirmados em fonte oficial.

As questões de provas anteriores vêm de GCM Duque de Caxias-RJ 2025, Ipu-CE 2026 e Maxaranguape-RN 2026, com o gabarito definitivo da banca. Os comentários não são oficiais. Os textos de interpretação pertencem aos respectivos autores.

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| `css/` | base, layout e componentes |
| `js/core/` | namespace, rotas, armazenamento, utilitários, motor de questões e busca |
| `js/views/` | uma tela por arquivo |
| `js/dados/` | edital, guia, questões e flashcards |
| `tools/` | conversão dos originais e validação (precisam de Node.js) |

## Editar

Para incluir questões, siga o formato de `js/dados/questoes-extra.js` e rode:

```
node tools/validar-dados.mjs
```

`guia.js` e `questoes-simulado.js` são gerados por `tools/converter.mjs`; as correções ficam em `tools/correcoes.mjs`.
