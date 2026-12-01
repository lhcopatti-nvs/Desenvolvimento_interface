# Respostas — Unidades 6 e 7

## Unidade 6 — Calculadora de Média

1. **Média de 5 e 7:** (5 + 7) ÷ 2 = 6. A mensagem esperada é "Média 6,0 · Em recuperação", porque 6 é menor que 7.
2. **Classe do Bootstrap que organizou os campos:** `col-12 col-md-6`. Cada campo ocupa a linha toda no celular e metade da linha em telas maiores.
3. **Instrução do Vue que chamou o cálculo:** `@submit.prevent="calcular"`. Ao enviar o formulário, chama a função `calcular`, e o `.prevent` impede a página de recarregar.

## Unidade 7 — Portfólio de TI

4. **Trecho que organiza três cartões por linha em telas largas:**
   - Bootstrap + Vue: a classe `row-cols-lg-3` na área da lista, que cria três colunas a partir de 992 px.
   - HTML, CSS e JS: no CSS, dentro de `@media (min-width: 992px)`, a regra `grid-template-columns: repeat(3, minmax(0, 1fr))`.
5. **O que atualiza a lista quando a categoria muda:**
   - Bootstrap + Vue: o usuário troca a categoria (evento), o valor guardado pela aplicação muda (estado), o Vue recalcula a lista filtrada e atualiza a tela (DOM).
   - HTML, CSS e JS: o evento `change` da categoria chama `atualizarProjetos`, que mostra ou esconde cada cartão no DOM alterando `hidden`, e atualiza o texto da contagem.

## Discussão em dupla — três cenários

6. **Padaria** (site que precisa funcionar no celular e sair amanhã): HTML + Bootstrap. Monta rápido uma página responsiva, com componentes e grade prontos.
7. **Painel financeiro** (gráficos e atualizações periódicas): Vue ou React + Chart.js + fetch() ou Axios. Os dados mudam em vários pontos da tela, então um framework cuida da atualização. Chart.js desenha os gráficos, e fetch() ou Axios buscam os dados da API.
8. **Sistema de 2015** (erro em um menu): investigar antes de mudar. Primeiro identificar as versões e procurar código jQuery ou plugins do Bootstrap que o sistema já usa. Só depois propor a correção, sem trocar dependências às cegas.
