# Registro de testes — Unidade 6: Calculadora de Média (Bootstrap + Vue)

Regra: média = (nota1 + nota2) / 2; média ≥ 7 → Aprovado; senão → Em recuperação.
Ambiente: Chrome headless, `index.html` aberto como arquivo. Bootstrap 5.3.9 e Vue 3 carregados de cópias locais das mesmas versões.

| # | Entrada | Esperado | Obtido | Status |
|---|---|---|---|---|
| T1 | 8 e 6 | Média 7,0 · Aprovado | Média 7,0 · Aprovado | OK |
| T2 | 6,5 e 7 | Média 6,75 · Em recuperação | Média 6,75 · Em recuperação | OK |
| T3 | 0 e 10 | Média 5,0 · Em recuperação | Média 5,0 · Em recuperação | OK |
| T4 | Nota 1 vazia e nota 2 = 7 | Envio bloqueado pelo navegador (`required`) | Bloqueado: "Please fill out this field." Mensagem não aparece | OK |
| T5 | Nota 1 = 11 | Envio bloqueado pelo navegador (`max="10"`) | Bloqueado: "Value must be less than or equal to 10." | OK |

Console: nenhum erro nos testes T1 a T3.

Prints: `evidencias/`.
