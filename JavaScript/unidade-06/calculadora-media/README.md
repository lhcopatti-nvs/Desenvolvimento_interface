# Calculadora de Média — Unidade 6 (Bootstrap + Vue)

## Integrantes

- Luis Henrique Roosevelt Copatti
- [nome completo do colega de dupla]

## Como executar

1. Baixe o repositório ou a pasta `calculadora-media`.
2. Abra `index.html` no navegador.
3. A página carrega Bootstrap e Vue pela internet (CDN), então é preciso ter conexão.
4. Digite duas notas de 0 a 10 e clique em **Calcular**.

Regra: média = (nota 1 + nota 2) / 2. A partir de 7,0 a situação é **Aprovado**; abaixo disso, **Em recuperação**.

## Testes

Os resultados estão em [registro-de-testes.md](registro-de-testes.md). Resumo:

| Entrada | Resultado observado |
|---|---|
| 8 e 6 | Média 7,0 · Aprovado |
| 6,5 e 7 | Média 6,75 · Em recuperação |
| 0 e 10 | Média 5,0 · Em recuperação |
| 11 em uma nota | Navegador bloqueia: valor acima de 10 |
| Campo vazio | Navegador pede o preenchimento |
| Alterar nota após calcular | Mensagem anterior desaparece |

## Responsividade

- Tela estreita (360 px): os campos ocupam a largura toda, um abaixo do outro. Captura: [print-tela-estreita-360px.png](evidencias/print-tela-estreita-360px.png).
- Tela larga (1.024 px): a partir de 768 px, os campos ficam lado a lado, em metade da linha cada. Captura: [print-tela-larga-1024px.png](evidencias/print-tela-larga-1024px.png).
- A mudança vem das classes `col-12 col-md-6` do Bootstrap.
