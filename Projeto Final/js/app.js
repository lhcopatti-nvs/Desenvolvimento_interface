// ===== Elementos do DOM =====
const grade = document.querySelector("#grade");
const busca = document.querySelector("#busca");
const filtros = document.querySelectorAll(".filtro");
const contador = document.querySelector("#contador");
const modal = document.querySelector("#modal");
const modalLista = document.querySelector("#modal-lista");

// ===== Estado =====
let universoAtual = "todos";
let lidos = carregarLidos(); // lista de chaves "idFilme-indiceHQ"

// ===== localStorage: salva quais HQs o usuário já leu =====
function carregarLidos() {
  try {
    return JSON.parse(localStorage.getItem("lidos")) || [];
  } catch {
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

function chave(filme, indice) {
  return filme.id + "-" + indice;
}

function progresso(filme) {
  const feitos = filme.hqs.filter((hq, i) => lidos.includes(chave(filme, i))).length;
  return { feitos, total: filme.hqs.length };
}

// ===== Grade de filmes =====
function renderizarGrade() {
  const termo = busca.value.trim().toLowerCase();

  const lista = filmes.filter((filme) => {
    const noUniverso = universoAtual === "todos" || filme.universo === universoAtual;
    const textoBusca = (filme.titulo + " " + filme.hqs.map((hq) => hq.titulo + " " + hq.original).join(" ")).toLowerCase();
    return noUniverso && textoBusca.includes(termo);
  });

  grade.innerHTML = "";
  contador.textContent = lista.length + (lista.length === 1 ? " filme encontrado" : " filmes encontrados");

  if (lista.length === 0) {
    grade.innerHTML = '<p class="vazio">Nenhum filme encontrado. Tente outro nome.</p>';
    return;
  }

  lista.forEach((filme, i) => grade.appendChild(criarCard(filme, i)));
}

function criarCard(filme, i) {
  const { feitos, total } = progresso(filme);
  const card = document.createElement("button");
  card.type = "button";
  card.className = "card " + filme.universo;
  card.style.setProperty("--c1", filme.cores[0]);
  card.style.setProperty("--c2", filme.cores[1]);
  card.style.animationDelay = i * 70 + "ms";

  card.innerHTML = `
    <img class="capa" src="img/${filme.id}.jpg" alt="">
    <span class="selo">${filme.universo === "marvel" ? "Marvel" : "DC"}</span>
    <h3>${filme.titulo} (${filme.ano})</h3>
    <p>${total} ${total === 1 ? "HQ" : "HQs"} · ${feitos} ${feitos === 1 ? "lida" : "lidas"}</p>
    <div class="barra"><span style="width:${(feitos / total) * 100}%"></span></div>
  `;

  // sem imagem na pasta img/ → remove e fica o gradiente
  card.querySelector(".capa").addEventListener("error", (e) => e.target.remove());
  card.addEventListener("click", () => abrirModal(filme));
  return card;
}

// ===== Modal com as HQs =====
function abrirModal(filme) {
  modal.style.setProperty("--c1", filme.cores[0]);
  modal.style.setProperty("--c2", filme.cores[1]);
  document.querySelector("#modal-selo").textContent = filme.universo === "marvel" ? "Marvel" : "DC";
  document.querySelector("#modal-selo").className = "selo " + filme.universo;
  document.querySelector("#modal-titulo").textContent = filme.titulo + " (" + filme.ano + ")";
  document.querySelector("#modal-sinopse").textContent = filme.sinopse;

  modalLista.innerHTML = "";
  filme.hqs.forEach((hq, i) => {
    const item = document.createElement("li");
    item.className = "hq " + hq.nivel;
    const id = "hq-" + chave(filme, i);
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

    // sem capa em img/hqs/ → remove a imagem
    item.querySelector(".hq-capa").addEventListener("error", (e) => e.target.remove());

    item.querySelector("input").addEventListener("change", (e) => {
      marcarLido(filme, i, e.target.checked);
      atualizarProgressoModal(filme);
    });

    modalLista.appendChild(item);
  });

  atualizarProgressoModal(filme);
  modal.showModal();
}

function marcarLido(filme, indice, marcado) {
  const k = chave(filme, indice);
  lidos = lidos.filter((item) => item !== k);
  if (marcado) lidos.push(k);
  salvarLidos();
}

function atualizarProgressoModal(filme) {
  const { feitos, total } = progresso(filme);
  document.querySelector("#modal-barra").style.width = (feitos / total) * 100 + "%";
  document.querySelector("#modal-progresso").textContent =
    feitos === total ? "Pronto para o cinema! 🍿" : feitos + " de " + total + " HQs lidas";
}

// ===== Eventos =====
busca.addEventListener("input", renderizarGrade);

filtros.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtros.forEach((b) => {
      b.classList.remove("ativo");
      b.setAttribute("aria-pressed", "false");
    });
    botao.classList.add("ativo");
    botao.setAttribute("aria-pressed", "true");
    universoAtual = botao.dataset.universo;
    renderizarGrade();
  });
});

modal.querySelector(".fechar").addEventListener("click", () => modal.close());

// clique fora da caixa (no fundo escuro) fecha
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

// ao fechar, atualiza os cards (progresso pode ter mudado)
modal.addEventListener("close", renderizarGrade);

document.querySelector("#btn-destaque").addEventListener("click", () => {
  abrirModal(filmes.find((f) => f.destaque));
});

// ===== Contagem regressiva =====
const estreia = new Date("2026-12-18T00:00:00-03:00");

function doisDigitos(n) {
  return String(n).padStart(2, "0");
}

function atualizarContagem() {
  const diferenca = estreia - new Date();

  if (diferenca <= 0) {
    document.querySelector(".contagem").textContent = "Já nos cinemas!";
    clearInterval(timer);
    return;
  }

  const segundosTotais = Math.floor(diferenca / 1000);
  document.querySelector("#dias").textContent = doisDigitos(Math.floor(segundosTotais / 86400));
  document.querySelector("#horas").textContent = doisDigitos(Math.floor((segundosTotais % 86400) / 3600));
  document.querySelector("#minutos").textContent = doisDigitos(Math.floor((segundosTotais % 3600) / 60));
  document.querySelector("#segundos").textContent = doisDigitos(segundosTotais % 60);
}

const timer = setInterval(atualizarContagem, 1000);
atualizarContagem();

// ===== Início =====
renderizarGrade();
