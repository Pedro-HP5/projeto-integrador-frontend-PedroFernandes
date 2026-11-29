"use strict";
/*
 * Planejamento da lógica:
 * Tema: biblioteca pessoal PaperLog.
 * Entrada: array de obras salvo no localStorage.
 * Processamento: classificar status e notas, contar registros e calcular médias.
 * Saída: resumo da biblioteca, avaliações recentes e gráfico atualizados no DOM.
 */
const CHAVE_LOCAL = "paperlog-obras-v1";
const CHAVE_TRECHO_FAVORITO = "paperlog-trecho-favorito-v1";
const obrasIniciais = [
  {
    id: 1,
    titulo: "Omniscient Reader's Viewpoint",
    autor: "Sing-Shong",
    tipo: "Manhwa",
    nota: 10,
    status: "andamento",
    imagem: "assets/images/ORV_Cover.jpg",
    pagina:
      "pages/omniscient_reader_viewpoint/omniscientReaderViewpoint_BookPage.html",
    favorita: true,
    resenha:
      "Uma história que surpreende pelos personagens e pela maneira como suas relações se desenvolvem.",
    trecho: "Uma história pode mudar quando alguém decide continuar lendo.",
    origem: "Omniscient Reader's Viewpoint",
    atualizado: 1,
  },
  {
    id: 2,
    titulo: "SSS-Class Revival Hunter",
    autor: "Sinnoa",
    tipo: "Manhwa",
    nota: 9,
    status: "andamento",
    imagem: "assets/images/SSSCSH_Cover.jpg",
    pagina: "pages/sss_class_revival_hunter/sssClassHunter_BookPage.html",
    favorita: false,
    resenha: "Uma aventura que combina ação, humor e momentos emocionantes.",
    trecho: "",
    origem: "",
    atualizado: 2,
  },
  {
    id: 3,
    titulo: "Lord of the Mysteries",
    autor: "Cuttlefish That Loves Diving",
    tipo: "Novel",
    nota: 8.5,
    status: "concluida",
    imagem: "assets/images/LOTM_Cover.jpg",
    pagina: "pages/lord_of_the_mysteries/lordOfTheMysteries_BookPage.html",
    favorita: false,
    resenha:
      "Uma fantasia de atmosfera marcante, cheia de mistérios e descobertas.",
    trecho: "",
    origem: "",
    atualizado: 3,
  },
  {
    id: 4,
    titulo: "The Beginning After the End",
    autor: "TurtleMe",
    tipo: "Novel",
    nota: 0,
    status: "planejada",
    imagem: "assets/images/TBATE_Cover.jpg",
    pagina:
      "pages/the_beginning_after_the_end/theBeginningAfterTheEnd_BookPage.html",
    favorita: false,
    resenha: "",
    trecho: "",
    origem: "",
    atualizado: 4,
  },
  {
    id: 5,
    titulo: "Shadow Slave",
    autor: "Guiltythree",
    tipo: "Novel",
    nota: 0,
    status: "planejada",
    imagem: "assets/images/Shadow_Slave_Cover.jpg",
    pagina: "pages/shadow_slave/shadowSlave_BookPage.html",
    favorita: false,
    resenha: "",
    trecho: "",
    origem: "",
    atualizado: 5,
  },
];
function carregarObras() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE_LOCAL));
    if (!Array.isArray(dados)) return obrasIniciais.map((o) => ({ ...o }));
    return dados.map((o, i) => {
      const padrao = obrasIniciais.find((p) => p.titulo === o.titulo) || {};
      return {
        ...padrao,
        ...o,
        imagem: o.imagem || padrao.imagem || "",
        pagina: o.pagina || padrao.pagina || "",
        atualizado: o.atualizado || i + 1,
      };
    });
  } catch {
    return obrasIniciais.map((o) => ({ ...o }));
  }
}
let obras = carregarObras();
let obraSelecionada = null;
let idEmEdicao = null;
function classificarStatus(status) {
  switch (status) {
    case "concluida":
      return "Concluída";
    case "andamento":
      return "Em andamento";
    case "planejada":
      return "Quero ler";
    default:
      return "Status não definido";
  }
}
function resumirObras(lista) {
  const resumo = {
    total: 0,
    concluidas: 0,
    andamento: 0,
    planejadas: 0,
    notas: [],
    titulos: [],
  };
  for (const obra of lista) {
    resumo.total++;
    switch (obra.status) {
      case "concluida":
        resumo.concluidas++;
        break;
      case "andamento":
        resumo.andamento++;
        break;
      case "planejada":
        resumo.planejadas++;
        break;
      default:
        break;
    }
    const nota = Number(obra.nota);
    if (nota > 0) resumo.notas.push(nota);
  }
  let indice = 0;
  let somaComWhile = 0;
  while (indice < resumo.notas.length) {
    somaComWhile += resumo.notas[indice];
    indice++;
  }
  const titulos = lista.map((obra) => obra.titulo);
  const avaliadas = lista.filter((obra) => Number(obra.nota) > 0);
  const somaComReduce = avaliadas.reduce(
    (acumulador, obra) => acumulador + Number(obra.nota),
    0,
  );
  resumo.titulos = titulos;
  resumo.media = avaliadas.length ? somaComReduce / avaliadas.length : 0;
  resumo.somaNotas = somaComWhile;
  return resumo;
}
function salvarObras() {
  localStorage.setItem(CHAVE_LOCAL, JSON.stringify(obras));
}
function caminhoDoProjeto(c) {
  const pagina = document.body.dataset.page;

  if (pagina === "obra") {
    return `../../${c}`;
  }

  if (pagina === "biblioteca") {
    return `../${c}`;
  }

  return c;
}
function criarCapa(obra) {
  if (obra.imagem) {
    const img = document.createElement("img");
    img.src = obra.imagem.startsWith("data:")
      ? obra.imagem
      : caminhoDoProjeto(obra.imagem);
    img.alt = `Capa de ${obra.titulo}`;
    img.loading = "lazy";
    img.onerror = () => {
      img.replaceWith(criarPlaceholder(obra));
    };
    return img;
  }
  return criarPlaceholder(obra);
}
function criarPlaceholder(obra) {
  const s = document.createElement("span");
  s.className = "capa-placeholder";
  s.textContent = (obra.titulo || "?").slice(0, 1).toUpperCase();
  s.setAttribute("aria-label", `Sem capa cadastrada para ${obra.titulo}`);
  return s;
}
function obraPorPagina() {
  const nome =
    document.body.dataset.obra ||
    new URLSearchParams(location.search).get("id");
  return (
    obras.find((o) => String(o.id) === nome) ||
    obras.find((o) => o.slug === nome) ||
    obras.find((o) => o.titulo === nome)
  );
}
function renderizarCarrossel() {
  const area = document.querySelector("#carrossel-obras");
  if (!area) return;
  area.replaceChildren();
  const recentes = [...obras].sort(
    (a, b) => (b.atualizado || 0) - (a.atualizado || 0),
  );
  if (obraSelecionada === null && recentes.length)
    obraSelecionada = recentes[0].id;
  recentes.forEach((obra) => {
    const card = document.createElement("article");
    card.className = `card-obra${obra.id === obraSelecionada ? " selecionada" : ""}`;
    card.dataset.id = obra.id;
    const a = document.createElement("a");
    a.href = obra.pagina
      ? caminhoDoProjeto(obra.pagina)
      : `pages/obra.html?id=${encodeURIComponent(obra.id)}`;
    a.append(criarCapa(obra));
    const h = document.createElement("h3");
    h.textContent = obra.titulo;
    card.append(a, h);
    card.addEventListener("mouseenter", () =>
      card.classList.add("em-destaque"),
    );
    card.addEventListener("mouseleave", () =>
      card.classList.remove("em-destaque"),
    );
    card.addEventListener("focusin", () => card.classList.add("em-destaque"));
    card.addEventListener("focusout", () =>
      card.classList.remove("em-destaque"),
    );
    area.append(card);
  });
}
function renderizarResumo() {
  const t = document.querySelector("#total-obras");
  if (!t) return;
  const resumo = resumirObras(obras);
  t.textContent = resumo.total;
  document.querySelector("#obras-concluidas").textContent = resumo.concluidas;
  document.querySelector("#obras-andamento").textContent = resumo.andamento;
  const area = document.querySelector("#resenha-favorita");
  area.replaceChildren();
  const favoritas = obras.filter((o) => o.favorita);
  if (favoritas.length) {
    favoritas.forEach((fav) => {
      const box = document.createElement("div");
      box.className = "resenha-conteudo item-favorito";
      box.append(criarCapa(fav));
      const txt = document.createElement("div"),
        h = document.createElement("h4"),
        p = document.createElement("p");
      h.textContent = fav.titulo;
      p.textContent =
        fav.resenha ||
        "Obra marcada como favorita. Você ainda não escreveu uma resenha.";
      txt.append(h, p);
      box.append(txt);
      area.append(box);
    });
  } else
    area.textContent =
      "Marque uma obra como favorita na biblioteca para vê-la aqui.";
  const bloco = document.querySelector("#trecho-favorito");
  if (bloco) {
    bloco.replaceChildren();
    const idEscolhido = localStorage.getItem(CHAVE_TRECHO_FAVORITO);
    const trecho = obras.find((o) => String(o.id) === idEscolhido && o.trecho);
    const p = document.createElement("p");
    p.textContent = trecho
      ? `“${trecho.trecho}”`
      : "Escolha uma obra e marque um trecho como favorito na página dela para exibi-lo aqui.";
    bloco.append(p);
    if (trecho) {
      const c = document.createElement("cite");
      c.textContent = trecho.origem || trecho.titulo;
      bloco.append(c);
    }
  }
}
function renderizarAvaliacoes() {
  const area = document.querySelector("#avaliacoes-recentes");
  if (!area) return;
  area.replaceChildren();
  [...obras]
    .filter((o) => Number(o.nota) > 0)
    .sort((a, b) => (b.atualizado || 0) - (a.atualizado || 0))
    .slice(0, 5)
    .forEach((o) => {
      const item = document.createElement("article");
      item.className = "avaliacao";
      item.append(criarCapa(o));
      const h = document.createElement("h3"),
        p = document.createElement("p");
      h.textContent = o.titulo;
      p.textContent = `Minha nota: ${o.nota}/10`;
      item.append(h, p);
      area.append(item);
    });
}
function renderizarGrafico() {
  const svg = document.querySelector(".grafico-avaliacoes");
  if (!svg) return;
  const grupos = [
    { nome: "0–5", min: 0, max: 5 },
    { nome: "6–7", min: 6, max: 7 },
    { nome: "8–9", min: 8, max: 9 },
    { nome: "10", min: 10, max: 10 },
  ];
  const notas = obras.filter((o) => Number(o.nota) > 0);
  const counts = grupos.map(
    (g) =>
      notas.filter((o) => Number(o.nota) >= g.min && Number(o.nota) <= g.max)
        .length,
  );
  const max = Math.max(1, ...counts);
  svg.innerHTML = `<line x1="25" y1="150" x2="500" y2="150" stroke="#8f7856"/><g fill="#C6A15B">${counts
    .map((n, i) => {
      const h = n ? Math.max(4, (n / max) * 105) : 0;
      return `<rect x="${55 + i * 115}" y="${150 - h}" width="58" height="${h}" rx="5"/>`;
    })
    .join(
      "",
    )}</g><g fill="#EEE2D0" font-size="13" text-anchor="middle">${grupos.map((g, i) => `<text x="${84 + i * 115}" y="172">${g.nome}</text>`).join("")}</g><g fill="#E2C98F" font-size="12" text-anchor="middle">${counts.map((n, i) => `<text x="${84 + i * 115}" y="${Math.max(18, 143 - (n / max) * 105)}">${n}</text>`).join("")}</g>`;
  const desc = svg.querySelector("desc");
  if (desc)
    desc.textContent = counts
      .map((n, i) => `${grupos[i].nome}: ${n}`)
      .join("; ");
}
function criarCartao(o) {
  const card = document.createElement("article");
  card.className = "cartao-biblioteca";
  card.append(criarCapa(o));
  const h = document.createElement("h3");
  h.textContent = o.titulo;
  const p = document.createElement("p");
  p.textContent = `${o.autor || "Autor não informado"} · ${o.tipo} · ${o.nota || 0}/10`;
  const st = document.createElement("p");
  st.textContent = classificarStatus(o.status);
  const a = document.createElement("div");
  a.className = "acoes-cartao";
  const btn = (acao, label) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `botao-acao ${acao === "favoritar" ? "botao-favorito" : `botao-${acao}`}`;
    b.dataset.acao = acao;
    b.dataset.id = o.id;
    b.textContent = label;
    return b;
  };
  const fav = btn("favoritar", o.favorita ? "★ Favorita" : "☆ Favoritar");
  fav.setAttribute("aria-pressed", String(!!o.favorita));
  const edit = btn("editar", "Editar");
  const del = btn("remover", "Remover");
  a.append(fav, edit, del);
  const link = document.createElement("a");
  link.href = o.pagina
    ? caminhoDoProjeto(o.pagina)
    : `obra.html?id=${encodeURIComponent(o.id)}`;
  link.textContent = "Detalhes";
  card.append(h, p, st, a, link);
  return card;
}
function renderizarBiblioteca(lista = obras) {
  const grade = document.querySelector("#grade-biblioteca");
  if (!grade) return;
  grade.replaceChildren();
  lista.forEach((o) => grade.append(criarCartao(o)));
  document.querySelector("#mensagem-vazia").hidden = lista.length > 0;
  document.querySelector("#contador-biblioteca").textContent =
    `${lista.length} ${lista.length === 1 ? "obra" : "obras"}`;
  const tbody = document.querySelector("#tabela-obras");
  tbody.replaceChildren();
  lista.forEach((o) => {
    const tr = document.createElement("tr");
    [
      o.titulo,
      o.tipo,
      `${o.nota || 0}/10`,
      classificarStatus(o.status),
    ].forEach((v) => {
      const td = document.createElement("td");
      td.textContent = v;
      tr.append(td);
    });
    tbody.append(tr);
  });
}
function aplicarFiltros() {
  const texto = (
    document.querySelector("#filtro-busca")?.value || ""
  ).toLocaleLowerCase("pt-BR");
  const status = document.querySelector("#filtro-status")?.value || "todos",
    tipo = document.querySelector("#filtro-tipo")?.value || "todos";
  renderizarBiblioteca(
    obras.filter(
      (o) =>
        `${o.titulo} ${o.autor}`.toLocaleLowerCase("pt-BR").includes(texto) &&
        (status === "todos" || o.status === status) &&
        (tipo === "todos" || o.tipo === tipo),
    ),
  );
}
function preencherFormulario(o) {
  const f = document.querySelector("#form-obra");
  if (!f) return;
  idEmEdicao = o?.id ?? null;
  [
    "titulo",
    "autor",
    "tipo",
    "status",
    "nota",
    "resenha",
    "trecho",
    "origem",
  ].forEach((k) => {
    if (f.elements[k]) f.elements[k].value = o?.[k] ?? (k === "nota" ? 0 : "");
  });
  const titulo = f.querySelector(".titulo-formulario");
  if (titulo) titulo.textContent = o ? "Editar registro" : "Adicionar uma obra";
  const preview = f.querySelector("#preview-capa");
  if (preview) {
    preview.replaceChildren();
    if (o?.imagem) {
      const img = document.createElement("img");
      img.src = o.imagem.startsWith("data:")
        ? o.imagem
        : caminhoDoProjeto(o.imagem);
      img.alt = "Capa atual";
      preview.append(img);
      const span = document.createElement("span");
      span.textContent = "Capa atual. Escolha outro arquivo para substituí-la.";
      preview.append(span);
    } else preview.textContent = "Nenhuma capa selecionada.";
  }
  if (f.elements.imagem) f.elements.imagem.value = "";
  if (f.elements["remover-imagem"])
    f.elements["remover-imagem"].checked = false;
  const submit = f.querySelector("[type=submit]");
  if (submit)
    submit.textContent = o ? "Salvar alterações" : "Adicionar à biblioteca";
  document.querySelector("#feedback-formulario").textContent = o
    ? `Editando: ${o.titulo}`
    : "";
  f.scrollIntoView({ behavior: "smooth", block: "start" });
}
function lerImagem(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      reject(new Error("Escolha um arquivo de imagem."));
      return;
    }
    if (file.size > 1500000) {
      reject(
        new Error(
          "A imagem deve ter até 1,5 MB para ser salva com segurança no navegador.",
        ),
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Não foi possível ler a imagem."));
    reader.readAsDataURL(file);
  });
}
async function salvarFormulario(e) {
  e.preventDefault();
  const f = e.currentTarget,
    d = new FormData(f);
  const imagemInput = f.elements.imagem;
  let imagemAtual = obras.find((o) => o.id === idEmEdicao)?.imagem || "";
  try {
    const novaImagem = await lerImagem(imagemInput?.files?.[0]);
    if (f.elements["remover-imagem"]?.checked) imagemAtual = "";
    else if (novaImagem) imagemAtual = novaImagem;
  } catch (err) {
    document.querySelector("#feedback-formulario").textContent = err.message;
    return;
  }
  const registro = {
    id: idEmEdicao ?? Date.now(),
    titulo: String(d.get("titulo") || "").trim(),
    autor: String(d.get("autor") || "").trim(),
    tipo: String(d.get("tipo") || "Novel"),
    nota: Number(d.get("nota") || 0),
    status: String(d.get("status") || "planejada"),
    imagem: imagemAtual,
    pagina: obras.find((o) => o.id === idEmEdicao)?.pagina || "",
    favorita: obras.find((o) => o.id === idEmEdicao)?.favorita || false,
    resenha: String(d.get("resenha") || "").trim(),
    trecho: String(d.get("trecho") || "").trim(),
    origem: String(d.get("origem") || "").trim(),
    atualizado: Date.now(),
  };
  if (!registro.titulo || registro.nota < 0 || registro.nota > 10) return;
  const i = obras.findIndex((o) => o.id === idEmEdicao);
  if (i >= 0) obras[i] = registro;
  else obras.push(registro);
  salvarObras();
  f.reset();
  idEmEdicao = null;
  const tit = f.querySelector(".titulo-formulario");
  if (tit) tit.textContent = "Adicionar uma obra";
  f.querySelector("[type=submit]").textContent = "Adicionar à biblioteca";
  document.querySelector("#feedback-formulario").textContent =
    `${registro.titulo} foi salvo.`;
  atualizarPagina();
}
function atualizarPagina() {
  renderizarResumo();
  renderizarCarrossel();
  renderizarAvaliacoes();
  renderizarGrafico();
  renderizarBiblioteca();
  const atual = obraPorPagina();
  if (atual) renderizarPaginaObra(atual);
}
function renderizarPaginaObra(o) {
  const capa = document.querySelector("#capa-detalhe");
  if (capa) {
    capa.replaceChildren(criarCapa(o));
  }
  const set = (id, v) => {
    const el = document.querySelector(id);
    if (el) el.textContent = v;
  };
  set("#titulo-detalhe", o.titulo);
  set("#autor-detalhe", o.autor || "Autor não informado");
  set("#tipo-detalhe", o.tipo);
  set("#nota-detalhe", `${o.nota || 0}/10`);
  set("#status-detalhe", classificarStatus(o.status));
  set(
    "#resenha-detalhe",
    o.resenha || "Você ainda não registrou uma resenha para esta obra.",
  );
  set("#trecho-detalhe", o.trecho || "Nenhum trecho favorito registrado.");
  set("#origem-detalhe", o.origem || "");
  let trechoBtn = document.querySelector("#definir-trecho-favorito");
  if (!trechoBtn) {
    const alvo = document.querySelector("#trecho-detalhe");
    if (alvo) {
      trechoBtn = document.createElement("button");
      trechoBtn.type = "button";
      trechoBtn.id = "definir-trecho-favorito";
      trechoBtn.className = "botao-secundario botao-trecho-favorito";
      alvo.insertAdjacentElement("afterend", trechoBtn);
    }
  }
  const fav = document.querySelector("#favoritar-detalhe");
  if (fav) {
    fav.textContent = o.favorita
      ? "★ Remover dos favoritos"
      : "☆ Adicionar aos favoritos";
    fav.onclick = () => {
      o.favorita = !o.favorita;
      o.atualizado = Date.now();
      salvarObras();
      atualizarPagina();
    };
  }
  trechoBtn = document.querySelector("#definir-trecho-favorito");
  if (trechoBtn) {
    const escolhido =
      localStorage.getItem(CHAVE_TRECHO_FAVORITO) === String(o.id);
    trechoBtn.textContent = escolhido
      ? "✓ Trecho exibido na página inicial"
      : "☆ Usar este trecho na página inicial";
    trechoBtn.disabled = !o.trecho;
    trechoBtn.onclick = () => {
      if (!o.trecho) return;
      localStorage.setItem(CHAVE_TRECHO_FAVORITO, String(o.id));
      atualizarPagina();
    };
  }
  const form = document.querySelector("#form-detalhe");
  if (form) {
    form.elements.status.value = o.status;
    form.elements.nota.value = o.nota || 0;
    form.elements.resenha.value = o.resenha || "";
    form.elements.trecho.value = o.trecho || "";
    form.elements.origem.value = o.origem || "";
    form.onsubmit = (e) => {
      e.preventDefault();
      o.status = form.elements.status.value;
      o.nota = Number(form.elements.nota.value);
      o.resenha = form.elements.resenha.value.trim();
      o.trecho = form.elements.trecho.value.trim();
      if (
        !o.trecho &&
        localStorage.getItem(CHAVE_TRECHO_FAVORITO) === String(o.id)
      )
        localStorage.removeItem(CHAVE_TRECHO_FAVORITO);
      o.origem = form.elements.origem.value.trim();
      o.atualizado = Date.now();
      salvarObras();
      atualizarPagina();
      document.querySelector("#feedback-detalhe").textContent =
        "Suas informações foram atualizadas.";
    };
  }
}
function tratarClique(e) {
  const b = e.target.closest("button[data-acao]");
  if (!b) return;
  const o = obras.find((x) => x.id === Number(b.dataset.id));
  if (!o) return;
  if (b.dataset.acao === "favoritar") {
    o.favorita = !o.favorita;
    o.atualizado = Date.now();
  } else if (b.dataset.acao === "editar") {
    preencherFormulario(o);
    return;
  } else if (b.dataset.acao === "remover") {
    if (!confirm(`Remover “${o.titulo}” da biblioteca?`)) return;
    obras = obras.filter((x) => x.id !== o.id);
  }
  salvarObras();
  aplicarFiltros();
  renderizarResumo();
  renderizarCarrossel();
  renderizarAvaliacoes();
  renderizarGrafico();
}
document.addEventListener("DOMContentLoaded", () => {
  atualizarPagina();
  document
    .querySelector("#form-obra")
    ?.addEventListener("submit", salvarFormulario);
  const inputImagem = document.querySelector("#obra-imagem");
  inputImagem?.addEventListener("change", () => {
    const preview = document.querySelector("#preview-capa");
    const file = inputImagem.files?.[0];
    if (!preview) return;
    preview.replaceChildren();
    if (!file) {
      preview.textContent = "Nenhuma capa selecionada.";
      return;
    }
    const img = document.createElement("img");
    img.alt = "Prévia da nova capa";
    img.src = URL.createObjectURL(file);
    preview.append(img);
    const span = document.createElement("span");
    span.textContent = file.name;
    preview.append(span);
  });
  document
    .querySelector("#grade-biblioteca")
    ?.addEventListener("click", tratarClique);
  document
    .querySelector("#filtro-busca")
    ?.addEventListener("input", aplicarFiltros);
  document
    .querySelector("#filtro-status")
    ?.addEventListener("change", aplicarFiltros);
  document
    .querySelector("#filtro-tipo")
    ?.addEventListener("change", aplicarFiltros);
  const menu = document.querySelector(".botao-menu"),
    links = document.querySelector(".links-navegacao");
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    links?.classList.toggle("aberto", open);
  });
  const dropdown = document.querySelector(".nav-dropdown"),
    toggle = document.querySelector(".dropdown-toggle");
  toggle?.addEventListener("click", (e) => {
    const b = e.currentTarget;
    const abrir = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", String(abrir));
  });
  document.addEventListener("click", (e) => {
    if (dropdown && toggle && !dropdown.contains(e.target))
      toggle.setAttribute("aria-expanded", "false");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
  dropdown
    ?.querySelectorAll(".dropdown-conteudo a")
    .forEach((a) =>
      a.addEventListener("click", () =>
        toggle?.setAttribute("aria-expanded", "false"),
      ),
    );
  document.querySelectorAll("[data-carousel]").forEach((b) =>
    b.addEventListener("click", () => {
      const area = document.querySelector("#carrossel-obras");
      if (!area) return;
      const cards = [...area.querySelectorAll(".card-obra")];
      if (!cards.length) return;
      let atual = cards.findIndex(
        (c) => Number(c.dataset.id) === Number(obraSelecionada),
      );
      atual =
        (atual + (b.dataset.carousel === "next" ? 1 : -1) + cards.length) %
        cards.length;
      obraSelecionada = Number(cards[atual].dataset.id);
      cards.forEach((c) =>
        c.classList.toggle(
          "selecionada",
          Number(c.dataset.id) === obraSelecionada,
        ),
      );
      cards[atual].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }),
  );
  const q = new URLSearchParams(location.search).get("q");
  if (q && document.querySelector("#filtro-busca")) {
    document.querySelector("#filtro-busca").value = q;
    aplicarFiltros();
  }
});
