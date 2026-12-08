// app.js - parte interativa do site
// Os filmes vêm do dados.js, que é carregado antes deste arquivo.

// ===== Elementos da página =====
// Pego os elementos do HTML para usar no JS.
const grade = document.querySelector("#grade");             // onde ficam os cards
const busca = document.querySelector("#busca");             // campo de busca
const filtros = document.querySelectorAll(".filtro");       // botões Todos / Marvel / DC
const contador = document.querySelector("#contador");       // "X filmes encontrados"
const modal = document.querySelector("#modal");             // janela das HQs
const modalLista = document.querySelector("#modal-lista");  // lista de HQs dentro do modal

// ===== Variáveis que mudam =====
let universoAtual = "todos";  // filtro escolhido
let lidos = carregarLidos();  // HQs marcadas como lidas, ex: ["batman-0"]

// ===== Salvar no navegador (localStorage) =====
// Pega a lista de HQs lidas salva no navegador.
// localStorage só guarda texto, por isso uso JSON.parse para virar array de novo.
function carregarLidos() {
  try {
    return JSON.parse(localStorage.getItem("lidos")) || [];
  } catch {
    return []; // se der erro, começa vazio
  }
}

// Salva a lista no navegador (JSON.stringify transforma o array em texto).
function salvarLidos() {
  try {
    localStorage.setItem("lidos", JSON.stringify(lidos));
  } catch {
    // se o navegador bloquear, só não salva
  }
}

// Cria um nome único para cada HQ: "filme-posição" (ex: "batman-0").
// Também é o nome da imagem da capa.
function chave(filme, indice) {
  return filme.id + "-" + indice;
}

// Conta quantas HQs do filme já foram lidas.
function progresso(filme) {
  const feitos = filme.hqs.filter((hq, i) => lidos.includes(chave(filme, i))).length;
  return { feitos, total: filme.hqs.length };
}

// ===== Grade de filmes =====
// Filtra os filmes pela busca e pelo filtro e desenha os cards.
function renderizarGrade() {
  // texto digitado, em minúsculo para não importar maiúscula/minúscula
  const termo = busca.value.trim().toLowerCase();

  // filter deixa só os filmes que passam nas duas condições
  const lista = filmes.filter((filme) => {
    // 1) é do universo escolhido
    const noUniverso = universoAtual === "todos" || filme.universo === universoAtual;
    // 2) o texto aparece no nome do filme ou de alguma HQ
    const textoBusca = (filme.titulo + " " + filme.hqs.map((hq) => hq.titulo + " " + hq.original).join(" ")).toLowerCase();
    return noUniverso && textoBusca.includes(termo);
  });

  grade.innerHTML = ""; // limpa a grade
  contador.textContent = lista.length + (lista.length === 1 ? " filme encontrado" : " filmes encontrados");

  // se não achou nada, mostra aviso
  if (lista.length === 0) {
    grade.innerHTML = '<p class="vazio">Nenhum filme encontrado. Tente outro nome.</p>';
    return;
  }

  // cria um card para cada filme e coloca na grade
  lista.forEach((filme, i) => grade.appendChild(criarCard(filme, i)));
}

// Cria o card de um filme.
function criarCard(filme, i) {
  const { feitos, total } = progresso(filme);

  // uso button para funcionar com Tab e Enter (acessibilidade)
  const card = document.createElement("button");
  card.type = "button";
  card.className = "card " + filme.universo; // classe marvel ou dc
  // cores do gradiente do card (aparece se não tiver pôster)
  card.style.setProperty("--c1", filme.cores[0]);
  card.style.setProperty("--c2", filme.cores[1]);
  // cada card aparece um pouco depois do outro
  card.style.animationDelay = i * 70 + "ms";

  // conteúdo do card (template string com as informações do filme)
  card.innerHTML = `
    <img class="capa" src="img/${filme.id}.jpg" alt="">
    <span class="selo">${filme.universo === "marvel" ? "Marvel" : "DC"}</span>
    <h3>${filme.titulo} (${filme.ano})</h3>
    <p>${total} ${total === 1 ? "HQ" : "HQs"} · ${feitos} ${feitos === 1 ? "lida" : "lidas"}</p>
    <div class="barra"><span style="width:${(feitos / total) * 100}%"></span></div>
  `;

  // se o pôster não existir, tira a imagem e fica o gradiente
  card.querySelector(".capa").addEventListener("error", (e) => e.target.remove());
  // clicou no card -> abre as HQs do filme
  card.addEventListener("click", () => abrirModal(filme));
  return card;
}

// ===== Modal com as HQs =====
// Preenche o modal com os dados do filme e abre.
function abrirModal(filme) {
  modal.style.setProperty("--c1", filme.cores[0]);
  modal.style.setProperty("--c2", filme.cores[1]);
  document.querySelector("#modal-selo").textContent = filme.universo === "marvel" ? "Marvel" : "DC";
  document.querySelector("#modal-selo").className = "selo " + filme.universo;
  document.querySelector("#modal-titulo").textContent = filme.titulo + " (" + filme.ano + ")";
  document.querySelector("#modal-sinopse").textContent = filme.sinopse;

  // cria um item da lista para cada HQ
  modalLista.innerHTML = "";
  filme.hqs.forEach((hq, i) => {
    const item = document.createElement("li");
    item.className = "hq " + hq.nivel; // essencial ou opcional
    const id = "hq-" + chave(filme, i);
    // checkbox já vem marcado se a HQ estiver na lista de lidas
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

    // se não tiver capa, tira a imagem
    item.querySelector(".hq-capa").addEventListener("error", (e) => e.target.remove());

    // marcou ou desmarcou "Já li" -> salva e atualiza a barra
    item.querySelector("input").addEventListener("change", (e) => {
      marcarLido(filme, i, e.target.checked);
      atualizarProgressoModal(filme);
    });

    modalLista.appendChild(item);
  });

  atualizarProgressoModal(filme);
  modal.showModal(); // abre o dialog (Esc fecha sozinho)
}

// Marca ou desmarca uma HQ como lida.
function marcarLido(filme, indice, marcado) {
  const k = chave(filme, indice);
  lidos = lidos.filter((item) => item !== k); // tira da lista
  if (marcado) lidos.push(k);                 // coloca de volta se marcou
  salvarLidos();
}

// Atualiza a barra e o texto de progresso do modal.
function atualizarProgressoModal(filme) {
  const { feitos, total } = progresso(filme);
  document.querySelector("#modal-barra").style.width = (feitos / total) * 100 + "%";
  document.querySelector("#modal-progresso").textContent =
    feitos === total ? "Pronto para o cinema! 🍿" : feitos + " de " + total + " HQs lidas";
}

// ===== Eventos =====
// busca em tempo real: roda a cada letra digitada
busca.addEventListener("input", renderizarGrade);

// filtros: deixa só o botão clicado ativo e filtra de novo
filtros.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtros.forEach((b) => {
      b.classList.remove("ativo");
      b.setAttribute("aria-pressed", "false");
    });
    botao.classList.add("ativo");
    botao.setAttribute("aria-pressed", "true");
    universoAtual = botao.dataset.universo; // lê o data-universo do botão
    renderizarGrade();
  });
});

// botão X fecha o modal
modal.querySelector(".fechar").addEventListener("click", () => modal.close());

// clicar fora da caixa (no fundo escuro) também fecha
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

// quando fecha, atualiza os cards (o progresso pode ter mudado)
modal.addEventListener("close", renderizarGrade);

// botão do topo: abre as HQs do filme em destaque (Doomsday)
document.querySelector("#btn-destaque").addEventListener("click", () => {
  abrirModal(filmes.find((f) => f.destaque));
});

// ===== Contagem regressiva =====
const estreia = new Date("2026-12-18T00:00:00-03:00"); // data da estreia

// deixa o número com 2 dígitos (5 vira "05")
function doisDigitos(n) {
  return String(n).padStart(2, "0");
}

function atualizarContagem() {
  // data da estreia - agora = tempo que falta (em milissegundos)
  const diferenca = estreia - new Date();

  // se já estreou, troca o texto e para o relógio
  if (diferenca <= 0) {
    document.querySelector(".contagem").textContent = "Já nos cinemas!";
    clearInterval(timer);
    return;
  }

  // transformo em segundos e separo em dias, horas, minutos e segundos
  // 1 dia = 86400 s, 1 hora = 3600 s, 1 minuto = 60 s (% pega o resto)
  const segundosTotais = Math.floor(diferenca / 1000);
  document.querySelector("#dias").textContent = doisDigitos(Math.floor(segundosTotais / 86400));
  document.querySelector("#horas").textContent = doisDigitos(Math.floor((segundosTotais % 86400) / 3600));
  document.querySelector("#minutos").textContent = doisDigitos(Math.floor((segundosTotais % 3600) / 60));
  document.querySelector("#segundos").textContent = doisDigitos(segundosTotais % 60);
}

// atualiza a contagem a cada 1 segundo
const timer = setInterval(atualizarContagem, 1000);
atualizarContagem(); // roda uma vez logo ao abrir

// ===== Início =====
renderizarGrade(); // mostra os filmes quando a página abre
