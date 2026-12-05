# AGENTS.md

## Projeto e pontos de entrada

- Site estático em HTML/CSS/JavaScript puro: sem `package.json`, build, npm ou runner de testes. As páginas são `index.html` e `trilha.html`; o catálogo tem como fonte única `assets/js/data.js`.
- Não cadastre aulas no HTML. A ordem dos arrays em `data.js` define a sequência exibida.
- Ordem dos scripts `defer` nas duas páginas: `data.js` → `progresso.js` → `ui.js` → `tema.js` → `app.js` ou `trilha.js`. São IIFEs com globais (`CURSOS_WEB`, `Progresso`, `UI`), não use imports nem módulos.
- A skill `.opencode/skills/cursosweb/SKILL.md` é a referência completa para o schema, edição do catálogo, acessibilidade e checklist. Leia-a antes de alterar dados ou navegação.

## Restrições que afetam o comportamento

- Não renomeie IDs de trilha, módulo ou aula nem `CURSOS_WEB.meta.storageKey` sem migração: as chaves de conclusão são `trilhaId/moduloId/aulaId` em `localStorage["cursosweb:progresso:v1"]`. Mover uma aula para outro módulo também muda sua chave.
- Deep links usam `trilha.html?id=<trilha>&aula=<aula>`. A ordem dos scripts e esses parâmetros fazem parte da navegação e do histórico.
- Progresso e tema são estados locais e independentes: a preferência visual usa `localStorage["cursosweb:tema:v1"]`.
- Escape conteúdo dinâmico antes de inseri-lo no HTML; use `UI.escapar` ou `UI.formatarTexto`, nunca HTML bruto.
- Textos visíveis em PT-BR; nomes de arquivos, funções, classes e variáveis em inglês.
- Ao alterar o total de aulas, atualize também os números estáticos de fallback em `index.html` e a tabela/contagem do `README.md`.

## Rodar e validar

Na raiz do repositório, sirva os arquivos estaticamente:

```bash
python3 -m http.server 4173
```

Abra `http://localhost:4173/`. Para validação rápida, sem instalar dependências:

```bash
for f in assets/js/*.js; do node --check "$f"; done
node -e 'global.window=global; require("./assets/js/data.js"); console.log(window.CURSOS_WEB.validar())'
```

O catálogo deve retornar `[]`. Não há suite automatizada de UI; após mudanças, confira no navegador o fluxo afetado, deep links/progresso e tamanhos mobile (~390px) e desktop (até ~1920px).

## Branches e publicação

- Desenvolva em branch de trabalho e abra PR para `develop`.
- Publique por PR de `develop` para `main`; `main` é a branch publicada no GitHub Pages. Preserve `develop`.
