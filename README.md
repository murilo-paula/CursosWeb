# Cursos Web

Plataforma estática de trilhas gratuitas para o onboarding e o estudo de desenvolvedores. A proposta é reunir conteúdo gratuito do YouTube em um caminho organizado, com aulas conceituais próprias, acompanhamento de progresso e uma navegação limpa — inspirada na experiência de Alura e Rocketseat, mas sem mensalidade.

## O que está incluído

- **Página inicial** com visão geral, progresso geral, busca, filtros, cards por etapa, faixa “Continue de onde parou” e alternância de tema claro/escuro.
- **Página de trilha** com player embutido, módulos visualmente separados e expansíveis, orientação de etapa e pré-requisitos, atividades conceituais, conclusão, progresso e navegação entre aulas anterior/próxima.
- **Progresso persistente** em `localStorage`, com chave versionada e deep links por aula (`trilha.html?id=...&aula=...`).
- **Catálogo desacoplado** em JavaScript estruturado: trilhas → módulos → aulas → tags.
- **Skill para outras IAs** em `.opencode/skills/cursosweb/SKILL.md`, documentando schema, convenções e regras para editar sem quebrar a navegação ou o progresso.
- **Sem build, sem backend e sem dependências de npm.** Apenas HTML, CSS e JavaScript puro.

## Stack

- HTML5 semântico
- CSS moderno com variáveis, grid e responsividade
- JavaScript puro (ES2019+) com IIFEs e globais controladas
- YouTube embed via `youtube-nocookie.com`
- `localStorage` para progresso

## Como rodar

Use um servidor estático local para que o `localStorage` tenha uma origem estável. Na raiz do projeto:

```bash
python3 -m http.server 4173
```

Ou, se já tiver o `serve` disponível:

```bash
npx --yes serve . -l 4173
```

Abra **http://localhost:4173**. O catálogo não precisa de etapa de build ou instalação de dependências.

Também funciona abrir `index.html` diretamente no navegador. Nesse caso, o progresso fica associado à origem `file://`, que é diferente da origem do servidor local.

## Estrutura

```text
cursosWeb/
├─ index.html                  # Catálogo e página inicial
├─ trilha.html                 # Player, módulos e aulas
├─ README.md
├─ SKILL.md                    # Atalho para a skill completa
├─ assets/
│  ├─ favicon.svg
│  ├─ css/
│  │  └─ styles.css
│  ├─ img/
│  │  └─ trilhas/              # Ilustrações SVG dos cards
│  └─ js/
│     ├─ data.js               # Catálogo + helpers + validação
│     ├─ progresso.js          # localStorage e cálculos de progresso
│     ├─ ui.js                 # Ícones, escape, formatação e embeds
│     ├─ tema.js               # Alternância e persistência do tema visual
│     ├─ app.js                # Página inicial
│     └─ trilha.js             # Página da trilha
└─ .opencode/
   └─ skills/
      └─ cursosweb/
         └─ SKILL.md           # Skill de contexto para outras IAs
```

## Catálogo inicial

| Trilha | Módulos | Aulas | Papel no caminho |
| --- | --- | --- | --- |
| Fundamentos da Web | 5 | 46 | Base de web, HTML/CSS, Git e prática guiada de página responsiva |
| Node.js & TypeScript | 3 | 90 | Base de programação; JavaScript antes de TypeScript, com exercício de terminal |
| Front-end na prática | 3 | 3 | Introdução a React/Tailwind e projeto guiado de interface |
| Back-end & APIs | 3 | 7 | Introdução a HTTP/APIs e exercício de desenho de contrato |
| Banco de Dados & ORM | 3 | 3 | Introdução a SQL/Prisma e prática de modelagem |
| NestJS, Testes & Segurança | 3 | 4 | Especialização introdutória e matriz de testes para praticar |

Total atual: **6 trilhas, 20 módulos e 153 aulas**, incluindo seis roteiros próprios de prática.

### Avaliação curricular honesta

O catálogo **não é suficiente, sozinho, para formar um estagiário pronto para trabalhar sem acompanhamento**. Ele funciona como orientação inicial e biblioteca de apoio. A maior parte do conteúdo é introdutória e há lacunas importantes em projetos acompanhados, JavaScript no navegador, testes implementados, autenticação, persistência real, publicação e colaboração em um repositório de equipe.

Ordem recomendada, com pré-requisitos indicados também na página de cada trilha:

1. Fundamentos da Web.
2. Node.js & TypeScript — estude primeiro a parte de JavaScript; avance para TypeScript depois.
3. Front-end na prática.
4. Back-end & APIs.
5. Banco de Dados & ORM.
6. NestJS, Testes & Segurança.

As trilhas de Front-end (3 aulas contando o exercício), Banco de Dados (3) e NestJS/Testes/Segurança (4) são **visões introdutórias**, não cursos completos nessas áreas. Os roteiros autorais propõem atividades e critérios de revisão, mas não substituem implementar, testar, publicar e receber feedback em um projeto real. Para evoluir como estagiário, complemente o estudo com tarefas pequenas de um repositório de prática e revisão frequente de uma pessoa mentora.

### Links cadastrados

- Git & GitHub — https://youtu.be/pyM5QLS2h6M
- GitFlow — https://youtu.be/394mc6PV8t8
- React do zero — https://youtu.be/ttfRRdONvxM
- Tailwind CSS — https://youtu.be/DL3IPyEXRKU
- Gerenciador de pacotes — https://youtu.be/5lsE1TTXhFw
- O que é API — https://youtu.be/Q-lyQ7BdDXE
- O que é HTTP — https://youtu.be/3r5kXcLH2Dg
- Verbos HTTP — https://youtu.be/XNWcDodB8ys
- Documentação de API — https://youtu.be/3nl9AzttzBQ
- Node.js — https://youtu.be/k-cHApRy6EY
- JS e Node (playlist de origem, 43 vídeos) — https://www.youtube.com/watch?v=lQAJ-T1QTYc&list=PL9tY_tDo_Q0C0hs1aGgtJbEH1EBlyzZdG
- TypeScript — aulas 1 e 2 + 43 vídeos da playlist de origem
- NestJS — https://youtu.be/ju983eSUw-8
- Segurança — https://youtu.be/aGVN6aHKkE0
- Prisma ORM — https://youtu.be/x39vqeBTUmE
- MySQL — https://youtu.be/Ofktsne-utM
- HTML5 e CSS3 (playlist de origem, 41 vídeos) — https://www.youtube.com/playlist?list=PLHz_AreHm4dkZ9-atkcmcBaMZdmLHft8n

## Como adicionar ou editar conteúdo

Todo o catálogo está em `assets/js/data.js`. O fluxo resumido:

1. Leia `.opencode/skills/cursosweb/SKILL.md`.
2. Localize a trilha/módulo/aula.
3. Adicione o objeto seguindo o schema (trilha → módulos → aulas).
4. Para vídeos, informe `tipo: "video"`, `youtubeId` e `url`.
5. Para playlists, prefira expandir em aulas de vídeo (uma por vídeo). O tipo `"playlist"` continua válido para casos excepcionais.
6. Para conteúdo próprio, informe `tipo: "conceito"` e `conteudo: []`.
7. Rode a validação e teste no navegador.

Validação rápida:

```bash
node -e "global.window=global; require('./assets/js/data.js'); console.log(window.CURSOS_WEB.validar())"
```

O resultado esperado é `[]`. A validação também roda automaticamente no console do navegador.

> **Atenção:** nunca renomeie IDs existentes sem criar uma migração. Eles compõem a chave do progresso do aluno (`trilhaId/moduloId/aulaId`).

## Progresso

- Chave: `cursosweb:progresso:v1`
- Estado: `{ versao, concluidas, ultimaAula, atualizadoEm }`
- Cada aula concluída gera uma chave `trilhaId/moduloId/aulaId`.
- O progresso é recalculado a partir do catálogo atual; chaves órfãs são ignoradas.
- Abrir o site por `file://` e por `http://localhost` cria progressos separados.

## Tema visual

- O botão no cabeçalho alterna entre tema claro e escuro nas duas páginas.
- Sem preferência salva, o site acompanha a configuração de aparência do sistema.
- A escolha manual é armazenada separadamente em `localStorage["cursosweb:tema:v1"]` e vale para todas as páginas desta origem.

## Observações de conteúdo

- A playlist de HTML/CSS do Guanabara é a base recomendada antes de React e está expandida em 41 aulas de vídeo.
- As playlists de JS/Node e TypeScript foram expandidas em aulas de vídeo para que cada conteúdo apareça na lista de módulos, com progresso individual.
- Foram adicionados seis roteiros próprios de prática: página responsiva, interface com React, API, aplicação de terminal em Node.js, planejamento de testes e modelagem relacional.
- O curso de MySQL foi mantido como fundamento de SQL e modelagem. O stack principal do time usa PostgreSQL/psql; a própria aula exibe uma nota explicativa.
- A ordem das aulas complementares de arrays em JavaScript agora vem antes do encerramento do curso. No TypeScript, o episódio `Extract` vem antes de `NonNullable`, seguindo a numeração dos episódios.
- Corrigidos os erros de digitação "Passos Inicias" → "Passos Iniciais" e "concact" → "concat". IDs, links e chaves de progresso das aulas existentes foram mantidos.

## Skill para outras IAs

A skill completa está em:

```text
.opencode/skills/cursosweb/SKILL.md
```

Ela inclui:

- mapa de arquivos e fluxo de dados;
- schema campo a campo de trilhas, módulos, aulas e blocos conceituais;
- regras de IDs, progresso e migração;
- receitas para adicionar/alterar/remover conteúdo;
- convenções visuais, acessibilidade e segurança;
- passo a passo de leitura do estado atual;
- checklist de validação e definição de pronto.

## Limitações

- Não há autenticação, banco de dados ou sincronização entre dispositivos.
- Não há CMS: a edição é feita no arquivo de dados.
- O progresso é local ao navegador e à origem.
- O catálogo inicial é uma base; a skill foi feita para expansão segura.
