/**
 * ============================================================================
 * CURSOS WEB — PÁGINA INICIAL
 * ============================================================================
 * Renderiza o catálogo, os filtros (busca, categoria e tecnologia), o
 * progresso geral e a faixa de "continue de onde parou".
 * ============================================================================
 */

(function () {
  "use strict";

  const dados = window.CURSOS_WEB;
  if (!dados) {
    console.error("[Cursos Web] data.js não foi carregado.");
    return;
  }

  dados.validar();
  UI.hidratarIcones();

  const grade = document.getElementById("grade-trilhas");
  const busca = document.getElementById("busca");
  const filtroTag = document.getElementById("filtro-tag");
  const chips = document.getElementById("chips-categorias");
  const contador = document.getElementById("contador-resultados");
  const vazio = document.getElementById("estado-vazio");
  const btnLimpar = document.getElementById("btn-limpar");
  const btnLimparVazio = document.getElementById("limpar-vazio");

  const estado = {
    categoria: "todas",
    tag: "",
  };

  let cards = [];
  const trilhasOrdenadas = [...dados.trilhas].sort(
    (a, b) =>
      (a.jornada?.ordem || Number.MAX_SAFE_INTEGER) -
      (b.jornada?.ordem || Number.MAX_SAFE_INTEGER)
  );

  function pluralTrilhas(quantidade) {
    return `${quantidade} ${quantidade === 1 ? "trilha" : "trilhas"}`;
  }

  function corDaTrilha(trilha) {
    const categoria = dados.obterCategoria(trilha.categoriaId);
    return categoria ? categoria.cor : "#4f46e5";
  }

  function textoBusca(trilha) {
    const partes = [
      trilha.titulo,
      trilha.subtitulo,
      trilha.descricao,
      trilha.nivel,
      ...(trilha.tags || []),
      ...(trilha.modulos || []).flatMap((modulo) => [
        modulo.titulo,
        modulo.descricao,
        ...(modulo.aulas || []).flatMap((aula) => [
          aula.titulo,
          aula.descricao,
          aula.canal,
          aula.nota,
          ...(aula.tags || []),
        ]),
      ]),
    ];

    return UI.normalizar(partes.filter(Boolean).join(" "));
  }

  function criarCard(trilha) {
    const categoria = dados.obterCategoria(trilha.categoriaId);
    const cor = corDaTrilha(trilha);
    const progresso = Progresso.progressoTrilha(trilha);
    const totalAulas = dados.contarAulas(trilha);
    const tags = trilha.tags || [];
    const tagsVisiveis = tags.slice(0, 4);
    const tagsRestantes = tags.length - tagsVisiveis.length;
    const concluida = progresso.percentual === 100;
    const iniciada = progresso.concluidas > 0;

    let rotuloCta = "Começar trilha";
    if (concluida) rotuloCta = "Revisar trilha";
    else if (iniciada) rotuloCta = "Continuar trilha";

    const statusProgresso = concluida
      ? "trilha concluída"
      : iniciada
        ? `${progresso.percentual}% concluído`
        : "ainda não iniciada";

    const tagsHtml = tagsVisiveis
      .map((tag) => `<span class="tag">${UI.escapar(tag)}</span>`)
      .join("");
    const maisTags =
      tagsRestantes > 0 ? `<span class="tag tag-mais">+${tagsRestantes}</span>` : "";

    const imagem = typeof trilha.imagem === "string" ? trilha.imagem.trim() : "";
    const nivel = UI.escapar(trilha.nivel || "Livre");

    const midiaHtml = imagem
      ? `<span class="card-midia">
        <img
          class="card-imagem"
          src="${UI.escapar(imagem)}"
          alt=""
          width="640"
          height="260"
          loading="lazy"
          decoding="async"
        >
        <span class="card-nivel">${nivel}</span>
      </span>`
      : `<div class="card-topo">
        <span class="card-icone">${UI.icone(trilha.icone || "book")}</span>
        <span class="card-nivel">${nivel}</span>
      </div>`;

    const link = `trilha.html?id=${encodeURIComponent(trilha.id)}`;

    const card = document.createElement("a");
    card.className =
      "card-trilha" +
      (concluida ? " card-concluida" : "") +
      (imagem ? " card-com-imagem" : "");
    card.href = link;
    card.style.setProperty("--cor", cor);
    card.dataset.categoria = trilha.categoriaId;
    card.dataset.tags = tags.map(UI.normalizar).join("|");
    card.dataset.busca = textoBusca(trilha);
    card.setAttribute(
      "aria-label",
      `${trilha.titulo} — ${statusProgresso} — ${rotuloCta}`
    );

    card.innerHTML = `
      ${midiaHtml}

      <div class="card-conteudo">
        <div class="card-eyebrow">
          ${
            trilha.jornada
              ? `<span class="card-etapa">Etapa ${trilha.jornada.ordem} · ${UI.escapar(trilha.jornada.etapa)}</span>`
              : ""
          }
          <span class="card-categoria">${UI.escapar(categoria ? categoria.nome : "Trilha")}</span>
          ${trilha.destaque ? '<span class="selo selo-destaque">Comece aqui</span>' : ""}
        </div>
        <h3>${UI.escapar(trilha.titulo)}</h3>
        <p class="card-descricao">${UI.escapar(trilha.descricao)}</p>

        <div class="tags card-tags">${tagsHtml}${maisTags}</div>

        ${
          iniciada
            ? `<div class="card-progresso">
          <div class="card-progresso-topo">
            <span>${concluida ? "Trilha concluída" : "Seu progresso"}</span>
            <strong>${progresso.percentual}%</strong>
          </div>
          <div class="barra" aria-hidden="true"><span style="width: ${progresso.percentual}%"></span></div>
        </div>`
            : ""
        }

        <div class="card-rodape">
          <span class="card-meta">${trilha.modulos.length} módulos · ${totalAulas} aulas</span>
          <span class="card-cta">${rotuloCta} ${UI.icone("arrow-right", "icone-pequeno")}</span>
        </div>
      </div>
    `;

    return card;
  }

  function renderizarCards() {
    grade.innerHTML = "";
    cards = trilhasOrdenadas.map((trilha) => {
      const card = criarCard(trilha);
      grade.appendChild(card);
      return card;
    });
    aplicarFiltros();
  }

  function renderizarChips() {
    const totalPorCategoria = new Map();
    dados.trilhas.forEach((trilha) => {
      totalPorCategoria.set(
        trilha.categoriaId,
        (totalPorCategoria.get(trilha.categoriaId) || 0) + 1
      );
    });

    const opcoes = [
      { id: "todas", nome: "Todas", cor: "#0f172a", total: dados.trilhas.length },
      ...dados.categorias.map((categoria) => ({
        ...categoria,
        total: totalPorCategoria.get(categoria.id) || 0,
      })),
    ];

    chips.innerHTML = opcoes
      .map(
        (categoria) => `
        <button
          class="chip${estado.categoria === categoria.id ? " ativo" : ""}"
          type="button"
          data-categoria="${UI.escapar(categoria.id)}"
          style="--cor-chip: ${UI.escapar(categoria.cor)}"
          aria-pressed="${estado.categoria === categoria.id}"
        >
          <span class="chip-ponto" aria-hidden="true"></span>
          ${UI.escapar(categoria.nome)}
          <span class="chip-qtd">${categoria.total}</span>
        </button>
      `
      )
      .join("");

    chips.querySelectorAll("[data-categoria]").forEach((botao) => {
      botao.addEventListener("click", () => {
        estado.categoria = botao.dataset.categoria;
        renderizarChips();
        aplicarFiltros();
      });
    });
  }

  function renderizarTagsSelect() {
    const tags = dados.listarTags();
    filtroTag.innerHTML =
      '<option value="">Todas as tecnologias</option>' +
      tags.map((tag) => `<option value="${UI.escapar(tag)}">${UI.escapar(tag)}</option>`).join("");
  }

  function aplicarFiltros() {
    const termo = UI.normalizar(busca.value);
    const tag = estado.tag;
    let visiveis = 0;

    cards.forEach((card) => {
      const combinaTermo = !termo || card.dataset.busca.includes(termo);
      const combinaCategoria =
        estado.categoria === "todas" || card.dataset.categoria === estado.categoria;
      const combinaTag = !tag || card.dataset.tags.split("|").includes(tag);
      const mostrar = combinaTermo && combinaCategoria && combinaTag;

      card.hidden = !mostrar;
      if (mostrar) visiveis += 1;
    });

    contador.textContent =
      visiveis === dados.trilhas.length
        ? pluralTrilhas(visiveis)
        : `${visiveis} de ${pluralTrilhas(dados.trilhas.length)}`;

    vazio.hidden = visiveis !== 0;
    btnLimpar.hidden = !(termo || estado.categoria !== "todas" || estado.tag);
  }

  function limparFiltros() {
    busca.value = "";
    filtroTag.value = "";
    estado.categoria = "todas";
    estado.tag = "";
    renderizarChips();
    aplicarFiltros();
    busca.focus();
  }

  function renderizarProgressoGeral() {
    const progresso = Progresso.progressoGeral(dados.trilhas);
    const anel = document.getElementById("anel-geral");
    const percentual = document.getElementById("pct-geral");
    const rotulo = document.getElementById("rotulo-geral");
    const titulo = document.getElementById("titulo-geral");
    const texto = document.getElementById("texto-geral");
    const barra = document.getElementById("barra-geral");
    const areaBarra = document.getElementById("area-barra-geral");
    const micro = document.getElementById("micro-geral");
    const iconeVazio = document.getElementById("icone-geral");
    const semProgresso = progresso.total > 0 && progresso.concluidas === 0;

    anel.classList.toggle("anel-progresso--vazio", semProgresso);
    anel.style.setProperty("--p", progresso.percentual);
    percentual.hidden = semProgresso;
    iconeVazio.hidden = !semProgresso;
    areaBarra.hidden = semProgresso;
    rotulo.textContent = semProgresso ? "início" : "concluído";
    titulo.textContent = semProgresso ? "Comece por aqui" : "Seu progresso";
    micro.textContent = semProgresso
      ? "Seu avanço aparece aqui depois da primeira aula."
      : "Salvo automaticamente neste navegador.";

    percentual.textContent = `${progresso.percentual}%`;
    barra.style.width = `${progresso.percentual}%`;

    if (semProgresso) {
      texto.textContent = "Comece pelos fundamentos e siga no seu ritmo.";
    } else if (progresso.total === 0) {
      texto.textContent = "Nenhuma aula cadastrada ainda.";
    } else if (progresso.percentual === 100) {
      texto.textContent = `Todas as ${progresso.total} aulas concluídas. Excelente!`;
    } else {
      texto.textContent = `${progresso.concluidas} de ${progresso.total} aulas concluídas`;
    }

    document.getElementById("stat-trilhas").textContent = dados.trilhas.length;
    document.getElementById("stat-aulas").textContent = progresso.total;
  }

  function renderizarRetomada() {
    const faixa = document.getElementById("faixa-retomar");
    const ultima = Progresso.obterUltimaAula();
    if (!ultima) return;

    const encontrada = dados.obterAula(ultima.trilhaId, ultima.moduloId, ultima.aulaId);
    if (!encontrada) return;

    const { trilha, aula } = encontrada;
    document.getElementById("retomar-aula").textContent = aula.titulo;
    document.getElementById("retomar-trilha").textContent = trilha.titulo;
    document.getElementById("retomar-link").href =
      `trilha.html?id=${encodeURIComponent(trilha.id)}&aula=${encodeURIComponent(aula.id)}`;
    faixa.hidden = false;
  }

  busca.addEventListener("input", aplicarFiltros);
  filtroTag.addEventListener("change", () => {
    estado.tag = UI.normalizar(filtroTag.value);
    aplicarFiltros();
  });
  btnLimpar.addEventListener("click", limparFiltros);
  btnLimparVazio.addEventListener("click", limparFiltros);

  // Ao voltar para a home pelo histórico, o navegador pode restaurar a página
  // do cache. Recalcula o progresso para não exibir dados antigos.
  window.addEventListener("pageshow", (evento) => {
    if (!evento.persisted) return;
    renderizarCards();
    renderizarProgressoGeral();
    renderizarRetomada();
  });

  renderizarChips();
  renderizarTagsSelect();
  renderizarCards();
  renderizarProgressoGeral();
  renderizarRetomada();
})();
