# Preparação para a arguição

Respostas curtas. Sempre aponte o código na tela ao responder.

## Prototipação

**Por que wireframe de baixa fidelidade?**
Rápido de fazer e mudar. Foco na organização, não em cor.

**Como organizou a interface?**
Ordem de prioridade: destaque (filme que estreia) → busca/filtro → grade de filmes → explicação → sobre.

**Por que modal e não outra página?**
Usuário não perde a posição na lista. Fecha e volta onde estava.

**Mudou algo do protótipo para o site?**
Sim. Entraram durante o desenvolvimento: pôster como fundo do topo (no lugar do balão "POW!"), rolo de quadrinhos animado no cabeçalho, pôsteres nos cards, capas das HQs no modal, contador de resultados e progresso "Pronto para o cinema!". Protótipo serve para organizar; o visual evolui testando.

## HTML

**O que é HTML semântico?**
Tags que dizem o significado do conteúdo (`header`, `nav`, `main`, `section`, `footer`) em vez de só `div`. Ajuda leitor de tela, SEO e organização.

**Por que os cards são `<button>`?**
Botão já recebe foco com Tab e responde a Enter/Espaço. `div` clicável não.

**Para que serve o `<dialog>`?**
Modal nativo. `showModal()` abre com fundo escuro (`::backdrop`), prende o foco e fecha com Esc.

**Para que `aria-pressed`, `aria-live`, `aria-labelledby`?**
- `aria-pressed`: diz ao leitor de tela qual filtro está ativo.
- `aria-live="polite"`: anuncia "X filmes encontrados" quando a busca muda.
- `aria-labelledby`: liga a seção ao seu título.

**Para que a classe `.sr`?**
Esconde visualmente o `label` da busca, mas leitor de tela ainda lê.

## CSS

**Seletores usados?**
Tag (`body`), classe (`.card`), id (`#busca`), descendente (`.topo nav a`), filho (`.card > :not(.capa)`), atributo (`.filtro[data-universo="marvel"]`), pseudo-classes (`:hover`, `:focus-visible`, `:not()`), pseudo-elementos (`::before`, `::after`, `::backdrop`, `::placeholder`).

**Grid ou Flexbox?**
- Grid: duas dimensões → grade de cards.
- Flexbox: uma dimensão → cabeçalho, controles, item da HQ.

**Como é o responsivo?**
- `repeat(auto-fill, minmax(220px, 1fr))`: número de colunas se ajusta sozinho.
- `clamp()`: fonte cresce/diminui com a tela.
- Media queries: 900px deixa o pôster do topo ocupando tudo e mais apagado atrás do texto; 600px força 2 colunas e empilha itens do modal.

**O que são variáveis CSS?**
`--destaque` etc. no `:root`. Muda num lugar, muda no site todo. Também uso `--c1`/`--c2` por card, definidas pelo JS, para cada filme ter seu gradiente.

**Como funcionam as animações?**
`@keyframes` define os quadros; `animation` aplica. `animation-delay` diferente em cada card (via JS) cria efeito cascata. `transition` suaviza o hover.

**Por que `prefers-reduced-motion`?**
Acessibilidade: pessoas com sensibilidade a movimento desligam animações no sistema; o site respeita.

## JavaScript

**Onde ficam os dados?**
`js/dados.js`: array `filmes` de objetos. Cada filme tem `id`, `titulo`, `ano`, `universo`, `cores`, `sinopse` e array `hqs`.

**Variáveis: `const` x `let`?**
- `const`: não é reatribuída (elementos do DOM, `estreia`, `timer`).
- `let`: muda (`universoAtual`, `lidos`).

**Principais funções?**
- `renderizarGrade()`: filtra e desenha os cards.
- `criarCard(filme)`: cria o botão do card.
- `abrirModal(filme)`: preenche e abre o modal.
- `marcarLido()` / `salvarLidos()`: atualiza e salva no localStorage.
- `atualizarContagem()`: calcula dias/horas/min/seg.

**Como funciona a busca?**
Evento `input` → `renderizarGrade()` → `filter()` mantém só filmes cujo título ou HQs contêm o termo (tudo em minúsculo com `toLowerCase()`).

**Como funciona o filtro?**
Clique → tira `.ativo` de todos, põe no clicado, lê `dataset.universo`, renderiza de novo.

**Como funciona a contagem?**
`estreia - new Date()` dá milissegundos. Divide por 1000 → segundos; `/86400` dias, `%86400/3600` horas, `%3600/60` minutos, `%60` segundos. `setInterval` repete a cada 1s. `padStart(2,"0")` põe zero à esquerda.

**O que é localStorage?**
Armazenamento do navegador em texto. Salvo com `JSON.stringify`, leio com `JSON.parse`. Persiste depois de fechar. `try/catch` evita erro se o navegador bloquear.

**Por que o `try/catch`?**
Se o storage estiver bloqueado ou com dado inválido, o site continua funcionando.

**O que acontece se não houver imagem?**
Evento `error` na `<img>` → `e.target.remove()`. Sobra o gradiente.

## DOM

**O que é o DOM?**
Representação da página como árvore de objetos que o JS pode ler e alterar.

**Como o JS altera a página?**
- Seleciona: `querySelector`.
- Cria: `createElement`.
- Preenche: `innerHTML`, `textContent`.
- Insere: `appendChild`.
- Muda estilo/estado: `classList.add/remove`, `style.setProperty`, `setAttribute`.

**`textContent` x `innerHTML`?**
`textContent` só texto (mais seguro). `innerHTML` interpreta HTML; uso só com meus próprios dados.

**Por que a grade é recriada ao fechar o modal?**
Evento `close` do dialog chama `renderizarGrade()` para atualizar o progresso nos cards.

**Como funciona o rolo de quadrinhos do cabeçalho?**
`.topo::before` tem a imagem `quadrinhos.jpg` repetida. `@keyframes rolo` muda `background-position` de `0` até `-480px` (largura de uma imagem). `linear infinite` → velocidade constante e loop sem emenda. `.topo::after` põe uma película escura para o menu ficar legível.

**Como é feito o fundo do topo?**
Três camadas dentro de `.hero-fundo`: `::before` = imagem desfocada (`filter: blur`) cobrindo tudo; `img` = pôster nítido com `mask-image` nas bordas e `zoom-lento`; `::after` = degradê escuro atrás do texto. `aria-hidden="true"` porque é decorativo.

**Como as capas aparecem nas HQs?**
Nome do arquivo segue padrão `img/hqs/<id do filme>-<posição>.jpg`. JS monta o caminho com template string. Sem arquivo → evento `error` remove a `<img>`.

## Pergunta coringa

**O que melhoraria?**
Imagens das capas, mais filmes, ordem de leitura sugerida, links para onde comprar/ler, modo claro.
