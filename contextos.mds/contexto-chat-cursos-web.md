# Contexto do chat — Cursos Web

Atualizado em: 2026-12-05

## Projeto

- Repositório: `CursosWeb`.
- Site estático em HTML, CSS e JavaScript puro; sem framework, build, backend ou dependências de npm.
- Páginas: `index.html` (catálogo) e `trilha.html` (player e módulos).
- Catálogo em `assets/js/data.js`; scripts de UI em `assets/js/`; estilos em `assets/css/styles.css`.
- O site usa vídeos incorporados do YouTube e funciona em servidor estático.

## Estado atual

- A branch ativa ao concluir o último release era `main`, commit `5c9a91a` (`Merge pull request #15 from murilo-paula/develop`).
- `develop` está preservada em `f8f3ad8` (`Merge pull request #14 from murilo-paula/feat/amplia-pagina-trilha`).
- Após a limpeza de branches solicitada, restavam apenas `develop` e `main` localmente e no remoto.
- PR #15 (`develop → main`) foi mesclada. O deploy do GitHub Pages terminou com sucesso; o site responde HTTP 200 e exibe 153 aulas.
- O servidor local foi iniciado em `http://localhost:4173/` e respondeu HTTP 200. Se necessário, confirme se continua ativo antes de usar.
- Não havia alterações pendentes no Git ao final do release.

## Mudanças de produto entregues

### Conteúdo e percurso de estudo — PR #11, release #12

- Catálogo organizado em seis etapas, com pré-requisitos, foco e limites de cada trilha.
- Corrigidos “Passos Inicias” para “Passos Iniciais” e “concact” para “concat”.
- A aula de encerramento de JavaScript foi colocada depois das aulas extras de arrays; TypeScript `Extract` vem antes de `NonNullable`.
- Adicionados seis exercícios conceituais guiados: página responsiva, interface React, desenho de API, aplicação de terminal em Node.js, planejamento de testes e modelagem relacional.
- A auditoria concluiu que o catálogo é uma orientação introdutória, não suficiente sozinho para formar um estagiário apto a trabalhar sem acompanhamento. Essa limitação está documentada no README, na home e nas páginas das trilhas.
- Contagem: 6 trilhas, 20 módulos e 153 aulas.

### Tema escuro, módulos e navegação — PR #13

- Alternância de tema claro/escuro no cabeçalho da home e da trilha.
- A preferência manual é salva em `localStorage["cursosweb:tema:v1"]`; sem escolha salva, o site acompanha a preferência do sistema.
- Módulos recolhíveis com indicação explícita “Módulo 01”, cartões distintos e destaque do módulo aberto.
- Botão de aula/vídeo anterior na página da trilha; fica desabilitado no início e navega na ordem da trilha. A home já oferece “Continue de onde parou”.

### Largura da página de trilha — PR #14

- A página da trilha usa contêiner com largura máxima de 1800 px e distribui player/sidebar proporcionalmente.
- A home mantém sua largura original.
- Testado em 1280, 1440, 1920 e 390 px, sem overflow horizontal.

### Release — PR #15

- Conteúdo de `develop` integrado em `main` e publicado pelo GitHub Pages.

## Histórico recente de PRs

- PR #11: https://github.com/murilo-paula/CursosWeb/pull/11 — conteúdo, percurso e exercícios; mesclada em `develop`.
- PR #12: https://github.com/murilo-paula/CursosWeb/pull/12 — release anterior de `develop` para `main`.
- PR #13: https://github.com/murilo-paula/CursosWeb/pull/13 — tema escuro, módulos mais claros e aula anterior; mesclada em `develop`.
- PR #14: https://github.com/murilo-paula/CursosWeb/pull/14 — layout da trilha mais largo; mesclada em `develop`.
- PR #15: https://github.com/murilo-paula/CursosWeb/pull/15 — release de `develop` para `main`; mesclada e publicada.

## Validações realizadas

- `node --check` em todos os arquivos JavaScript.
- `CURSOS_WEB.validar()` retorna `[]`.
- Navegador: tema persistente entre páginas, navegação para aula/vídeo anterior, deep links, progresso salvo, módulos expansíveis e layout responsivo.
- Home e trilha servidas localmente; deploy do Pages respondeu HTTP 200.
- O build do Pages concluiu com sucesso. A action de upload emitiu apenas um aviso de depreciação do Node.js 20; não impediu o deploy.

## Regras críticas para trabalho futuro

- Não renomear IDs existentes de trilha, módulo ou aula, nem `meta.storageKey`, sem migração: o progresso usa `localStorage["cursosweb:progresso:v1"]` e chaves `trilhaId/moduloId/aulaId`.
- Manter URLs dos deep links `?id=<trilha>&aula=<aula>` e a ordem dos scripts.
- Preservar HTML/CSS/JavaScript puro e textos da interface em PT-BR; nomes de arquivos, funções, classes e variáveis em inglês.
- O tema usa uma chave de armazenamento separada do progresso.
- Fluxo de release: PR de feature para `develop`, depois PR de `develop` para `main`; `develop` deve permanecer disponível.
- Skill do projeto: `.opencode/skills/cursosweb/SKILL.md`.
