# Registro de testes — Unidade 6: Calculadora de Média (Bootstrap + Vue)

Regra: média = (nota1 + nota2) / 2; média ≥ 7 → Aprovado; senão → Em recuperação.
Ambiente: Chrome headless, `index.html` aberto como arquivo. Bootstrap 5.3.9 e Vue 3 carregados de cópias locais das mesmas versões.

| # | Entrada ou ação | Esperado | Obtido | Status |
|---|---|---|---|---|
| T1 | 8 e 6 | Média 7,0 · Aprovado | Média 7,0 · Aprovado | OK |
| T2 | 6,5 e 7 | Média 6,75 · Em recuperação | Média 6,75 · Em recuperação | OK |
| T3 | 0 e 10 | Média 5,0 · Em recuperação | Média 5,0 · Em recuperação | OK |
| T4 | Nota 1 vazia e nota 2 = 7 | Navegador solicita o preenchimento | "Please fill out this field." Sem mensagem na página | OK |
| T5 | Nota 1 = 11 | Navegador indica que 11 excede o limite | "Value must be less than or equal to 10." | OK |
| T6 | Alterar nota 1 depois de calcular | Mensagem anterior desaparece | Mensagem apagada (texto vazio) | OK |
| T7 | Diminuir para 360 px e ampliar para 1.024 px | Uma coluna até 768 px; duas a partir de 768 px | 360 px: 1 coluna. 1.024 px: 2 colunas | OK |

Console: nenhum erro nos testes T1 a T3.

Prints: `evidencias/` (aprovação, recuperação, limite, campo vazio, nota 11, tela estreita e tela larga).
