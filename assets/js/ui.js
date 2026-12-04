/**
 * ============================================================================
 * CURSOS WEB — HELPERS DE INTERFACE
 * ============================================================================
 * Ícones SVG, escape de texto, formatação inline e montagem de URLs de embed.
 * Tudo que é dinâmico passa por `UI.escapar` ou `UI.formatarTexto` antes de
 * entrar no HTML. O catálogo é conteúdo local confiável, mas manter o escape
 * protege a aplicação contra edições acidentais.
 * ============================================================================
 */

(function (global) {
  const ICONES = {
    compass:
      '<circle cx="12" cy="12" r="9"></circle><polygon points="16.2 7.8 13.7 13.7 7.8 16.2 10.3 10.3 16.2 7.8"></polygon>',
    layout:
      '<rect x="3" y="4" width="18" height="16" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>',
    server:
      '<rect x="3" y="4" width="18" height="7" rx="2"></rect><rect x="3" y="13" width="18" height="7" rx="2"></rect><line x1="7" y1="7.5" x2="7.01" y2="7.5"></line><line x1="7" y1="16.5" x2="7.01" y2="16.5"></line><line x1="12" y1="7.5" x2="17" y2="7.5"></line><line x1="12" y1="16.5" x2="17" y2="16.5"></line>',
    terminal:
      '<polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line>',
    shield:
      '<path d="M12 3l7 3v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6l7-3z"></path><polyline points="9 12 11 14 15.5 9.5"></polyline>',
    database:
      '<ellipse cx="12" cy="6" rx="7" ry="3"></ellipse><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"></path><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"></path>',
    play: '<polygon points="8 5 19 12 8 19 8 5"></polygon>',
    book:
      '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>',
    check: '<polyline points="20 6 9 17 4 12"></polyline>',
    "arrow-right": '<line x1="4" y1="12" x2="20" y2="12"></line><polyline points="14 6 20 12 14 18"></polyline>',
    "arrow-left": '<line x1="20" y1="12" x2="4" y2="12"></line><polyline points="10 6 4 12 10 18"></polyline>',
    search: '<circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',
    external:
      '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>',
    clock: '<circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline>',
    sparkles:
      '<path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3z"></path><path d="M18.5 14l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z"></path><path d="M5 15l.8 1.7L7.5 17.5l-1.7.8L5 20l-.8-1.7L2.5 17.5l1.7-.8L5 15z"></path>',
    "git-branch":
      '<line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path>',
    users:
      '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
    layers:
      '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
    target:
      '<circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.2"></circle>',
  };

  function escapar(valor) {
    return String(valor == null ? "" : valor).replace(/[&<>"']/g, (caractere) => {
      const mapa = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return mapa[caractere];
    });
  }

  /**
   * Escapa o texto e aplica apenas duas marcações leves:
   *   **negrito**  e  `código`
   * HTML não é permitido dentro do conteúdo do catálogo.
   */
  function formatarTexto(texto) {
    return escapar(texto)
      .replace(/`([^`\n]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
  }

  function normalizar(texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function icone(nome, classe) {
    const conteudo = ICONES[nome] || ICONES.book;
    return (
      '<svg class="icone ' +
      escapar(classe || "") +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      conteudo +
      "</svg>"
    );
  }

  /**
   * Substitui elementos estáticos com `data-icone="nome"` pelo SVG
   * correspondente. Útil para ícones que ficam no HTML das páginas.
   */
  function hidratarIcones(raiz) {
    const escopo = raiz || document;
    escopo.querySelectorAll("[data-icone]").forEach((elemento) => {
      const nome = elemento.getAttribute("data-icone");
      if (!nome) return;
      elemento.innerHTML = icone(nome);
      elemento.removeAttribute("data-icone");
    });
  }

  function rotuloTipo(tipo) {
    if (tipo === "video") return "Vídeo";
    if (tipo === "playlist") return "Playlist";
    return "Conceito";
  }

  function iconeTipo(tipo) {
    return tipo === "conceito" ? "book" : "play";
  }

  function descricaoTipo(aula) {
    if (aula.tipo === "playlist") return "Playlist do YouTube";
    if (aula.tipo === "video") return "Vídeo do YouTube";
    return "Leitura guiada";
  }

  function extrairIdYoutube(url) {
    if (!url) return null;
    const casamento = String(url).match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    return casamento ? casamento[1] : null;
  }

  function urlEmbed(aula) {
    if (!aula) return null;

    if (aula.tipo === "video" && aula.youtubeId) {
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
        aula.youtubeId
      )}?rel=0&modestbranding=1`;
    }

    if (aula.tipo === "playlist" && aula.playlistId) {
      return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(
        aula.playlistId
      )}&rel=0`;
    }

    return null;
  }

  function contarPalavras(aula) {
    if (!aula || !Array.isArray(aula.conteudo)) return 0;

    const textos = [];
    aula.conteudo.forEach((bloco) => {
      if (bloco.texto) textos.push(bloco.texto);
      if (bloco.titulo) textos.push(bloco.titulo);
      if (Array.isArray(bloco.itens)) textos.push(bloco.itens.join(" "));
      if (Array.isArray(bloco.linhas)) {
        bloco.linhas.forEach((linha) => textos.push(linha.join(" ")));
      }
      if (bloco.codigo) textos.push(bloco.codigo);
    });

    return textos.join(" ").split(/\s+/).filter(Boolean).length;
  }

  function tempoLeitura(aula) {
    const minutos = Math.max(1, Math.ceil(contarPalavras(aula) / 180));
    return `~${minutos} min de leitura`;
  }

  global.UI = {
    escapar,
    formatarTexto,
    normalizar,
    icone,
    hidratarIcones,
    rotuloTipo,
    iconeTipo,
    descricaoTipo,
    extrairIdYoutube,
    urlEmbed,
    tempoLeitura,
  };
})(window);
