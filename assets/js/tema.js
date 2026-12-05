/**
 * ============================================================================
 * CURSOS WEB — TEMA DA INTERFACE
 * ============================================================================
 * A preferência manual fica em localStorage; sem escolha salva, acompanha o
 * tema do sistema. O tema inicial é aplicado no <head> para evitar clarão.
 * ============================================================================
 */

(function () {
  "use strict";

  const CHAVE_TEMA = "cursosweb:tema:v1";
  const raiz = document.documentElement;
  const botao = document.querySelector("[data-theme-toggle]");
  const metaTema = document.querySelector('meta[name="theme-color"]');
  const consultaSistema =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;
  let escolhaManual = false;

  function lerPreferenciaSalva() {
    try {
      const tema = window.localStorage.getItem(CHAVE_TEMA);
      return tema === "light" || tema === "dark" ? tema : null;
    } catch (erro) {
      return null;
    }
  }

  function atualizarControle(tema) {
    if (!botao) return;

    const escuro = tema === "dark";
    const rotulo = escuro ? "Claro" : "Escuro";
    const acao = escuro ? "Ativar tema claro" : "Ativar tema escuro";

    botao.setAttribute("aria-pressed", String(escuro));
    botao.setAttribute("aria-label", acao);
    botao.title = acao;

    const texto = botao.querySelector("[data-theme-label]");
    if (texto) texto.textContent = rotulo;
  }

  function aplicarTema(tema, persistir) {
    const escolhido = tema === "dark" ? "dark" : "light";
    raiz.dataset.theme = escolhido;

    if (metaTema) metaTema.content = escolhido === "dark" ? "#0b1120" : "#4f46e5";
    atualizarControle(escolhido);

    if (persistir) {
      try {
        window.localStorage.setItem(CHAVE_TEMA, escolhido);
      } catch (erro) {
        // O tema continua aplicado nesta página mesmo se o armazenamento estiver indisponível.
      }
    }
  }

  const preferenciaSalva = lerPreferenciaSalva();
  escolhaManual = Boolean(preferenciaSalva);
  const temaInicial = preferenciaSalva || (consultaSistema && consultaSistema.matches ? "dark" : "light");
  aplicarTema(temaInicial, false);

  if (botao) {
    botao.addEventListener("click", () => {
      escolhaManual = true;
      aplicarTema(raiz.dataset.theme === "dark" ? "light" : "dark", true);
    });
  }

  function acompanharTemaDoSistema(evento) {
    if (escolhaManual) return;
    aplicarTema(evento.matches ? "dark" : "light", false);
  }

  if (consultaSistema && typeof consultaSistema.addEventListener === "function") {
    consultaSistema.addEventListener("change", acompanharTemaDoSistema);
  } else if (consultaSistema && typeof consultaSistema.addListener === "function") {
    consultaSistema.addListener(acompanharTemaDoSistema);
  }
})();
