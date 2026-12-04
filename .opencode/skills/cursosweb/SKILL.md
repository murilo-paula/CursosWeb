---
name: Cursos Web
description: Contexto, schema e regras para analisar, validar e editar com segurança a plataforma estática Cursos Web (HTML, CSS e JavaScript puro) em Documents/cursosWeb.
---

# Cursos Web — skill de contexto para outras IAs

Esta skill existe para que outra IA consiga **entender o projeto, localizar o conteúdo e alterar trilhas, módulos, aulas, vídeos e textos sem quebrar a navegação nem o progresso dos alunos**.

> **Regra número um:** o catálogo é dado, não markup. Todo conteúdo de curso fica em `assets/js/data.js`. Não edite o HTML para adicionar aulas e não duplique dados em outros arquivos.

---

## 1. O que é o projeto

Plataforma gratuita de onboarding/estudo para desenvolvedores, inspirada em Alura e Rocketseat:

- 6 trilhas, 4 módulos por trilha (em média) e 23 aulas iniciais.
- Aulas em três formatos: vídeo do YouTube, playlist do YouTube e conceito escrito.
- Busca por texto, filtro por categoria e por tecnologia.
- Progresso por aula salvo no `localStorage` do navegador.
- Player embutido via `youtube-nocookie.com`.
- Sem framework, sem build, sem backend e sem dependências de npm.
- Interface em português do Brasil.

Arquivos principais:

```text
C:\Users\Notebook\Documents\cursosWeb\
├─ index.html                  # Página inicial
├─ trilha.html                 # Página de uma trilha (player + módulos)
├─ README.md                   # Visão geral e como rodar
├─ SKILL.md                    # Atalho para esta skill
├─ assets/
│  ├─ favicon.svg
│  ├─ css/
│  │  └─ styles.css            # Tokens, componentes e responsivo
│  └─ js/
│     ├─ data.js               # FONTE DA VERDADE do catálogo + helpers + validação
│     ├─ progresso.js          # Persistência no localStorage
│     ├─ ui.js                 # Ícones, escape, formatação e URLs de embed
│     ├─ app.js                # Renderiza a página inicial e os filtros
│     └─ trilha.js             # Renderiza o player, a sidebar e as ações da aula
└─ .opencode/
   └─ skills/
      └─ cursosweb/
         └─ SKILL.md           # Esta skill
```

Se você está em outro caminho, o projeto é a pasta que contém `index.html`, `trilha.html` e `assets/js/data.js`.

---

## 2. Como rodar e validar

Servidor local recomendado (o `localStorage` fica isolado por origem e o comportamento é igual ao de produção):

```powershell
cd C:\Users\Notebook\Documents\cursosWeb
npx --yes serve . -l 4173
# abra http://localhost:4173
```

Também é possível abrir `index.html` diretamente no navegador, mas prefira um servidor local para testar progresso e links.

Checagem de sintaxe dos scripts:

```powershell
node --check assets/js/data.js
node --check assets/js/progresso.js
node --check assets/js/ui.js
node --check assets/js/app.js
node --check assets/js/trilha.js
```

Checagem do catálogo (deve retornar um array vazio):

```powershell
node -e "global.window=global; require('./assets/js/data.js'); console.log(window.CURSOS_WEB.validar())"
```

A validação roda automaticamente no console de toda página. Qualquer aviso `[Cursos Web] Problemas encontrados no catálogo` precisa ser resolvido antes de concluir a edição.

---

## 3. Fluxo de dados e renderização

```text
data.js (window.CURSOS_WEB)
   │
   ├─ index.html  → app.js      → lê trilhas, categorias, tags
   │                               e Progresso (progresso.js)
   │
   └─ trilha.html → trilha.js   → lê uma trilha por ?id=
                                   e a aula por ?aula=
                                   e Progresso (progresso.js)

progresso.js → localStorage["cursosweb:progresso:v1"]
ui.js        → ícones SVG, escape de HTML, formatação inline e embed do YouTube
styles.css   → tokens visuais, componentes, responsivo
```

Ordem dos scripts (importante; não reordene):

```html
<script src="assets/js/data.js" defer></script>
<script src="assets/js/progresso.js" defer></script>
<script src="assets/js/ui.js" defer></script>
<script src="assets/js/app.js" defer></script>   <!-- ou trilha.js -->
```

Consequências práticas:

- Adicionar uma aula **não exige** mexer em HTML.
- `data.js` precisa ser carregado antes de `progresso.js`, porque o progresso usa `CURSOS_WEB.achatarAulas()`.
- `trilha.js` e `app.js` dependem de `UI` e `Progresso`. Não mova funções de um arquivo para outro sem atualizar a ordem dos scripts.
- O catálogo é renderizado no cliente. Sem JavaScript, a página mostra apenas a estrutura e o aviso de `<noscript>`.

Rotas:

- `index.html` — catálogo.
- `trilha.html?id=<trilhaId>` — trilha. Sem `aula`, abre a última aula acessada ou a primeira não concluída.
- `trilha.html?id=<trilhaId>&aula=<aulaId>` — deep link para uma aula.
- IDs inexistentes mostram a tela “Trilha não encontrada”; aulas inexistentes caem na primeira aula válida.

---

## 4. Schema do catálogo

O objeto global é `window.CURSOS_WEB`.

### 4.1 `meta`

```js
meta: {
  nome: "Cursos Web",
  versao: "1.0.0",
  descricao: "…",
  storageKey: "cursosweb:progresso:v1",
  atualizadoEm: "2026-12-04",
}
```

- `storageKey` é lido por `progresso.js`. **Não altere sem migração** (ver seção 6).
- `versao` é informativa; não controla migração automaticamente.

### 4.2 Categoria

```js
{
  id: "frontend",              // obrigatório, único, kebab-case
  nome: "Front-end",           // obrigatório
  descricao: "Interfaces…",    // opcional
  cor: "#0891b2",              // hexadecimal usada como destaque
}
```

Categorias atuais: `fundamentos`, `frontend`, `backend`, `linguagens`, `qualidade`, `dados`. Uma trilha só pode apontar para uma categoria existente.

### 4.3 Trilha

```js
{
  id: "frontend",                     // obrigatório, único
  titulo: "Front-end na prática",     // obrigatório
  subtitulo: "React e Tailwind…",     // opcional
  descricao: "…",                     // obrigatório, 1–3 frases
  categoriaId: "frontend",            // obrigatório, deve existir
  nivel: "Intermediário",             // "Iniciante" | "Intermediário" | "Avançado"
  icone: "layout",                    // nome de ícone de ui.js
  destaque: false,                    // true → selo "Comece aqui"
  tags: ["React", "Tailwind CSS"],    // 2–6 tags curtas
  modulos: [ /* obrigatório, ≥ 1 */ ],
}
```

### 4.4 Módulo

```js
{
  id: "react",                        // obrigatório, único dentro da trilha
  titulo: "React do zero",            // obrigatório
  descricao: "…",                     // recomendado, 1 frase
  aulas: [ /* obrigatório, ≥ 1 */ ],
}
```

### 4.5 Aula

Campos comuns:

| Campo       | Obrigatório | Regra                                                        |
| ----------- | ----------- | ------------------------------------------------------------ |
| `id`        | sim         | único dentro da trilha; **nunca renomeie sem migração**      |
| `titulo`    | sim         | curto, descritivo, sem clickbait                             |
| `tipo`      | sim         | `video`, `playlist` ou `conceito`                            |
| `canal`     | sim         | `"YouTube"`, `"Curso em Vídeo"` ou `"Cursos Web"`            |
| `descricao` | sim         | 1–2 frases sobre o que o aluno aprende                       |
| `tags`      | sim         | 1–4 tags                                                     |
| `nota`      | não         | aviso em destaque amarelo abaixo do conteúdo                 |

Campos por tipo:

**Vídeo**

```js
{
  id: "git-github",
  titulo: "Git e GitHub: o essencial",
  tipo: "video",
  url: "https://youtu.be/pyM5QLS2h6M?si=ogDwCiwsbyyQCuM9",
  youtubeId: "pyM5QLS2h6M",
  canal: "YouTube",
  descricao: "…",
  tags: ["Git", "GitHub"],
}
```

**Playlist**

```js
{
  id: "html-css-guanabara",
  titulo: "Curso completo de HTML5 e CSS3",
  tipo: "playlist",
  url: "https://www.youtube.com/playlist?list=PLHz_AreHm4dkZ9-atkcmcBaMZdmLHft8n",
  playlistId: "PLHz_AreHm4dkZ9-atkcmcBaMZdmLHft8n",
  canal: "Curso em Vídeo",
  descricao: "…",
  tags: ["HTML", "CSS"],
  nota: "…",
}
```

**Conceito**

```js
{
  id: "tipos-de-testes",
  titulo: "Testes unitários, de integração e E2E",
  tipo: "conceito",
  canal: "Cursos Web",
  descricao: "…",
  tags: ["Testes", "Qualidade"],
  conteudo: [ /* blocos, ver 4.6 */ ],
}
```

Regras de midia:

- O player usa `youtubeId` ou `playlistId`; `url` é o link de “Abrir no YouTube”.
- O embed usa `youtube-nocookie.com`. Não troque por outro domínio sem necessidade.
- Para vídeo, extraia o ID de `youtu.be/ID`, `watch?v=ID`, `shorts/ID` ou `embed/ID`.
- Para playlist, use o valor de `list=`. Se a URL também tiver `v=`, o tipo continua `playlist`.
- Mantenha os parâmetros `?si=` na `url` se eles vieram do material original; eles não afetam o embed.
- Só cadastre conteúdo gratuito e público. Não adicione paywall, pirataria ou hotlink de arquivo.

### 4.6 Blocos de conteúdo conceitual

`conteudo` é um array de blocos renderizados por `trilha.js`:

| `tipo`       | Formato                                              |
| ------------ | ---------------------------------------------------- |
| `paragrafo`  | `{ tipo: "paragrafo", texto: "…" }`                  |
| `subtitulo`  | `{ tipo: "subtitulo", texto: "…" }`                  |
| `lista`      | `{ tipo: "lista", itens: ["…"], ordenada?: true }`   |
| `destaque`   | `{ tipo: "destaque", titulo: "…", texto: "…" }`      |
| `tabela`     | `{ tipo: "tabela", colunas: ["…"], linhas: [["…"]] }`|
| `codigo`     | `{ tipo: "codigo", linguagem: "ts", codigo: "…" }`   |

Formatação inline permitida em textos: `**negrito**` e `` `código` ``. **Não use HTML** dentro de textos: o conteúdo é escapado por `UI.formatarTexto` / `UI.escapar`. Evite asteriscos soltos (itálico não é suportado).

O bloco `codigo` preserva quebras de linha e não interpreta HTML. Use template literal (`\n`) ou string com `\n`.

### 4.7 IDs e chave de progresso

Formato da chave salva:

```text
<trilhaId>/<moduloId>/<aulaId>
ex.: fundamentos/git-github/git-github
```

Por isso:

- Use IDs em `kebab-case`, apenas `[a-z0-9-]`.
- **Nunca** inclua `/`, aspas, espaços ou acentos em IDs.
- Não reutilize o ID de uma aula removida para conteúdo diferente.
- Renomear qualquer um dos três IDs **desconecta** o progresso existente daquela aula.

---

## 5. Passo a passo para ler o estado atual antes de editar

Siga esta ordem, mesmo que a tarefa pareça pequena:

1. **Leia o README e esta skill** para confirmar o caminho do projeto.
2. **Abra `assets/js/data.js`** e localize `meta`, `categorias` e a lista `trilhas`. Use busca por `id:` para navegar sem reler o arquivo inteiro.
3. **Confira a estrutura de uma trilha existente** (um módulo e uma aula de cada tipo) para copiar o padrão real.
4. **Veja a página correspondente** em `app.js` (cards/filtros) ou `trilha.js` (player/sidebar) se a mudança envolver comportamento, não só conteúdo.
5. **Confira `styles.css`** se a mudança for visual. Reuse tokens e classes; não crie um sistema paralelo.
6. **Rode a validação** (`node -e ...`) e abra a aplicação no navegador. Verifique o console.
7. **Faça a menor alteração possível**, preservando IDs existentes.
8. **Valide de novo** e teste os fluxos da seção 10 antes de concluir.

---

## 6. Progresso, persistência e migração

Estado salvo em `localStorage["cursosweb:progresso:v1"]`:

```json
{
  "versao": 1,
  "concluidas": {
    "fundamentos/git-github/git-github": "2026-12-04T13:44:54.060Z"
  },
  "ultimaAula": {
    "trilhaId": "fundamentos",
    "moduloId": "git-github",
    "aulaId": "git-github",
    "em": "2026-12-04T13:44:50.856Z"
  },
  "atualizadoEm": "2026-12-04T13:44:54.060Z"
}
```

Regras:

- `Progresso.progressoTrilha()` e `progressoGeral()` calculam apenas aulas que existem no catálogo atual. Chaves órfãs permanecem no objeto, mas não aparecem na interface.
- Remover uma aula reduz o denominador; não é necessário limpar o `localStorage`.
- Renomear um ID faz a aula “perder” a conclusão. Se for inevitável:
  1. crie uma migração em `progresso.js` antes de mudar os dados;
  2. mapeie chaves antigas para novas;
  3. mantenha a mesma `storageKey` ou crie uma `v2` e migre;
  4. teste com um estado populado.
- Não mude `meta.storageKey` nem a constante de fallback sem migração: os alunos perderiam o progresso.
- Se alterar o formato do estado, incremente `VERSAO` em `progresso.js` e trate estados antigos em `normalizarEstado`.
- O app não tem login; o progresso é local à origem (protocolo + host + porta). Abrir via `file://` e via `http://localhost` são origens diferentes.

Funções disponíveis em `window.Progresso`:

```js
Progresso.CHAVE
Progresso.chaveAula(trilhaId, moduloId, aulaId)
Progresso.ler()
Progresso.estaConcluida(trilhaId, moduloId, aulaId)
Progresso.definirConclusao(trilhaId, moduloId, aulaId, boolean)
Progresso.alternarConclusao(trilhaId, moduloId, aulaId)
Progresso.registrarAcesso(trilhaId, moduloId, aulaId)
Progresso.obterUltimaAula()
Progresso.progressoTrilha(trilha)
Progresso.progressoModulo(trilhaId, modulo)
Progresso.progressoGeral(trilhas)
Progresso.limpar()
```

---

## 7. Receitas de edição

### 7.1 Adicionar uma trilha

1. Adicione (ou reutilize) uma categoria em `categorias`.
2. No fim de `trilhas`, insira um objeto completo com `id` novo, `categoriaId` válido, `icone` existente e pelo menos um módulo.
3. Verifique se `tags` usam nomes consistentes com o restante (ex.: `"Node.js"`, não `"node"`).
4. Rode a validação e abra a home. O card deve aparecer na grade, na contagem e nos filtros automaticamente.
5. Se a trilha for o novo ponto de partida, atualize os links “Começar agora” no HTML e/ou o `destaque: true` da trilha.
6. Não é necessário editar `app.js`: a home percorre `CURSOS_WEB.trilhas`.

### 7.2 Adicionar um módulo

1. Localize a trilha.
2. Adicione ao array `modulos` um objeto com `id` único na trilha, `titulo`, `descricao` e `aulas`.
3. O número do módulo e a barra de progresso são calculados pela ordem do array. Para mudar a ordem, mova o objeto.
4. A sidebar e a página da trilha se atualizam sozinhas.

### 7.3 Adicionar uma aula em vídeo

1. Confirme que o vídeo é gratuito e público.
2. Extraia o ID do YouTube:

```text
https://youtu.be/pyM5QLS2h6M          → pyM5QLS2h6M
https://www.youtube.com/watch?v=ID     → ID
https://www.youtube.com/shorts/ID      → ID
```

3. Adicione a aula no módulo com `tipo: "video"`, `youtubeId`, `url` e `canal`.
4. O título pode ser descritivo; não precisa ser idêntico ao título do YouTube.
5. Rode a validação e abra `trilha.html?id=...&aula=...`. O iframe deve carregar o vídeo e o botão “Abrir no YouTube” deve apontar para a URL original.

### 7.4 Adicionar uma playlist

1. Use `tipo: "playlist"`, `playlistId` (valor de `list=`) e `url` completa.
2. Não preencha `youtubeId` para playlists.
3. Teste o embed: ele usa `videoseries?list=...`. Se a playlist for privada, o player mostrará erro; troque por conteúdo público.

### 7.5 Adicionar uma aula conceitual

1. Use `tipo: "conceito"`, `canal: "Cursos Web"` e `conteudo: []`.
2. Monte os blocos na ordem de leitura: introdução → subtítulos → exemplos → tabela/código → destaque final.
3. Prefira parágrafos curtos (2–4 linhas) e listas para escaneabilidade.
4. Use `destaque` para a mensagem mais importante e `nota` apenas para avisos externos (ex.: diferença MySQL/PostgreSQL).
5. Teste a leitura em 390 px de largura; tabelas têm rolagem horizontal.

### 7.6 Alterar o link da playlist do Guanabara

O link fica na aula `html-css-guanabara`, no módulo `frontend-base` da trilha `fundamentos`:

```js
{
  id: "html-css-guanabara",
  tipo: "playlist",
  url: "https://www.youtube.com/playlist?list=PLHz_AreHm4dkZ9-atkcmcBaMZdmLHft8n",
  playlistId: "PLHz_AreHm4dkZ9-atkcmcBaMZdmLHft8n",
}
```

Troque **os dois campos juntos**. Não altere o `id` da aula se quiser preservar o progresso.

### 7.7 Editar título, descrição, nota ou tags

- Pode editar livremente; esses campos não afetam o progresso.
- Mantenha o tom direto e didático.
- Se adicionar uma tecnologia nova, ela aparece automaticamente no select de filtros via `CURSOS_WEB.listarTags()` (que lê apenas `trilha.tags`).
- Para uma tecnologia aparecer na busca, ela já é considerada em todas as tags de aula. O select usa apenas tags de trilha; se quiser que apareça no filtro, adicione à trilha.

### 7.8 Remover trilha, módulo ou aula

1. Remova o objeto inteiro.
2. Verifique se a página inicial e links estáticos não apontam para ele. Em especial: “Começar agora”, hero, faixa final, rodapé e `trilha.html?id=fundamentos` — todos apontam para `fundamentos`.
3. Se remover a trilha `fundamentos`, atualize os links do `index.html` ou escolha outra trilha de entrada.
4. Se remover uma aula, o progresso antigo fica órfão, mas não quebra. Não é necessário limpar.
5. Se remover uma categoria, remova/ajuste todas as trilhas que a usam. A validação acusa.

### 7.9 Criar uma aula em outro idioma ou canal

- O projeto está em PT-BR. Conteúdo em inglês pode ser cadastrado, mas o texto de apoio deve explicar isso.
- Mantenha `canal` correto. Para vídeos avulsos do YouTube, use `"YouTube"`; para o Guanabara, `"Curso em Vídeo"`; para conteúdo próprio, `"Cursos Web"`.

---

## 8. Convenções visuais e de código

### Código

- JavaScript puro, sem transpilação, sem `import/export`; tudo é IIFE e globais (`window.CURSOS_WEB`, `window.Progresso`, `window.UI`).
- Use `const`/`let`, funções nomeadas, `"use strict"` nas IIFEs.
- Todo texto vindo do catálogo que entra em `innerHTML` deve passar por `UI.escapar` ou `UI.formatarTexto`.
- Não use `eval`, scripts externos, `document.write` ou HTML não escapado.
- Não introduza dependências de CDN sem necessidade; as únicas requisições externas são Google Fonts e YouTube.
- Preserve a ordem dos scripts e os caminhos relativos (`assets/...`).

### Estilo visual

- Tokens em `:root` (`--primaria`, `--texto`, `--borda`, `--raio`, etc.). Reutilize.
- Fonte de títulos: Sora; texto: Inter; código: monospace do sistema.
- Botões: `.botao` + `.botao-primario`, `.botao-secundario`, `.botao-fantasma`, `.botao-sucesso`.
- Cards de trilha são gerados em `app.js`; não crie markup de card em HTML.
- Barras de progresso: `.barra` com `span` interno; largura via `style.width`.
- Tags: `.tag`. Selos: `.selo`, `.selo-suave`, `.selo-destaque`.
- Cores de categoria vêm de `categorias[].cor`; a página da trilha define `--cor-trilha`.
- Ícones disponíveis em `ui.js`: `compass`, `layout`, `server`, `terminal`, `shield`, `database`, `play`, `book`, `check`, `arrow-right`, `arrow-left`, `search`, `external`, `clock`, `sparkles`, `git-branch`, `users`, `layers`, `target`. Use `UI.icone("nome")` ou `data-icone="nome"` no HTML.
- Não use emojis em títulos ou tags.
- Não edite `styles.css` para resolver um problema de dado. Conteúdo novo deve caber no design existente.

### Conteúdo

- Tom direto, acolhedor e sem jargão desnecessário.
- Explique siglas na primeira aparição.
- Cada trilha deve ter uma promessa clara no `descricao`.
- Cada aula deve dizer o que o aluno sai sabendo fazer.
- Nada de conteúdo pago, pirata ou "em breve" sem link. Se faltar vídeo, use uma aula conceitual completa.
- Não invente títulos, canais ou durações que não existam. Em caso de dúvida, use um título descritivo do tema e `canal: "YouTube"`.

---

## 9. Regras para não quebrar navegação e progresso

1. **Nunca** renomeie IDs existentes (`trilha.id`, `modulo.id`, `aula.id`) sem migração.
2. **Nunca** altere a `storageKey` sem migração.
3. Mantenha `id` de trilha único e `id` de módulo único dentro da trilha; a validação acusa duplicatas.
4. `categoriaId` precisa existir em `categorias`.
5. Toda aula precisa de `tipo` válido e dos campos obrigatórios do tipo.
6. Não apague `data.achatarAulas`, `validar`, `obterTrilha`, `obterCategoria`, `obterAula`, `localizarAula`, `listarTags` ou `contarAulas`: o restante do app depende delas.
7. Não remova `Progresso.CHAVE`, `chaveAula`, `progressoTrilha`, `progressoModulo` ou `progressoGeral`.
8. O deep link usa `?id=` e `?aula=`; não troque os nomes dos parâmetros sem atualizar `trilha.js` e os links de `app.js`.
9. A home usa `data-busca`, `data-categoria` e `data-tags` nos cards; se alterar `criarCard`, mantenha esses atributos.
10. O select de tecnologia é populado por `listarTags()`, que lê apenas `trilha.tags`; se quiser uma tag no filtro, adicione à trilha.
11. A aula atual é salva em `ultimaAula`; se remover a aula, a home valida a existência via `obterAula` e ignora o registro órfão.
12. A trilha `fundamentos` é o destino dos CTAs principais. Se ela for removida, atualize `index.html`.

---

## 10. Checklist de validação antes de concluir

- [ ] `node --check` em todos os arquivos JS alterados.
- [ ] `window.CURSOS_WEB.validar()` retorna `[]`.
- [ ] Console do navegador sem erros (avisos do YouTube são externos e aceitáveis).
- [ ] Home: contagem de trilhas/aulas correta; cards aparecem; filtros por busca, categoria e tecnologia funcionam; estado vazio e “limpar filtros” funcionam.
- [ ] Home: progresso geral e faixa “Continue de onde parou” refletem o `localStorage`.
- [ ] Card: progresso da trilha e CTA (“Começar”, “Continuar”, “Revisar”) coerentes.
- [ ] Trilha: hero, tags, módulos, contagem e progresso corretos.
- [ ] Player: vídeo/playlist carrega no iframe `youtube-nocookie.com`; “Abrir no YouTube” aponta para a URL original.
- [ ] Aula conceitual: títulos, listas, tabela (com rolagem), código e caixa de destaque renderizam.
- [ ] Marcar/desmarcar aula atualiza botão, barra da trilha, contador do módulo, sidebar e `localStorage`.
- [ ] Recarregar a página mantém o progresso.
- [ ] “Próxima aula” navega na ordem correta e o último item fica desabilitado.
- [ ] Deep link `trilha.html?id=...&aula=...` abre a aula certa.
- [ ] ID de trilha inválido mostra a tela de erro.
- [ ] Mobile em ~390 px: header, hero, filtros, cards, player, tabela e sidebar sem overflow horizontal indevido.
- [ ] Desktop em ~1000–1280 px: hero em duas colunas, cards em grade e sidebar sticky.
- [ ] Nenhum texto de exemplo, placeholder ou link quebrado foi deixado.

Teste rápido de progresso no console:

```js
Progresso.ler();
Progresso.progressoGeral(CURSOS_WEB.trilhas);
Progresso.progressoTrilha(CURSOS_WEB.obterTrilha("fundamentos"));
```

---

## 11. Definition of done

Uma edição só está concluída quando:

1. O conteúdo está em `data.js`, não duplicado no HTML.
2. A validação retorna zero problemas.
3. A navegação da home para a trilha e entre aulas funciona.
4. O progresso continua sendo salvo e recarregado.
5. O layout se mantém em desktop e mobile.
6. A skill e o README continuam verdadeiros (se você mudou a arquitetura, atualize os dois).
7. Nenhum ID existente foi renomeado sem migração.

---

## 12. Limitações conhecidas (por design)

- Progresso local ao navegador/origem; não há login nem sincronização.
- Sem backend, banco ou API.
- Títulos de vídeos são descritivos e podem não coincidir com o título exato do YouTube.
- O catálogo é estático; não há CMS.
- O player depende da disponibilidade e das permissões de embed do YouTube.
- Não há testes automatizados de interface; a validação é manual + checagem de dados.
- A versão atual tem 6 trilhas e 23 aulas como base inicial.

---

## 13. Atalhos de leitura para outra IA

Se você só tem alguns minutos:

1. Leia `data.js` (schema acima) e localize a trilha/módulo/aula alvo.
2. Leia `progresso.js` antes de tocar em IDs.
3. Leia `app.js` para cards/filtros e `trilha.js` para player/sidebar.
4. Rode a validação.
5. Faça a edição mínima.
6. Teste home + trilha + reload.
7. Atualize o README/skill se a arquitetura mudou.
