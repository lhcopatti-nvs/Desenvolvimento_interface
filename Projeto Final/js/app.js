/*
  =====================================================================
  app.js — toda a interatividade do site "Leia Antes"
  ---------------------------------------------------------------------
  Ordem do arquivo:
    1. Pega os elementos da página (DOM)
    2. Variáveis de estado (o que muda enquanto o usuário usa o site)
    3. localStorage (salvar quais HQs a pessoa já leu)
    4. Grade de filmes (busca, filtro, criação dos cards)
    5. Modal com as HQs de cada filme
    6. Eventos (o que acontece em cada clique / digitação)
    7. Contagem regressiva do Doomsday
    8. Início: desenha a grade pela primeira vez
  Os dados (filmes e HQs) ficam em js/dados.js, carregado ANTES deste
  arquivo no index.html — por isso a variável "filmes" já existe aqui.
  =====================================================================
*/

// ===== 1. Elementos do DOM =====
// querySelector pega UM elemento pelo seletor CSS (#id ou .classe).
// querySelectorAll pega TODOS que combinam (devolve uma lista).
// Uso const porque a referência ao elemento nunca muda.
const grade = document.querySelector("#grade");         // <div> onde os cards são inseridos
const busca = document.querySelector("#busca");         // campo de busca
const filtros = document.querySelectorAll(".filtro");   // botões Todos / Marvel / DC
const contador = document.querySelector("#contador");   // texto "X filmes encontrados"
const modal = document.querySelector("#modal");         // <dialog> que abre com as HQs
const modalLista = document.querySelector("#modal-lista"); // <ol> com as HQs dentro do modal

// ===== 2. Estado =====
// let porque esses valores MUDAM durante o uso.
let universoAtual = "todos";  // filtro escolhido: "todos", "marvel" ou "dc"
let lidos = carregarLidos();  // lista de HQs marcadas como lidas, ex.: ["batman-0", "aranha-1"]

// ===== 3. localStorage: salva quais HQs o usuário já leu =====
// localStorage guarda texto no navegador e NÃO apaga ao fechar a página.
// Como só guarda texto, uso JSON.stringify para salvar o array
// e JSON.parse para transformar de volta em array.
function carregarLidos() {
  try {
    // se ainda não existe nada salvo, getItem devolve null → usa []
    return JSON.parse(localStorage.getItem("lidos")) || [];
  } catch {
    // try/catch: se o navegador bloquear o storage ou o dado estiver
    // corrompido, o site não quebra — só começa com a lista vazia
    return [];
  }
}

function salvarLidos() {
  try {
    localStorage.setItem("lidos", JSON.stringify(lidos));
  } catch {
    // navegador bloqueou o storage: segue sem salvar
  }
}

// Cria um identificador único para cada HQ: "idDoFilme-posição".
// Ex.: a 1ª HQ do Batman = "batman-0". Usado no localStorage
// e também no nome do arquivo da capa (img/hqs/batman-0.jpg).
function chave(filme, indice) {
  return filme.id + "-" + indice;
}

// Conta quantas HQs de um filme já foram lidas.
// filter mantém só as HQs cuja chave está na lista "lidos";
// .length dá a quantidade.
function progresso(filme) {
  const feitos = filme.hqs.filter((hq, i) => lidos.includes(chave(filme, i))).length;
  return { feitos, total: filme.hqs.length };
}

// ===== 4. Grade de filmes =====
// Função principal: filtra a lista de filmes e desenha os cards na tela.
// É chamada no início, a cada letra digitada, a cada clique no filtro
// e quando o modal fecha.
function renderizarGrade() {
  // texto digitado, sem espaços nas pontas e em minúsculo
  // (minúsculo dos dois lados → "BATMAN" e "batman" dão o mesmo resultado)
  const termo = busca.value.trim().toLowerCase();

  // filter devolve um NOVO array só com os filmes que passam nas duas regras
  const lista = filmes.filter((filme) => {
    // regra 1: está no universo escolhido (ou o filtro é "todos")
    const noUniverso = universoAtual === "todos" || filme.universo === universoAtual;
    // regra 2: o termo aparece no título do filme OU no nome de alguma HQ
    // (map pega os nomes das HQs, join junta tudo num texto só)
    const textoBusca = (filme.titulo + " " + filme.hqs.map((hq) => hq.titulo + " " + hq.original).join(" ")).toLowerCase();
    return noUniverso && textoBusca.includes(termo);
  });

  // limpa a grade antes de desenhar de novo
  grade.innerHTML = "";
  // textContent troca só o texto do elemento
  contador.textContent = lista.length + (lista.length === 1 ? " filme encontrado" : " filmes encontrados");

  // nenhum resultado → mostra mensagem e para a função
  if (lista.length === 0) {
    grade.innerHTML = '<p class="vazio">Nenhum filme encontrado. Tente outro nome.</p>';
    return;
  }

  // para cada filme: cria o card e insere dentro da grade (appendChild)
  lista.forEach((filme, i) => grade.appendChild(criarCard(filme, i)));
}

// Cria UM card de filme. Recebe o objeto do filme e sua posição (i).
function criarCard(filme, i) {
  const { feitos, total } = progresso(filme);

  // createElement cria um elemento novo (ainda fora da página).
  // Uso <button> e não <div> porque botão já funciona com Tab e Enter
  // (acessibilidade por teclado).
  const card = document.createElement("button");
  card.type = "button";
  // classList/className: a classe "marvel" ou "dc" muda a cor do selo no CSS
  card.className = "card " + filme.universo;
  // setProperty define variáveis CSS (--c1, --c2) só para este card:
  // são as cores do gradiente que aparece se não houver pôster
  card.style.setProperty("--c1", filme.cores[0]);
  card.style.setProperty("--c2", filme.cores[1]);
  // atraso diferente para cada card → efeito de "cascata" na animação de entrada
  card.style.animationDelay = i * 70 + "ms";

  // template string (crase) permite misturar HTML com variáveis ${...}
  card.innerHTML = `
    <img class="capa" src="img/${filme.id}.jpg" alt="">
    <span class="selo">${filme.universo === "marvel" ? "Marvel" : "DC"}</span>
    <h3>${filme.titulo} (${filme.ano})</h3>
    <p>${total} ${total === 1 ? "HQ" : "HQs"} · ${feitos} ${feitos === 1 ? "lida" : "lidas"}</p>
    <div class="barra"><span style="width:${(feitos / total) * 100}%"></span></div>
  `;
  // ? : é o operador ternário (um if/else em uma linha): singular ou plural

  // evento "error": se o pôster não existir na pasta img/,
  // remove a <img> e fica só o gradiente
  card.querySelector(".capa").addEventListener("error", (e) => e.target.remove());
  // evento "click": abre o modal com as HQs deste filme
  card.addEventListener("click", () => abrirModal(filme));
  return card;
}

// ===== 5. Modal com as HQs =====
// Preenche o <dialog> com os dados do filme clicado e abre.
function abrirModal(filme) {
  // cores do topo do modal = cores do filme
  modal.style.setProperty("--c1", filme.cores[0]);
  modal.style.setProperty("--c2", filme.cores[1]);
  // textContent: coloca só texto (mais seguro que innerHTML)
  document.querySelector("#modal-selo").textContent = filme.universo === "marvel" ? "Marvel" : "DC";
  document.querySelector("#modal-selo").className = "selo " + filme.universo;
  document.querySelector("#modal-titulo").textContent = filme.titulo + " (" + filme.ano + ")";
  document.querySelector("#modal-sinopse").textContent = filme.sinopse;

  // limpa a lista e cria um <li> para cada HQ
  modalLista.innerHTML = "";
  filme.hqs.forEach((hq, i) => {
    const item = document.createElement("li");
    // classe "essencial" ou "opcional" muda a cor da borda no CSS
    item.className = "hq " + hq.nivel;
    const id = "hq-" + chave(filme, i);
    // a capa segue o padrão img/hqs/<filme>-<posição>.jpg
    // o checkbox já vem marcado (checked) se a HQ está na lista "lidos"
    item.innerHTML = `
      <img class="hq-capa" src="img/hqs/${chave(filme, i)}.jpg" alt="Capa de ${hq.titulo}">
      <div class="hq-info">
        <span class="nivel">${hq.nivel}</span>
        <h3>${hq.titulo}</h3>
        <p class="meta">${hq.original} · ${hq.ano} · ${hq.autores}</p>
        <p>${hq.porque}</p>
      </div>
      <label class="lido" for="${id}">
        <input type="checkbox" id="${id}" ${lidos.includes(chave(filme, i)) ? "checked" : ""}>
        Já li
      </label>
    `;
    // label com "for" igual ao id do input → clicar no texto "Já li" marca o checkbox

    // sem capa em img/hqs/ → remove a imagem
    item.querySelector(".hq-capa").addEventListener("error", (e) => e.target.remove());

    // evento "change": dispara quando o checkbox é marcado/desmarcado
    item.querySelector("input").addEventListener("change", (e) => {
      marcarLido(filme, i, e.target.checked); // salva
      atualizarProgressoModal(filme);         // atualiza a barra na hora
    });

    modalLista.appendChild(item);
  });

  atualizarProgressoModal(filme);
  // showModal(): abre o <dialog> como modal — fundo escuro, foco preso
  // dentro dele e a tecla Esc fecha sozinha (recurso nativo do HTML)
  modal.showModal();
}

// Marca ou desmarca uma HQ como lida e salva no localStorage.
function marcarLido(filme, indice, marcado) {
  const k = chave(filme, indice);
  // primeiro remove a chave (evita duplicar)...
  lidos = lidos.filter((item) => item !== k);
  // ...e adiciona de volta só se estiver marcado
  if (marcado) lidos.push(k);
  salvarLidos();
}

// Atualiza a barra amarela e o texto de progresso dentro do modal.
function atualizarProgressoModal(filme) {
  const { feitos, total } = progresso(filme);
  // largura da barra em % = lidas / total × 100
  document.querySelector("#modal-barra").style.width = (feitos / total) * 100 + "%";
  document.querySelector("#modal-progresso").textContent =
    feitos === total ? "Pronto para o cinema! 🍿" : feitos + " de " + total + " HQs lidas";
}

// ===== 6. Eventos =====
// addEventListener("evento", função): quando o evento acontecer, roda a função.

// "input" dispara a cada letra digitada → busca em tempo real
busca.addEventListener("input", renderizarGrade);

// Filtros Todos / Marvel / DC
filtros.forEach((botao) => {
  botao.addEventListener("click", () => {
    // tira o destaque de todos os botões...
    filtros.forEach((b) => {
      b.classList.remove("ativo");
      b.setAttribute("aria-pressed", "false"); // avisa o leitor de tela que não está ativo
    });
    // ...e coloca só no clicado
    botao.classList.add("ativo");
    botao.setAttribute("aria-pressed", "true");
    // dataset lê o atributo data-universo="..." do HTML
    universoAtual = botao.dataset.universo;
    renderizarGrade();
  });
});

// botão X fecha o modal
modal.querySelector(".fechar").addEventListener("click", () => modal.close());

// clique fora da caixa (no fundo escuro) fecha:
// quando se clica no fundo, o alvo do clique (e.target) é o próprio <dialog>
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

// evento "close" do dialog: ao fechar, redesenha os cards
// (o progresso pode ter mudado enquanto o modal estava aberto)
modal.addEventListener("close", renderizarGrade);

// botão "Ver HQs do Doomsday" do topo:
// find devolve o PRIMEIRO filme com destaque: true (o Doomsday)
document.querySelector("#btn-destaque").addEventListener("click", () => {
  abrirModal(filmes.find((f) => f.destaque));
});

// ===== 7. Contagem regressiva =====
// Data da estreia com fuso de Brasília (-03:00)
const estreia = new Date("2026-12-18T00:00:00-03:00");

// Deixa sempre com 2 dígitos: 5 → "05"
function doisDigitos(n) {
  return String(n).padStart(2, "0");
}

function atualizarContagem() {
  // subtrair duas datas dá a diferença em MILISSEGUNDOS
  const diferenca = estreia - new Date();

  // já estreou → troca o texto e para o relógio
  if (diferenca <= 0) {
    document.querySelector(".contagem").textContent = "Já nos cinemas!";
    clearInterval(timer);
    return;
  }

  // ms → segundos
  const segundosTotais = Math.floor(diferenca / 1000);
  // 1 dia = 86400 s | 1 hora = 3600 s | 1 minuto = 60 s
  // % (resto da divisão) pega o que sobra depois de tirar os dias/horas/minutos
  document.querySelector("#dias").textContent = doisDigitos(Math.floor(segundosTotais / 86400));
  document.querySelector("#horas").textContent = doisDigitos(Math.floor((segundosTotais % 86400) / 3600));
  document.querySelector("#minutos").textContent = doisDigitos(Math.floor((segundosTotais % 3600) / 60));
  document.querySelector("#segundos").textContent = doisDigitos(segundosTotais % 60);
}

// setInterval roda a função a cada 1000 ms (1 segundo).
// Guardo em "timer" para poder parar depois com clearInterval.
const timer = setInterval(atualizarContagem, 1000);
atualizarContagem(); // roda uma vez já, sem esperar o 1º segundo

// ===== 8. Início =====
// desenha a grade assim que a página carrega
renderizarGrade();
