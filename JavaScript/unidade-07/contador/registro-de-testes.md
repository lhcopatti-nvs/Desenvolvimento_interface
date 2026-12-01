# Registro de testes — Unidade 7: Contador de cliques (JS puro × Vue)

Sequência prevista: 0 azul → 1 verde → 2 azul → 3 verde.

| Versão | Sequência observada | Previsão do 3º clique | Status |
|---|---|---|---|
| JavaScript puro (`contador-js.html`) | Cliques: 0 azul · 1 verde · 2 azul · 3 verde | verde | OK |
| Vue (`contador-vue.html`) | Cliques: 0 azul · 1 verde · 2 azul · 3 verde | verde | OK |

Console: nenhum erro nas duas versões.

Diferença observada: no JS puro, o `click` soma 1, escreve o novo texto e troca as classes do botão com `classList`. No Vue, `@click="contador++"` muda o estado, e o template recalcula texto e classe.

Prints: `evidencias/print-js-3-cliques.png` e `evidencias/print-vue-3-cliques.png`.
