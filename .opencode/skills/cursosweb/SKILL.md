---
name: Cursos Web
description: Regras para ler, validar e editar com segurança o catálogo estático Cursos Web (HTML/CSS/JS puro, sem build).
---

# Cursos Web

Plataforma estática PT-BR de trilhas gratuitas: 6 trilhas, 153 aulas. Sem framework, build, backend ou npm.

> **Regra nº 1:** catálogo é dado, não markup. Todo conteúdo fica em `assets/js/data.js`; nunca adicione aulas no HTML nem duplique dados.

## Mapa

| Caminho | Papel |
| --- | --- |
| `index.html` / `trilha.html` | home / trilha (player + módulos) |
| `assets/js/data.js` | **fonte da verdade**: `meta`, `categorias`, `trilhas`, helpers e `validar()` |
| `assets/js/progresso.js` | progresso em `localStorage` |
| `assets/js/ui.js` | ícones, escape, formatação e embed do YouTube |
| `assets/js/tema.js` | alternância e persistência do tema visual |
| `assets/js/app.js` / `trilha.js` | renderiza home/filtros / player + sidebar |
| `assets/css/styles.css` | tokens, componentes e responsivo |

## Rodar e validar

```bash
npx --yes serve . -l 4173   # http://localhost:4173
for f in assets/js/*.js; do node --check "$f"; done
node -e "global.window=global; require('./assets/js/data.js'); console.log(window.CURSOS_WEB.validar())"
```

`validar()` deve retornar `[]`; qualquer aviso `[Cursos Web]` no console precisa ser resolvido. A validação roda em toda página.

## Arquitetura

- Ordem fixa dos scripts (não reordene): `data.js` → `progresso.js` → `ui.js` → `tema.js` → `app.js` ou `trilha.js`, todos com `defer`. `progresso.js` usa `CURSOS_WEB.achatarAulas()`. Um script curto no `<head>` aplica a preferência de tema antes do CSS para evitar clarão.
- Rotas: `index.html`; `trilha.html?id=<trilha>`; `&aula=<aula>` para deep link. Trilha inválida → tela de erro; aula inválida → primeira válida.
- Globais: `CURSOS_WEB`, `Progresso`, `UI`. JS puro em IIFE, sem `import/export`.

## Schema (`window.CURSOS_WEB`)

```js
meta: { nome, versao, descricao, storageKey: "cursosweb:progresso:v1", atualizadoEm }
categoria: { id, nome, descricao?, cor }
trilha: { id, titulo, subtitulo?, descricao, categoriaId, nivel: "Iniciante"|"Intermediário"|"Avançado",
          icone, imagem?, destaque: bool, jornada: { ordem, etapa, prerequisitos: [trilhaId], foco, limite },
          tags: [2–6], modulos: [≥1] }
modulo: { id, titulo, descricao?, aulas: [≥1] }
aula: {
  id, titulo, tipo: "video"|"playlist"|"conceito",
  canal: "YouTube"|"Curso em Vídeo"|"Rincko Dev"|"Cursos Web", descricao, tags: [1–4], nota?,
  // video:     url, youtubeId
  // playlist:  url, playlistId (legado; o catálogo atual expande playlists em aulas de vídeo)
  // conceito:  conteudo: [blocos ≥1]
}
```

- Categorias: `fundamentos, frontend, backend, linguagens, qualidade, dados`.
- IDs em `kebab-case` (`[a-z0-9-]`): trilha único global, módulo único na trilha, aula única na chave `trilha/modulo/aula`. `categoriaId` precisa existir. `url` sempre `https://`.
- `meta.versao` é informativa; não controla migração.

## Blocos de `conteudo`

| tipo | formato |
| --- | --- |
| `paragrafo` | `{ tipo, texto }` |
| `subtitulo` | `{ tipo, texto }` |
| `lista` | `{ tipo, itens: [], ordenada?: true }` |
| `destaque` | `{ tipo, titulo, texto }` |
| `tabela` | `{ tipo, colunas: [], linhas: [[]] }` |
| `codigo` | `{ tipo, linguagem?, codigo }` |

Texto aceita só `**negrito**` e `` `código` ``; **sem HTML** e sem itálico. `codigo` preserva `\n`.

## Progresso (crítico)

- Estado em `localStorage["cursosweb:progresso:v1"]`: `{ versao, concluidas: { "trilha/modulo/aula": dataISO }, ultimaAula, atualizadoEm }`.
- **Nunca renomeie IDs nem `storageKey` sem migração** em `progresso.js` (`VERSAO`/`normalizarEstado`): renomear desconecta o progresso.
- Remover aula deixa chave órfã inofensiva; não precisa limpar o `localStorage`.
- Progresso é local à origem (protocolo + host + porta); sem login ou sincronização.
- API: `Progresso.chaveAula/ler/estaConcluida/definirConclusao/alternarConclusao/registrarAcesso/obterUltimaAula/progressoTrilha/progressoModulo/progressoGeral/limpar`.
- Tema é uma preferência separada em `localStorage["cursosweb:tema:v1"]`; não altera nem migra o estado de progresso.

## Receitas

- **Trilha:** objeto completo em `trilhas`, com categoria válida, ícone existente e ≥1 módulo; home e filtros se atualizam sozinhos. `destaque: true` → selo "Comece aqui". `imagem` opcional aponta para um SVG em `assets/img/trilhas/` e vira o banner do card. `jornada` informa ordem, etapa, pré-requisitos, foco e limites do conteúdo; mantenha pré-requisitos como IDs válidos e descreva o escopo sem prometer domínio profissional.
- **Módulo:** inserir em `modulos`; a ordem do array define numeração e progresso.
- **Vídeo:** `tipo:"video"`, `youtubeId` extraído de `youtu.be/ID`, `watch?v=ID`, `shorts/ID` ou `embed/ID`; `url` original e `canal`.
- **Playlist (legado):** prefira expandir em aulas `video`, uma por vídeo. Se for inevitável, use `tipo:"playlist"`, `playlistId` = valor de `list=` e `url` completa; sem `youtubeId`.
- **Conceito:** `tipo:"conceito"`, `canal:"Cursos Web"`, blocos na ordem introdução → subtítulos → exemplos → tabela/código → destaque.
- **Remover:** apagar o objeto e checar links estáticos; `fundamentos` é o destino dos CTAs de `index.html`.
- **Texto/tags:** editar livremente (não afeta progresso). O filtro de tecnologia lê apenas `trilha.tags`.
- Só conteúdo gratuito e público; não invente títulos, canais ou durações.

## Convenções

- Escape todo texto do catálogo em `innerHTML` com `UI.escapar`/`UI.formatarTexto`; proibido `eval`, HTML cru e `document.write`.
- Sem dependências novas; externo apenas Google Fonts e YouTube (`youtube-nocookie.com`).
- Reutilize tokens CSS (`--primaria`, `--texto`, `--borda`, `--raio-*`, `--texto-*`, `--esp-*`) e classes (`.botao*`, `.card-trilha`, `.barra`, `.tag`, `.selo*`, `.chip`). Não crie sistema visual paralelo nem edite CSS para resolver problema de dado.
- Cards são gerados em `app.js`; não crie markup de card no HTML. A ordem visual da home segue `jornada.ordem`.
- Módulos da trilha usam `<details>/<summary>` nativos: cada módulo precisa ser visualmente distinto, a seleção de uma aula abre o módulo correspondente e o foco do teclado permanece visível.
- O tema manual usa `data-theme="light|dark"`, prefere o sistema quando não há escolha salva e atualiza ambas as páginas sem alterar o progresso.
- Ícones: `compass, layout, server, terminal, shield, database, play, book, check, arrow-right, arrow-left, search, external, clock, moon, sun, sparkles, git-branch, users, layers, target` via `UI.icone(nome)` ou `data-icone`.
- Tom direto e didático, PT-BR, sem emojis; explique siglas na primeira aparição.

## Não quebrar

1. IDs existentes e `meta.storageKey` (sem migração).
2. Ordem dos scripts e nomes dos parâmetros `?id=`/`?aula=`.
3. `categoriaId` válido e unicidade dos IDs.
4. Helpers de `data.js` (`achatarAulas, validar, obterTrilha, obterCategoria, obterAula, localizarAula, listarTags, contarAulas`) e API de `Progresso`.
5. Atributos `data-busca`, `data-categoria` e `data-tags` dos cards (usados pelos filtros).
6. CTAs que apontam para `fundamentos`, caso essa trilha seja removida.

## Checklist

- [ ] `node --check` nos JS alterados.
- [ ] `CURSOS_WEB.validar()` → `[]`; console limpo.
- [ ] Home: contagem, cards, busca, filtros de categoria/tecnologia e estado vazio.
- [ ] Tema: alternância claro/escuro, preferência persistida entre páginas e cores legíveis.
- [ ] Progresso: marcar/desmarcar, recarregar, barras e "Continue de onde parou".
- [ ] Trilha: player/playlist/conceito, orientação/pré-requisitos da jornada, módulos expansíveis, selecionar aula abre o módulo, "Aula X de Y", "Abrir no YouTube", aula anterior/próxima, atalho de módulos no mobile e deep link.
- [ ] Mobile ~390px e desktop ~1000–1920px sem overflow; na página de trilha, usar a largura disponível sem esticar a home.
- [ ] Sem placeholder ou link quebrado; README/skill atualizados se a arquitetura mudou.

## Limites

Local ao navegador (sem login, backend ou CMS); player depende do YouTube; sem testes automatizados de interface.
