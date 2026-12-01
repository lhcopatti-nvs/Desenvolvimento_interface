# Registro de testes — Unidade 7: Portfólio de TI (Bootstrap + Vue)

Arquivo testado: `Portfolio_TI_Bootstrap_Vue-original.html`, exatamente como foi salvo pelo navegador.
Dependências: a página pede `./Portfólio de TI · Alex Martins_files/bootstrap.min.css` e `vue.global.prod.js.baixados`, que não estão na pasta. No teste, esses caminhos foram apontados para cópias locais do Bootstrap 5 e do Vue 3.

## Resultado

| Ação | Esperado | Observado | Status |
|---|---|---|---|
| Abrir a página | 6 projetos | 6 projetos encontrados | OK |
| Buscar Python | 4 projetos | 6 projetos (filtro não reage) | FALHA |
| Buscar evasao e selecionar Dados | 1 projeto | 6 projetos, todos visíveis | FALHA |
| Buscar Python e selecionar Web | Nenhum projeto | 6 projetos (filtro não reage) | FALHA |
| Clicar em Limpar filtros | Busca vazia, Todas, 6 projetos | Campos não são limpos (busca "Python", categoria "Web") | FALHA |

Grade responsiva (cartões estáticos com classes Bootstrap): 1 coluna em 360 px, 2 em 800 px, 3 em 1.024 px.

## Causa

O HTML salvo é a página já renderizada pelo Vue. Os cartões, o status e os campos estão como texto e atributos fixos, sem `v-for`, `v-model` e `@input`. Quando o Vue monta sobre esse HTML, não há template para ligar aos dados. O script `projetos` e as propriedades computadas existem, mas nada os usa na tela.

## Desafio do Monitor de disponibilidade

Não aplicado nesta cópia. Ao inserir o objeto em `projetos`, a lista não muda, porque não há `v-for` para renderizá-lo. O desafio depende do template Vue original, que não está no arquivo salvo.
