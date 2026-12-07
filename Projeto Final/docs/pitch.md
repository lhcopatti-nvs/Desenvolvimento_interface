# Roteiro do pitch — 3 minutos

> ~400 palavras. Ensaie com cronômetro. Site aberto no navegador.

## 1. Proposta (0:00–0:35)

"Daqui a 10 dias estreia Vingadores: Doomsday. Muita gente vai sair do cinema sem saber quem é o Doutor Destino, porque essa história vem dos quadrinhos. Mas são mais de 60 anos de HQ, ninguém sabe por onde começar.

Por isso fiz o **Leia Antes**: você escolhe o filme e o site mostra quais quadrinhos ler antes — o que é essencial e o que é opcional."

## 2. Protótipo (0:35–1:05)

*(mostrar `prototipo/wireframe.svg`)*

"Comecei por um wireframe de baixa fidelidade com três telas: a home, o modal com as HQs e a versão mobile. Defini primeiro onde fica cada coisa: destaque no topo, busca e filtro acima da grade, e o detalhe abrindo num modal pra pessoa não perder o contexto."

## 3. Demonstração + design e usabilidade (1:05–2:05)

*(mostrar o site)*

- "No topo, o filme que vai estrear, com **contagem regressiva**."
- *(digitar "batman" na busca)* "A busca filtra em tempo real, por filme ou por HQ."
- *(clicar em Marvel / DC)* "Filtro por universo."
- *(abrir um card)* "Cada HQ tem selo **essencial** ou **opcional**, autores e o motivo de ler."
- *(marcar "Já li")* "Marco o que já li, a barra de progresso atualiza e fica salvo mesmo fechando o navegador."

"Visual inspirado em HQ: contorno preto, sombra dura, retícula de pontos, fonte de quadrinho e um rolo de quadrinhos passando no cabeçalho. Cada filme tem o pôster e cada HQ a capa. Amarelo como destaque por ter alto contraste. Pensando em acessibilidade: tudo funciona por teclado, tem link para pular conteúdo, labels nos campos e respeito à opção de reduzir animações."

*(se der tempo: diminuir a janela para mostrar o responsivo)*

## 4. HTML, CSS e JS (2:05–2:50)

- **HTML**: "semântico — header, nav, main, section, footer e o elemento dialog para o modal."
- **CSS**: "variáveis, Grid para os cards, Flexbox no layout, media queries para celular e animações com keyframes."
- **JavaScript**: "os filmes ficam num array de objetos. Uso filter para busca e filtro, createElement para montar os cards no DOM, addEventListener para clique, input e change, localStorage para salvar o progresso e setInterval na contagem."

## 5. Fechamento (2:50–3:00)

"Com o Leia Antes, você chega no cinema entendendo cada referência. Obrigado!"
