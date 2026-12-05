/**
 * ============================================================================
 * CURSOS WEB — PÁGINA DA TRILHA
 * ============================================================================
 * Lê a trilha pelo parâmetro `id`, monta o player, a lista de módulos, o
 * progresso e a navegação entre aulas. A aula atual fica em `?aula=`.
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

  const parametros = new URLSearchParams(window.location.search);
  const trilhaId = parametros.get("id");
  const trilha = dados.obterTrilha(trilhaId);

  function mostrarErro(titulo, mensagem) {
    const erro = document.getElementById("erro-curso");
    erro.querySelector("h1").textContent = titulo;
    erro.querySelector("p").textContent = mensagem;
    erro.hidden = false;
  }

  if (!trilha) {
    mostrarErro(
      "Trilha não encontrada",
      "O endereço pode estar incompleto ou a trilha foi removida do catálogo."
    );
    return;
  }

  const categoria = dados.obterCategoria(trilha.categoriaId);
  const cor = categoria ? categoria.cor : "#4f46e5";
  const aulasPlanas = dados.achatarAulas(trilha);

  document.documentElement.style.setProperty("--cor-trilha", cor);
  document.title = `${trilha.titulo} — Cursos Web`;

  const metaDescricao = document.querySelector('meta[name="description"]');
  if (metaDescricao) {
    const descricao = `Trilha ${trilha.titulo}: ${trilha.descricao}`
      .replace(/\s+/g, " ")
      .trim();
    metaDescricao.content =
      descricao.length > 158 ? `${descricao.slice(0, 155).trimEnd()}…` : descricao;
  }

  let atual = null;

  const el = {
    hero: document.getElementById("curso-hero"),
    layout: document.getElementById("curso-layout"),
    migalha: document.getElementById("migalha-atual"),
    icone: document.getElementById("curso-icone"),
    categoria: document.getElementById("curso-categoria"),
    nivel: document.getElementById("curso-nivel"),
    destaque: document.getElementById("curso-destaque"),
    titulo: document.getElementById("curso-titulo"),
    descricao: document.getElementById("curso-descricao"),
    meta: document.getElementById("curso-meta"),
    tags: document.getElementById("curso-tags"),
    jornada: document.getElementById("curso-jornada"),
    pct: document.getElementById("curso-pct"),
    barra: document.getElementById("curso-barra"),
    progressoTexto: document.getElementById("curso-progresso-texto"),
    contador: document.getElementById("contador-aulas"),
    listaModulos: document.getElementById("lista-modulos"),
    player: document.getElementById("player-midia"),
    aulaMeta: document.getElementById("aula-meta"),
    aulaPosicao: document.getElementById("aula-posicao"),
    aulaTitulo: document.getElementById("aula-titulo"),
    aulaDescricao: document.getElementById("aula-descricao"),
    conceito: document.getElementById("conceito-conteudo"),
    nota: document.getElementById("aula-nota"),
    notaTexto: document.getElementById("aula-nota-texto"),
    btnAnterior: document.getElementById("btn-anterior"),
    btnConcluir: document.getElementById("btn-concluir"),
    linkYoutube: document.getElementById("link-youtube"),
    btnProxima: document.getElementById("btn-proxima"),
    status: document.getElementById("status-aula"),
  };

  /* ---------------------------------------------------------------------- */
  /* Cabeçalho da trilha                                                    */
  /* ---------------------------------------------------------------------- */

  el.migalha.textContent = trilha.titulo;
  el.icone.innerHTML = UI.icone(trilha.icone || "book");
  el.categoria.textContent = categoria ? categoria.nome : "Trilha";
  el.nivel.textContent = trilha.nivel || "Livre";
  el.destaque.hidden = !trilha.destaque;
  el.titulo.textContent = trilha.titulo;
  el.descricao.textContent = trilha.descricao;

  el.meta.innerHTML = `
    <span>${UI.icone("layers")} ${trilha.modulos.length} módulos</span>
    <span>${UI.icone("play")} ${aulasPlanas.length} aulas</span>
    <span>${UI.icone("target")} Progresso local</span>
  `;

  el.tags.innerHTML = (trilha.tags || [])
    .map((tag) => `<span class="tag">${UI.escapar(tag)}</span>`)
    .join("");

  if (trilha.jornada) {
    const prerequisitos = (trilha.jornada.prerequisitos || [])
      .map((id) => dados.obterTrilha(id))
      .filter(Boolean)
      .map((item) => item.titulo);
    const prerequisitosHtml = prerequisitos.length
      ? `<p><strong>Estude antes:</strong> ${prerequisitos.map(UI.escapar).join(" · ")}</p>`
      : '<p><strong>Estude antes:</strong> Não há pré-requisito neste catálogo.</p>';

    el.jornada.innerHTML = `
      <div class="jornada-titulo">
        <span>Etapa ${UI.escapar(trilha.jornada.ordem)}</span>
        <strong>${UI.escapar(trilha.jornada.etapa)}</strong>
      </div>
      ${prerequisitosHtml}
      <p><strong>Objetivo:</strong> ${UI.escapar(trilha.jornada.foco)}</p>
      <p class="jornada-limite"><strong>Limite do conteúdo:</strong> ${UI.escapar(trilha.jornada.limite)}</p>
    `;
    el.jornada.hidden = false;
  }

  el.hero.hidden = false;
  el.layout.hidden = false;

  /* ---------------------------------------------------------------------- */
  /* Sidebar de módulos                                                     */
  /* ---------------------------------------------------------------------- */

  function renderizarSidebar() {
    if (aulasPlanas.length === 0) {
      el.listaModulos.innerHTML =
        '<p class="sidebar-vazio">Esta trilha ainda não tem aulas cadastradas.</p>';
      return;
    }

    el.listaModulos.innerHTML = trilha.modulos
      .map((modulo, indice) => {
        const progresso = Progresso.progressoModulo(trilha.id, modulo);

        const aulasHtml = (modulo.aulas || [])
          .map((aula) => {
            const concluida = Progresso.estaConcluida(trilha.id, modulo.id, aula.id);
            const rotulo = UI.rotuloTipo(aula.tipo);
            const detalhe = aula.canal ? `${rotulo} · ${aula.canal}` : rotulo;

            return `
              <li class="aula-linha${concluida ? " concluida" : ""}"
                  data-linha-aula="${UI.escapar(aula.id)}"
                  data-modulo="${UI.escapar(modulo.id)}">
                <button class="aula-abrir" type="button" data-aula="${UI.escapar(aula.id)}">
                  <span class="aula-icone">${UI.icone(UI.iconeTipo(aula.tipo))}</span>
                  <span class="aula-texto">
                    <strong>${UI.escapar(aula.titulo)}</strong>
                    <small>${UI.escapar(detalhe)}</small>
                  </span>
                </button>
                <button
                  class="aula-marcar${concluida ? " concluida" : ""}"
                  type="button"
                  data-marcar-aula="${UI.escapar(aula.id)}"
                  data-modulo="${UI.escapar(modulo.id)}"
                  aria-pressed="${concluida}"
                  aria-label="${concluida ? "Desmarcar" : "Marcar"} “${UI.escapar(
                    aula.titulo
                  )}” como concluída"
                  title="${concluida ? "Desmarcar conclusão" : "Marcar como concluída"}"
                >${UI.icone("check")}</button>
              </li>
            `;
          })
          .join("");

        return `
          <details class="modulo" data-modulo-bloco="${UI.escapar(modulo.id)}">
            <summary class="modulo-topo">
              <span class="modulo-identificador" aria-hidden="true">
                <span>Módulo</span>
                <strong>${String(indice + 1).padStart(2, "0")}</strong>
              </span>
              <span class="modulo-cabecalho">
                <span class="modulo-titulo">
                  <strong>${UI.escapar(modulo.titulo)}</strong>
                  <span>${UI.escapar(modulo.descricao || "")}</span>
                </span>
                <span class="modulo-progresso">
                  <span class="barra" aria-hidden="true">
                    <span style="width: ${progresso.percentual}%"></span>
                  </span>
                  <span data-mod-texto>${progresso.concluidas}/${progresso.total}</span>
                </span>
              </span>
            </summary>

            <ol class="lista-aulas">${aulasHtml}</ol>
          </details>
        `;
      })
      .join("");
  }

  function atualizarProgressoUI() {
    const progresso = Progresso.progressoTrilha(trilha);

    el.pct.textContent = `${progresso.percentual}%`;
    el.barra.style.width = `${progresso.percentual}%`;
    el.contador.textContent = `${progresso.concluidas}/${progresso.total}`;

    if (progresso.total === 0) {
      el.progressoTexto.textContent = "Nenhuma aula cadastrada";
    } else if (progresso.percentual === 100) {
      el.progressoTexto.textContent = "Trilha concluída";
    } else {
      el.progressoTexto.textContent = `${progresso.concluidas} de ${progresso.total} aulas`;
    }

    document.querySelectorAll("[data-modulo-bloco]").forEach((bloco) => {
      const modulo = trilha.modulos.find((item) => item.id === bloco.dataset.moduloBloco);
      if (!modulo) return;

      const moduloProgresso = Progresso.progressoModulo(trilha.id, modulo);
      const barra = bloco.querySelector(".modulo-progresso .barra span");
      const texto = bloco.querySelector("[data-mod-texto]");

      if (barra) barra.style.width = `${moduloProgresso.percentual}%`;
      if (texto) texto.textContent = `${moduloProgresso.concluidas}/${moduloProgresso.total}`;
    });

    document.querySelectorAll("[data-marcar-aula]").forEach((botao) => {
      const moduloId = botao.dataset.modulo;
      const aulaId = botao.dataset.marcarAula;
      const concluida = Progresso.estaConcluida(trilha.id, moduloId, aulaId);
      const localizada = dados.localizarAula(trilha, aulaId);
      const titulo = localizada ? localizada.aula.titulo : "aula";

      botao.classList.toggle("concluida", concluida);
      botao.setAttribute("aria-pressed", String(concluida));
      botao.setAttribute(
        "aria-label",
        `${concluida ? "Desmarcar" : "Marcar"} “${titulo}” como concluída`
      );
      botao.title = concluida ? "Desmarcar conclusão" : "Marcar como concluída";

      const linha = botao.closest(".aula-linha");
      if (linha) linha.classList.toggle("concluida", concluida);
    });

    atualizarBotaoConclusao();
  }

  function atualizarBotaoConclusao() {
    if (!atual) return;

    const concluida = Progresso.estaConcluida(trilha.id, atual.modulo.id, atual.aula.id);

    el.btnConcluir.classList.toggle("botao-secundario", !concluida);
    el.btnConcluir.classList.toggle("botao-concluida", concluida);
    el.btnConcluir.setAttribute("aria-pressed", String(concluida));
    el.btnConcluir.title = concluida
      ? "Clique para desmarcar esta aula"
      : "Clique para marcar esta aula como concluída";
    el.btnConcluir.innerHTML = concluida
      ? `${UI.icone("check")} Aula concluída`
      : `${UI.icone("check")} Marcar como concluída`;
  }

  function marcarAtiva() {
    document.querySelectorAll("[data-linha-aula]").forEach((linha) => {
      const ativa =
        atual &&
        linha.dataset.linhaAula === atual.aula.id &&
        linha.dataset.modulo === atual.modulo.id;

      linha.classList.toggle("ativa", Boolean(ativa));
      const botao = linha.querySelector(".aula-abrir");
      if (!botao) return;

      if (ativa) botao.setAttribute("aria-current", "true");
      else botao.removeAttribute("aria-current");
    });

    const linhaAtiva = document.querySelector(
      `[data-linha-aula="${atual ? atual.aula.id : ""}"][data-modulo="${
        atual ? atual.modulo.id : ""
      }"]`
    );

    if (linhaAtiva) {
      const lista = linhaAtiva.closest(".lista-modulos");
      if (lista && lista.scrollHeight > lista.clientHeight) {
        const deslocamento =
          linhaAtiva.getBoundingClientRect().top - lista.getBoundingClientRect().top;
        const alvo =
          lista.scrollTop + deslocamento - lista.clientHeight / 2 + linhaAtiva.offsetHeight / 2;
        lista.scrollTop = Math.max(0, alvo);
      }
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Conteúdo da aula                                                       */
  /* ---------------------------------------------------------------------- */

  function renderizarBloco(bloco) {
    if (!bloco || !bloco.tipo) return "";

    switch (bloco.tipo) {
      case "paragrafo":
        return `<p>${UI.formatarTexto(bloco.texto)}</p>`;

      case "subtitulo":
        return `<h3>${UI.escapar(bloco.texto)}</h3>`;

      case "lista": {
        const tag = bloco.ordenada ? "ol" : "ul";
        const itens = (bloco.itens || [])
          .map((item) => `<li>${UI.formatarTexto(item)}</li>`)
          .join("");
        return `<${tag} class="lista-conteudo">${itens}</${tag}>`;
      }

      case "destaque":
        return `
          <aside class="caixa-destaque">
            <strong>${UI.escapar(bloco.titulo || "Destaque")}</strong>
            <p>${UI.formatarTexto(bloco.texto)}</p>
          </aside>
        `;

      case "tabela": {
        const colunas = (bloco.colunas || [])
          .map((coluna) => `<th scope="col">${UI.escapar(coluna)}</th>`)
          .join("");
        const linhas = (bloco.linhas || [])
          .map(
            (linha) =>
              `<tr>${linha.map((celula) => `<td>${UI.formatarTexto(celula)}</td>`).join("")}</tr>`
          )
          .join("");

        return `
          <div class="tabela-rolagem">
            <table>
              <thead><tr>${colunas}</tr></thead>
              <tbody>${linhas}</tbody>
            </table>
          </div>
        `;
      }

      case "codigo":
        return `
          <div class="bloco-codigo">
            ${bloco.linguagem ? `<span class="codigo-linguagem">${UI.escapar(bloco.linguagem)}</span>` : ""}
            <pre><code>${UI.escapar(bloco.codigo || "")}</code></pre>
          </div>
        `;

      default:
        return "";
    }
  }

  function renderizarConteudo(blocos) {
    return (blocos || []).map(renderizarBloco).join("");
  }

  function renderizarAula() {
    if (!atual) return;

    const { modulo, aula } = atual;
    const moduloAtivo = document.querySelectorAll("[data-modulo-bloco]");
    moduloAtivo.forEach((bloco) => {
      if (bloco.dataset.moduloBloco === modulo.id) bloco.open = true;
    });
    const tipo = UI.rotuloTipo(aula.tipo);
    const indiceAula = aulasPlanas.findIndex(
      (item) => item.modulo.id === modulo.id && item.aula.id === aula.id
    );
    const indiceModulo = trilha.modulos.findIndex((item) => item.id === modulo.id);
    const posicao = `Aula ${indiceAula + 1} de ${aulasPlanas.length}`;
    const rotuloModulo = `Módulo ${indiceModulo + 1} de ${trilha.modulos.length} · ${modulo.titulo}`;

    el.aulaPosicao.textContent = aula.canal ? `${posicao} · ${aula.canal}` : posicao;
    el.aulaMeta.innerHTML = `
      <span class="badge-tipo badge-${UI.escapar(aula.tipo)}">
        ${UI.icone(UI.iconeTipo(aula.tipo))}
        ${tipo}
      </span>
      <span class="aula-canal">${UI.escapar(rotuloModulo)}</span>
    `;

    el.aulaTitulo.textContent = aula.titulo;
    el.aulaDescricao.textContent = aula.descricao || "";

    if (aula.tipo === "conceito") {
      el.player.innerHTML = `
        <div class="capa-conceito">
          <span class="capa-icone">${UI.icone("book")}</span>
          <div class="capa-texto">
            <span>Aula conceitual</span>
            <strong>${UI.tempoLeitura(aula)}</strong>
          </div>
        </div>
      `;
      el.conceito.hidden = false;
      el.conceito.innerHTML = renderizarConteudo(aula.conteudo);
    } else {
      const embed = UI.urlEmbed(aula);

      if (embed) {
        el.player.innerHTML = `
          <div class="player">
            <iframe
              src="${UI.escapar(embed)}"
              title="${UI.escapar(aula.titulo)}"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>
        `;
      } else {
        el.player.innerHTML = `
          <div class="midia-indisponivel">
            ${UI.icone("play")}
            <p>O player desta aula não está disponível. Use o link abaixo para assistir no YouTube.</p>
          </div>
        `;
      }

      el.conceito.hidden = true;
      el.conceito.innerHTML = "";
    }

    if (aula.nota) {
      el.nota.hidden = false;
      el.notaTexto.innerHTML = UI.formatarTexto(aula.nota);
    } else {
      el.nota.hidden = true;
      el.notaTexto.textContent = "";
    }

    const temLink = (aula.tipo === "video" || aula.tipo === "playlist") && aula.url;
    el.linkYoutube.hidden = !temLink;
    if (temLink) el.linkYoutube.href = aula.url;

    const anterior = obterAulaAnterior();
    el.btnAnterior.disabled = !anterior;
    el.btnAnterior.innerHTML = `${UI.icone("arrow-left")} ${
      anterior && anterior.aula.tipo === "video" ? "Vídeo anterior" : "Aula anterior"
    }`;

    const proxima = obterProximaAula();
    el.btnProxima.disabled = !proxima;
    el.btnProxima.innerHTML = proxima
      ? `Próxima aula ${UI.icone("arrow-right")}`
      : `Fim da trilha ${UI.icone("check")}`;

    atualizarBotaoConclusao();
  }

  function obterAulaAnterior() {
    if (!atual) return null;

    const indice = aulasPlanas.findIndex(
      (item) => item.modulo.id === atual.modulo.id && item.aula.id === atual.aula.id
    );

    if (indice <= 0) return null;
    return aulasPlanas[indice - 1];
  }

  function obterProximaAula() {
    if (!atual) return null;

    const indice = aulasPlanas.findIndex(
      (item) => item.modulo.id === atual.modulo.id && item.aula.id === atual.aula.id
    );

    if (indice === -1 || indice + 1 >= aulasPlanas.length) return null;
    return aulasPlanas[indice + 1];
  }

  function urlDaAula(aulaId) {
    const url = new URL(window.location.href);
    url.searchParams.set("id", trilha.id);
    url.searchParams.set("aula", aulaId);
    url.hash = "";
    return url.toString();
  }

  function atualizarUrlAula(aulaId, modo) {
    try {
      const url = urlDaAula(aulaId);
      const estado = { aula: aulaId };

      if (modo === "push") {
        window.history.pushState(estado, "", url);
      } else {
        window.history.replaceState(estado, "", url);
      }
    } catch (erro) {
      console.warn("[Cursos Web] Não foi possível atualizar a URL da aula.", erro);
    }
  }

  function selecionarAula(aulaId, opcoes) {
    const config = opcoes || {};
    const localizada = dados.localizarAula(trilha, aulaId);
    if (!localizada) return;

    const anterior = atual;
    atual = localizada;
    Progresso.registrarAcesso(trilha.id, atual.modulo.id, atual.aula.id);

    renderizarAula();
    marcarAtiva();
    atualizarProgressoUI();

    if (el.status) {
      el.status.textContent = `Aula selecionada: ${localizada.aula.titulo}`;
    }

    if (config.atualizarUrl !== false) {
      const repetida =
        anterior &&
        anterior.modulo.id === localizada.modulo.id &&
        anterior.aula.id === localizada.aula.id;
      atualizarUrlAula(
        localizada.aula.id,
        config.historico === "replace" || repetida ? "replace" : "push"
      );
    }

    if (config.rolar && window.matchMedia("(max-width: 960px)").matches) {
      const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.layout.scrollIntoView({
        behavior: reduzirMovimento ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Eventos                                                                */
  /* ---------------------------------------------------------------------- */

  el.listaModulos.addEventListener("click", (evento) => {
    const marcar = evento.target.closest("[data-marcar-aula]");
    if (marcar) {
      const moduloId = marcar.dataset.modulo;
      const aulaId = marcar.dataset.marcarAula;
      Progresso.alternarConclusao(trilha.id, moduloId, aulaId);
      atualizarProgressoUI();

      if (el.status) {
        const localizada = dados.localizarAula(trilha, aulaId);
        const concluida = Progresso.estaConcluida(trilha.id, moduloId, aulaId);
        el.status.textContent = `${concluida ? "Aula concluída" : "Conclusão removida"}: ${
          localizada ? localizada.aula.titulo : "aula"
        }`;
      }
      return;
    }

    const abrir = evento.target.closest("[data-aula]");
    if (abrir) selecionarAula(abrir.dataset.aula, { rolar: true });
  });

  el.btnConcluir.addEventListener("click", () => {
    if (!atual) return;
    Progresso.alternarConclusao(trilha.id, atual.modulo.id, atual.aula.id);
    atualizarProgressoUI();

    if (el.status) {
      const concluida = Progresso.estaConcluida(trilha.id, atual.modulo.id, atual.aula.id);
      el.status.textContent = `${concluida ? "Aula concluída" : "Conclusão removida"}: ${
        atual.aula.titulo
      }`;
    }
  });

  el.btnAnterior.addEventListener("click", () => {
    const anterior = obterAulaAnterior();
    if (anterior) selecionarAula(anterior.aula.id, { rolar: true });
  });

  el.btnProxima.addEventListener("click", () => {
    const proxima = obterProximaAula();
    if (proxima) selecionarAula(proxima.aula.id, { rolar: true });
  });

  window.addEventListener("popstate", () => {
    const aulaId = new URLSearchParams(window.location.search).get("aula");
    if (!aulaId) return;

    const localizada = dados.localizarAula(trilha, aulaId);
    if (!localizada) return;

    selecionarAula(aulaId, { rolar: false, atualizarUrl: false });
  });

  /* ---------------------------------------------------------------------- */
  /* Inicialização                                                          */
  /* ---------------------------------------------------------------------- */

  renderizarSidebar();
  atualizarProgressoUI();

  if (aulasPlanas.length === 0) {
    mostrarErro(
      "Trilha sem aulas",
      "Esta trilha ainda não tem conteúdo cadastrado. Volte ao catálogo para escolher outra."
    );
    el.hero.hidden = true;
    el.layout.hidden = true;
    return;
  }

  const aulaParametro = parametros.get("aula");
  let alvo = aulaParametro ? dados.localizarAula(trilha, aulaParametro) : null;

  if (!alvo) {
    const ultima = Progresso.obterUltimaAula();
    if (ultima && ultima.trilhaId === trilha.id) {
      alvo = dados.localizarAula(trilha, ultima.aulaId);
    }
  }

  if (!alvo) {
    const proximaNaoConcluida = aulasPlanas.find(
      (item) => !Progresso.estaConcluida(trilha.id, item.modulo.id, item.aula.id)
    );
    alvo = proximaNaoConcluida
      ? { modulo: proximaNaoConcluida.modulo, aula: proximaNaoConcluida.aula }
      : { modulo: aulasPlanas[0].modulo, aula: aulasPlanas[0].aula };
  }

  selecionarAula(alvo.aula.id, { rolar: false, historico: "replace" });
})();
