/**
 * ============================================================================
 * CURSOS WEB — PROGRESSO DO ALUNO
 * ============================================================================
 * O progresso é salvo no localStorage do navegador. A chave é versionada
 * (`cursosweb:progresso:v1`) e cada aula é identificada por:
 *
 *     trilhaId/moduloId/aulaId
 *
 * REGRA CRÍTICA: nunca renomeie ou reutilize IDs de trilha, módulo ou aula sem
 * criar uma migração. Se os IDs mudarem, o progresso antigo deixa de casar com
 * as aulas novas.
 * ============================================================================
 */

(function (global) {
  const VERSAO = 1;
  const CHAVE =
    (global.CURSOS_WEB && global.CURSOS_WEB.meta && global.CURSOS_WEB.meta.storageKey) ||
    "cursosweb:progresso:v1";

  let memoria = null;

  function estadoInicial() {
    return {
      versao: VERSAO,
      concluidas: {},
      ultimaAula: null,
      atualizadoEm: null,
    };
  }

  function normalizarEstado(estado) {
    if (!estado || typeof estado !== "object") return estadoInicial();

    return {
      versao: VERSAO,
      concluidas:
        estado.concluidas && typeof estado.concluidas === "object" ? { ...estado.concluidas } : {},
      ultimaAula:
        estado.ultimaAula && typeof estado.ultimaAula === "object" ? { ...estado.ultimaAula } : null,
      atualizadoEm: typeof estado.atualizadoEm === "string" ? estado.atualizadoEm : null,
    };
  }

  function ler() {
    if (memoria) return normalizarEstado(memoria);

    try {
      const bruto = global.localStorage.getItem(CHAVE);
      if (!bruto) return estadoInicial();

      const estado = JSON.parse(bruto);
      memoria = normalizarEstado(estado);
      return normalizarEstado(memoria);
    } catch (erro) {
      console.warn("[Cursos Web] Não foi possível ler o progresso salvo. Usando estado em memória.", erro);
      memoria = estadoInicial();
      return normalizarEstado(memoria);
    }
  }

  function salvar(estado) {
    const normalizado = normalizarEstado(estado);
    normalizado.atualizadoEm = new Date().toISOString();
    memoria = normalizado;

    try {
      global.localStorage.setItem(CHAVE, JSON.stringify(normalizado));
    } catch (erro) {
      console.warn("[Cursos Web] Não foi possível salvar no localStorage. O progresso vale só nesta aba.", erro);
    }

    return normalizado;
  }

  function chaveAula(trilhaId, moduloId, aulaId) {
    return `${trilhaId}/${moduloId}/${aulaId}`;
  }

  function estaConcluida(trilhaId, moduloId, aulaId) {
    const estado = ler();
    return Boolean(estado.concluidas[chaveAula(trilhaId, moduloId, aulaId)]);
  }

  function definirConclusao(trilhaId, moduloId, aulaId, concluida) {
    const estado = ler();
    const chave = chaveAula(trilhaId, moduloId, aulaId);

    if (concluida) {
      estado.concluidas[chave] = new Date().toISOString();
    } else {
      delete estado.concluidas[chave];
    }

    return salvar(estado);
  }

  function alternarConclusao(trilhaId, moduloId, aulaId) {
    return definirConclusao(trilhaId, moduloId, aulaId, !estaConcluida(trilhaId, moduloId, aulaId));
  }

  function registrarAcesso(trilhaId, moduloId, aulaId) {
    const estado = ler();
    estado.ultimaAula = {
      trilhaId,
      moduloId,
      aulaId,
      em: new Date().toISOString(),
    };
    return salvar(estado);
  }

  function obterUltimaAula() {
    return ler().ultimaAula;
  }

  function progressoTrilha(trilha) {
    const aulas = global.CURSOS_WEB ? global.CURSOS_WEB.achatarAulas(trilha) : [];
    const estado = ler();
    const total = aulas.length;
    let concluidas = 0;

    aulas.forEach(({ chave }) => {
      if (estado.concluidas[chave]) concluidas += 1;
    });

    return {
      total,
      concluidas,
      restantes: Math.max(0, total - concluidas),
      percentual: total === 0 ? 0 : Math.round((concluidas / total) * 100),
    };
  }

  function progressoModulo(trilhaId, modulo) {
    const estado = ler();
    const aulas = Array.isArray(modulo.aulas) ? modulo.aulas : [];
    let concluidas = 0;

    aulas.forEach((aula) => {
      if (estado.concluidas[chaveAula(trilhaId, modulo.id, aula.id)]) concluidas += 1;
    });

    return {
      total: aulas.length,
      concluidas,
      percentual: aulas.length === 0 ? 0 : Math.round((concluidas / aulas.length) * 100),
    };
  }

  function progressoGeral(trilhas) {
    const estado = ler();
    let total = 0;
    let concluidas = 0;

    (trilhas || []).forEach((trilha) => {
      (global.CURSOS_WEB ? global.CURSOS_WEB.achatarAulas(trilha) : []).forEach(({ chave }) => {
        total += 1;
        if (estado.concluidas[chave]) concluidas += 1;
      });
    });

    return {
      total,
      concluidas,
      restantes: Math.max(0, total - concluidas),
      percentual: total === 0 ? 0 : Math.round((concluidas / total) * 100),
    };
  }

  function limpar() {
    memoria = estadoInicial();
    try {
      global.localStorage.removeItem(CHAVE);
    } catch (erro) {
      console.warn("[Cursos Web] Não foi possível limpar o progresso salvo.", erro);
    }
    return normalizarEstado(memoria);
  }

  global.Progresso = {
    CHAVE,
    chaveAula,
    ler,
    limpar,
    estaConcluida,
    definirConclusao,
    alternarConclusao,
    registrarAcesso,
    obterUltimaAula,
    progressoTrilha,
    progressoModulo,
    progressoGeral,
  };
})(window);
