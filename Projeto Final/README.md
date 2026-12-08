# Leia Antes — HQs para entender o filme

Projeto Final · Desenvolvimento de Interfaces Web · Luis Henrique Roosevelt Copatti · 2026

## 🔗 [Acessar o site](https://lhcopatti-nvs.github.io/Desenvolvimento_interface/Projeto%20Final/) · 🎬 [Assistir ao vídeo](https://lhcopatti-nvs.github.io/Desenvolvimento_interface/Projeto%20Final/video/video-apresentacao.mp4)

## Proposta

Muita gente assiste a filmes da Marvel e da DC sem entender referências que vêm dos quadrinhos. O **Leia Antes** mostra, para cada filme, quais HQs ler antes:

- **Essencial**: leia antes do filme.
- **Opcional**: aprofunda a história.

Destaque: **Vingadores: Doomsday**, que estreia em 18/12/2026, com contagem regressiva.

## Como abrir

Abrir `index.html` no navegador. Não precisa instalar nada.

## Estrutura

```
Projeto Final/
├── index.html          → estrutura da página (HTML5 semântico)
├── css/style.css       → estilo, animações e responsividade
├── js/dados.js         → lista de filmes e HQs (array de objetos)
├── js/app.js           → busca, filtro, modal, progresso, contagem
├── img/                → imagens opcionais dos filmes (<id>.jpg)
├── prototipo/wireframe.svg → protótipo das telas
├── video/video-apresentacao.mp4 → vídeo de apresentação (pitch)
└── docs/               → roteiro do pitch e preparação da arguição
```

## Etapas do desenvolvimento

1. **Ideia**: site que liga filmes a quadrinhos, aproveitando a estreia de Doomsday.
2. **Protótipo**: wireframe de baixa fidelidade com 3 telas (home desktop, modal, mobile) → `prototipo/wireframe.svg`.
3. **Dados**: escolha de 12 filmes famosos com HQs de origem ou de base da história.
4. **HTML**: estrutura semântica (`header`, `nav`, `main`, `section`, `footer`, `dialog`).
5. **CSS**: identidade visual de HQ, layout com Grid/Flexbox, responsivo.
6. **JavaScript**: interatividade com eventos e manipulação do DOM.
7. **Testes**: desktop, celular, navegação só com teclado.

## Decisões de UX/UI

| Decisão | Motivo |
|---|---|
| Filme em destaque no topo | Gancho: o filme que está para estrear |
| Busca + filtro Marvel/DC | Achar o filme rápido |
| Card com barra de progresso | Feedback visual imediato |
| Modal em vez de nova página | Usuário não perde o contexto |
| Essencial x Opcional | Hierarquia clara do que ler primeiro |
| Estilo HQ (contorno preto, sombra dura, retícula, fonte Bangers) | Combina com o tema |
| Amarelo como cor de destaque | Alto contraste com o fundo escuro |
| Pôster do filme como fundo do topo | Impacto visual e contexto do filme em destaque |
| Rolo de quadrinhos no cabeçalho | Reforça o tema HQ sem atrapalhar a leitura (película escura por cima) |
| Pôster em cada card e capa em cada HQ | Usuário reconhece o filme/HQ pela imagem |
| Ano ao lado do título | Leitura clara, mesmo destaque do nome |

## Usabilidade e acessibilidade

- `lang="pt-BR"` e `meta viewport`.
- Link "Pular para os filmes" para quem navega por teclado.
- Cards são `<button>` → funcionam com Tab e Enter.
- `:focus-visible` com contorno amarelo.
- `<dialog>` nativo: Esc fecha, foco fica preso no modal.
- `label` na busca e nos checkboxes; `aria-pressed` nos filtros; `aria-live` no contador de resultados.
- Contraste alto (texto claro em fundo escuro).
- `prefers-reduced-motion`: desliga animações para quem configurou isso no sistema.

## HTML5 semântico

`header`, `nav`, `main`, `section` (com `aria-labelledby`), `footer`, `dialog`, `ol`/`li` para listas, títulos `h1` → `h2` → `h3` em ordem.

## CSS

- Variáveis (`:root`) para cores e fontes.
- **Grid** na grade de cards (`repeat(auto-fill, minmax(220px, 1fr))`) e nos passos.
- **Flexbox** no cabeçalho, controles e itens do modal.
- `clamp()` para títulos fluidos.
- Media queries em 900px e 600px (2 colunas no celular).
- Animações: `@keyframes` (`rolo`: quadrinhos passando no cabeçalho; `zoom-lento`: pôster do topo; `surgir`: entrada dos cards; `subir`: modal) e `transition` no hover.
- Pseudo-elementos `::before`/`::after` para retícula e degradê nos cards, rolo de quadrinhos no cabeçalho e camadas do fundo do topo (imagem desfocada + película escura).
- `mask-image` para o pôster do topo se misturar ao fundo, `filter: blur()` na camada desfocada.

## JavaScript e DOM

| Recurso | Onde |
|---|---|
| `querySelector` / `querySelectorAll` | pegar elementos |
| `addEventListener('input')` | busca em tempo real |
| `addEventListener('click')` | filtros, cards, fechar modal |
| `addEventListener('change')` | checkbox "Já li" |
| `filter()`, `forEach()`, `map()`, `find()` | trabalhar com o array de filmes |
| `createElement` + `appendChild` + `innerHTML` | criar cards e itens do modal |
| `classList`, `setAttribute`, `style.setProperty` | mudar classe, aria e cores |
| `dialog.showModal()` / `close()` | abrir/fechar modal |
| `localStorage` | salvar HQs lidas |
| `setInterval` + `Date` | contagem regressiva |

## Imagens

Coloque imagens em `img/` com o `id` do filme (`doomsday.jpg`, `superman.jpg`, `batman.jpg`, `aranha.jpg`, `guerra-infinita.jpg`, `guerra-civil.jpg`, `pantera.jpg`, `coringa.jpg`, `mulher-maravilha.jpg`, `liga.jpg`, `xmen.jpg`, `supergirl.jpg`). Se a imagem não existir, o JS remove a tag e fica o gradiente.

Capas das HQs ficam em `img/hqs/` com o nome `<id do filme>-<posição da HQ>.jpg`, começando em 0 (ex.: `doomsday-1.jpg` = 2ª HQ do Doomsday, Guerras Secretas). Sem capa, o item aparece só com texto.

## Aviso

Projeto acadêmico sem fins comerciais. Personagens e títulos pertencem às suas editoras.
