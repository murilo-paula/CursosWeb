/**
 * ============================================================================
 * CURSOS WEB — CATÁLOGO DE TRILHAS, MÓDULOS E AULAS
 * ============================================================================
 * Este é o único arquivo que precisa ser editado para adicionar ou alterar
 * conteúdo da plataforma.
 *
 * Leia a skill em `.opencode/skills/cursosweb/SKILL.md` antes de mudar IDs,
 * remover aulas ou alterar a estrutura. IDs são usados para salvar o progresso
 * do aluno no localStorage e NÃO devem ser renomeados sem migração.
 *
 * Formatos aceitos em `tipo`:
 *   - "video"    → aula com um vídeo do YouTube (campo `youtubeId`)
 *   - "playlist" → aula com uma playlist do YouTube (campo `playlistId`)
 *   - "conceito" → aula de leitura própria (campo `conteudo`)
 * ============================================================================
 */

window.CURSOS_WEB = {
  meta: {
    nome: "Cursos Web",
    versao: "1.0.0",
    descricao: "Trilhas gratuitas de onboarding para desenvolvedores.",
    storageKey: "cursosweb:progresso:v1",
    atualizadoEm: "2026-12-04",
  },

  categorias: [
    {
      id: "fundamentos",
      nome: "Fundamentos",
      descricao: "A base para quem está começando.",
      cor: "#4f46e5",
    },
    {
      id: "frontend",
      nome: "Front-end",
      descricao: "Interfaces, componentes e estilos.",
      cor: "#0891b2",
    },
    {
      id: "backend",
      nome: "Back-end",
      descricao: "APIs, servidores e integrações.",
      cor: "#059669",
    },
    {
      id: "linguagens",
      nome: "Linguagens",
      descricao: "JavaScript, TypeScript e runtime.",
      cor: "#d97706",
    },
    {
      id: "qualidade",
      nome: "Frameworks & Qualidade",
      descricao: "NestJS, testes e segurança.",
      cor: "#e11d48",
    },
    {
      id: "dados",
      nome: "Dados",
      descricao: "SQL, bancos relacionais e ORMs.",
      cor: "#7c3aed",
    },
  ],

  trilhas: [
    /* ======================================================================
     * 1. FUNDAMENTOS
     * ==================================================================== */
    {
      id: "fundamentos",
      titulo: "Fundamentos da Web",
      subtitulo: "A base que todo dev precisa",
      descricao:
        "Entenda como a web funciona por baixo dos panos, domine a base de HTML e CSS, versione código com Git e GitHub e descubra como usar IA com responsabilidade no dia a dia.",
      categoriaId: "fundamentos",
      nivel: "Iniciante",
      icone: "compass",
      imagem: "assets/img/trilhas/fundamentos.svg",
      destaque: true,
      tags: ["HTML", "CSS", "Git", "GitHub", "HTTP", "IA"],
      modulos: [
        {
          id: "frontend-base",
          titulo: "Base de Front-end: HTML e CSS",
          descricao: "A estrutura e a apresentação de qualquer página.",
          aulas: [
            {
              id: "html-css-guanabara",
              titulo: "Curso completo de HTML5 e CSS3",
              tipo: "playlist",
              url: "https://www.youtube.com/playlist?list=PLHz_AreHm4dkZ9-atkcmcBaMZdmLHft8n",
              playlistId: "PLHz_AreHm4dkZ9-atkcmcBaMZdmLHft8n",
              canal: "Curso em Vídeo",
              descricao:
                "A playlist do professor Gustavo Guanabara cobre HTML5 e CSS3 do zero, com exercícios e projetos. É a base recomendada antes de partir para frameworks como React.",
              tags: ["HTML", "CSS", "Front-end"],
              nota:
                "Sugestão: comece pelo Módulo 1 e faça os exercícios em paralelo. A playlist cobre os cinco módulos; adapte o ritmo à sua base.",
            },
          ],
        },
        {
          id: "web-por-dentro",
          titulo: "Como a web funciona",
          descricao: "Cliente, servidor, APIs, HTTP e documentação.",
          aulas: [
            {
              id: "web-api-http",
              titulo: "Back-end, APIs e HTTP sem mistério",
              tipo: "conceito",
              canal: "Cursos Web",
              descricao:
                "Um guia direto sobre o caminho que uma requisição percorre, o vocabulário de APIs e os verbos HTTP que você vai encontrar em qualquer projeto.",
              tags: ["HTTP", "API", "Back-end"],
              conteudo: [
                {
                  tipo: "paragrafo",
                  texto:
                    "Quando você abre um site, o navegador (cliente) envia um pedido para outro computador (servidor) e recebe uma resposta. Essa conversa acontece em milissegundos e é a base de tudo que vamos estudar.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Front-end, back-end e o meio de campo",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "O **front-end** é a parte que roda no navegador: HTML, CSS e JavaScript. O **back-end** roda no servidor: regras de negócio, banco de dados, autenticação e integrações. Entre os dois existe um contrato de comunicação — normalmente uma **API**.",
                },
                {
                  tipo: "lista",
                  itens: [
                    "**Front-end:** telas, componentes, acessibilidade e experiência do usuário.",
                    "**Back-end:** validações, regras de negócio, persistência e segurança.",
                    "**API:** a ponte que permite que os dois lados conversem sem conhecer os detalhes internos um do outro.",
                  ],
                },
                {
                  tipo: "subtitulo",
                  texto: "API: a porta de entrada do back-end",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "API significa Application Programming Interface. Na web, ela expõe operações que outros sistemas podem chamar: listar alunos, criar um pedido, atualizar um perfil. Cada operação tem um endereço (endpoint), um verbo HTTP e um formato de resposta — quase sempre **JSON**.",
                },
                {
                  tipo: "codigo",
                  linguagem: "http",
                  codigo:
                    "GET /api/alunos?turma=front-end HTTP/1.1\nHost: api.exemplo.com\nAuthorization: Bearer <token>",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "A resposta de uma API bem-feita informa o status, entrega os dados e explica erros de forma previsível. É isso que permite ao front-end tratar sucesso e falha sem adivinhar.",
                },
                {
                  tipo: "subtitulo",
                  texto: "HTTP em uma frase",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "HTTP é o protocolo que define como pedidos e respostas viajam. Ele é **stateless**: cada requisição precisa carregar o contexto necessário, como autenticação e parâmetros. O servidor não guarda a conversa anterior por padrão.",
                },
                {
                  tipo: "tabela",
                  colunas: ["Verbo", "Uso comum", "Exemplo"],
                  linhas: [
                    ["GET", "Ler dados", "Listar alunos"],
                    ["POST", "Criar um recurso", "Cadastrar um aluno"],
                    ["PUT", "Substituir um recurso", "Atualizar todos os dados de um perfil"],
                    ["PATCH", "Atualizar parcialmente", "Alterar apenas o e-mail"],
                    ["DELETE", "Remover um recurso", "Excluir um cadastro"],
                  ],
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "Os códigos de status contam o resultado: **2xx** indica sucesso, **4xx** aponta erro do cliente (como dados inválidos ou falta de permissão) e **5xx** indica falha no servidor. Saber ler esses códigos economiza muito tempo de debug.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Documentação não é burocracia",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "Uma boa documentação de API responde: quais endpoints existem, quais dados entram, quais dados saem, como autenticar e quais erros podem acontecer. OpenAPI e Swagger são formatos comuns para descrever isso de forma testável.",
                },
                {
                  tipo: "destaque",
                  titulo: "Como praticar",
                  texto:
                    "Assista aos vídeos da trilha **Back-end & APIs** e teste uma API pública com Postman, Insomnia ou `curl`. Tente fazer um GET, um POST e provocar um erro 404 de propósito. Ver o status mudar fixa o conceito.",
                },
              ],
            },
          ],
        },
        {
          id: "git-github",
          titulo: "Git, GitHub e GitFlow",
          descricao: "Versione, colabore e organize o fluxo de branches.",
          aulas: [
            {
              id: "git-github",
              titulo: "Git e GitHub: o essencial",
              tipo: "video",
              url: "https://youtu.be/pyM5QLS2h6M?si=ogDwCiwsbyyQCuM9",
              youtubeId: "pyM5QLS2h6M",
              canal: "YouTube",
              descricao:
                "Do primeiro commit ao repositório remoto: entenda o papel do Git no versionamento e do GitHub na colaboração.",
              tags: ["Git", "GitHub", "Versionamento"],
            },
            {
              id: "gitflow",
              titulo: "GitFlow: organizando branches e releases",
              tipo: "video",
              url: "https://youtu.be/394mc6PV8t8?si=VpnGxsBgkQRdCtwN",
              youtubeId: "394mc6PV8t8",
              canal: "YouTube",
              descricao:
                "Como um fluxo de branches bem definido evita conflitos, organiza entregas e deixa o histórico do time compreensível.",
              tags: ["Git", "GitFlow", "Branches"],
            },
          ],
        },
        {
          id: "ia-dev",
          titulo: "IA para desenvolvedores",
          descricao: "Como usar IA como copiloto sem terceirizar o cérebro.",
          aulas: [
            {
              id: "ia-desenvolvimento",
              titulo: "IA como copiloto no desenvolvimento",
              tipo: "conceito",
              canal: "Cursos Web",
              descricao:
                "O que a IA generativa faz bem, onde ela erra, como escrever bons prompts e quais cuidados tomar com código, dados e segurança.",
              tags: ["IA", "Produtividade", "Boas práticas"],
              conteudo: [
                {
                  tipo: "paragrafo",
                  texto:
                    "Ferramentas de IA generativa viraram parte do dia a dia de quem programa. Elas ajudam a explicar erros, sugerir testes, rascunhar código e documentar. O ponto central é entender que a IA **acelera** o trabalho, mas não substitui o julgamento de quem está desenvolvendo.",
                },
                {
                  tipo: "subtitulo",
                  texto: "O que um modelo de linguagem faz",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "Um LLM (Large Language Model) aprende padrões estatísticos em grandes volumes de texto e gera a continuação mais provável para o que você pediu. Ele não consulta a verdade nem executa o código mentalmente: por isso pode inventar funções, bibliotecas e respostas com muita confiança.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Onde a IA ajuda de verdade",
                },
                {
                  tipo: "lista",
                  itens: [
                    "Explicar um erro de compilação ou um stack trace em linguagem simples.",
                    "Gerar casos de teste a partir de uma regra de negócio.",
                    "Sugerir refatorações e nomes melhores para funções e variáveis.",
                    "Resumir documentação e criar rascunhos de README ou comentários.",
                    "Servir de 'patinho de borracha': descrever o problema e raciocinar junto.",
                  ],
                },
                {
                  tipo: "subtitulo",
                  texto: "Um bom prompt parece um bom ticket",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "Quanto mais contexto você der, menos a IA precisa adivinhar. Diga o objetivo, a stack, as restrições e o formato esperado. Peça também que ela explique o raciocínio e aponte incertezas.",
                },
                {
                  tipo: "codigo",
                  linguagem: "texto",
                  codigo:
                    "Contexto: projeto Node.js + TypeScript, usando Express.\nObjetivo: criar um middleware de validação de e-mail.\nRestrições: sem novas dependências; retornar 400 com mensagem clara.\nFormato: mostre o código, explique as escolhas e liste os testes necessários.",
                },
                {
                  tipo: "subtitulo",
                  texto: "O que nunca delegar sem revisar",
                },
                {
                  tipo: "lista",
                  itens: [
                    "**Código que você não entende:** se não consegue explicar, não coloque em produção.",
                    "**Segredos e dados sensíveis:** nunca cole tokens, senhas ou dados de clientes em ferramentas públicas. Verifique a política da empresa.",
                    "**Decisões de arquitetura:** a IA pode sugerir alternativas, mas o contexto do time e do produto é seu.",
                    "**Licenças e propriedade intelectual:** confirme a origem e a compatibilidade de qualquer trecho reaproveitado.",
                  ],
                },
                {
                  tipo: "destaque",
                  titulo: "Regra de ouro",
                  texto:
                    "Trate a IA como uma estagiária muito rápida: ótima para explorar opções, mas todo resultado precisa passar por revisão, teste e senso crítico. Você é o responsável final pelo código.",
                },
              ],
            },
          ],
        },
      ],
    },

    /* ======================================================================
     * 2. FRONT-END
     * ==================================================================== */
    {
      id: "frontend",
      titulo: "Front-end na prática",
      subtitulo: "React e Tailwind do zero",
      descricao:
        "Construa interfaces modernas com componentes React e estilização utilitária com Tailwind CSS. Ideal depois de entender o básico de HTML, CSS e JavaScript.",
      categoriaId: "frontend",
      nivel: "Intermediário",
      icone: "layout",
      imagem: "assets/img/trilhas/frontend.svg",
      destaque: false,
      tags: ["React", "Tailwind CSS", "Componentes", "CSS"],
      modulos: [
        {
          id: "react",
          titulo: "React do zero",
          descricao: "Componentes, estado, props e o modelo mental da biblioteca.",
          aulas: [
            {
              id: "react-zero",
              titulo: "React do zero: componentes, estado e props",
              tipo: "video",
              url: "https://youtu.be/ttfRRdONvxM?si=0JXw-Y2UnMnSV0cZ",
              youtubeId: "ttfRRdONvxM",
              canal: "YouTube",
              descricao:
                "Uma introdução prática ao React: criar componentes, passar dados com props, controlar estado e compor a interface sem complicação.",
              tags: ["React", "JavaScript", "Front-end"],
            },
          ],
        },
        {
          id: "tailwind",
          titulo: "Tailwind CSS",
          descricao: "Estilização utilitária, responsividade e consistência visual.",
          aulas: [
            {
              id: "tailwind-css",
              titulo: "Tailwind CSS: estilizando com utilitários",
              tipo: "video",
              url: "https://youtu.be/DL3IPyEXRKU?si=yVymvV_w16qmJWP3",
              youtubeId: "DL3IPyEXRKU",
              canal: "YouTube",
              descricao:
                "Aprenda o modelo de classes utilitárias do Tailwind, como montar layouts responsivos e por que ele acelera a construção de interfaces consistentes.",
              tags: ["Tailwind CSS", "CSS", "Front-end"],
            },
          ],
        },
      ],
    },

    /* ======================================================================
     * 3. BACK-END & APIS
     * ==================================================================== */
    {
      id: "backend-apis",
      titulo: "Back-end & APIs",
      subtitulo: "HTTP, verbos e documentação",
      descricao:
        "Entenda como servidores expõem dados, como funciona o protocolo HTTP e como documentar uma API que outras pessoas conseguem usar sem sofrimento.",
      categoriaId: "backend",
      nivel: "Iniciante",
      icone: "server",
      imagem: "assets/img/trilhas/backend-apis.svg",
      destaque: false,
      tags: ["API", "HTTP", "REST", "npm", "Back-end"],
      modulos: [
        {
          id: "ferramentas",
          titulo: "Ferramentas e ambiente",
          descricao: "Dependências, scripts e o ecossistema de pacotes.",
          aulas: [
            {
              id: "gerenciador-pacotes",
              titulo: "Gerenciador de pacotes: npm, yarn e pnpm",
              tipo: "video",
              url: "https://youtu.be/5lsE1TTXhFw?si=R-9HmzpgX3wqZHvv",
              youtubeId: "5lsE1TTXhFw",
              canal: "YouTube",
              descricao:
                "O que é um gerenciador de pacotes, para que serve o package.json e como instalar, remover e organizar dependências de um projeto.",
              tags: ["npm", "Dependências", "Node.js"],
            },
          ],
        },
        {
          id: "apis-http",
          titulo: "APIs e HTTP",
          descricao: "O vocabulário essencial para consumir e criar APIs.",
          aulas: [
            {
              id: "o-que-e-api",
              titulo: "O que é uma API?",
              tipo: "video",
              url: "https://youtu.be/Q-lyQ7BdDXE?si=V0UdhNblJf7QAej4",
              youtubeId: "Q-lyQ7BdDXE",
              canal: "YouTube",
              descricao:
                "Uma explicação direta sobre APIs, contratos de comunicação e por que elas são a espinha dorsal de qualquer aplicação moderna.",
              tags: ["API", "Back-end"],
            },
            {
              id: "o-que-e-http",
              titulo: "O que é HTTP?",
              tipo: "video",
              url: "https://youtu.be/3r5kXcLH2Dg?si=Ew0Wt0C-lnpBcyFB",
              youtubeId: "3r5kXcLH2Dg",
              canal: "YouTube",
              descricao:
                "O protocolo por trás da web: requisições, respostas, cabeçalhos, status e o modelo cliente-servidor.",
              tags: ["HTTP", "Web", "Back-end"],
            },
            {
              id: "verbos-http",
              titulo: "Verbos HTTP na prática",
              tipo: "video",
              url: "https://youtu.be/XNWcDodB8ys?si=-6KE7DoMLWhF6Kb0",
              youtubeId: "XNWcDodB8ys",
              canal: "YouTube",
              descricao:
                "GET, POST, PUT, PATCH e DELETE: quando usar cada verbo e como escolher a semântica correta para cada operação.",
              tags: ["HTTP", "REST", "API"],
            },
            {
              id: "documentacao-api",
              titulo: "Documentação de uma API",
              tipo: "video",
              url: "https://youtu.be/3nl9AzttzBQ?si=vV69ucLr2z-gxTA-",
              youtubeId: "3nl9AzttzBQ",
              canal: "YouTube",
              descricao:
                "Como documentar endpoints, parâmetros, autenticação e erros para que o time consiga integrar sem depender de quem escreveu a API.",
              tags: ["API", "Documentação", "OpenAPI"],
            },
          ],
        },
        {
          id: "backend-pratica",
          titulo: "Back-end na prática",
          descricao: "O caminho que uma requisição percorre até o banco.",
          aulas: [
            {
              id: "caminho-requisicao",
              titulo: "O caminho de uma requisição no back-end",
              tipo: "conceito",
              canal: "Cursos Web",
              descricao:
                "Entenda as camadas que normalmente existem entre o HTTP e o banco de dados — e por que separar responsabilidades facilita testes e manutenção.",
              tags: ["Back-end", "API", "Arquitetura"],
              conteudo: [
                {
                  tipo: "paragrafo",
                  texto:
                    "Você já viu que o front-end envia uma requisição HTTP e recebe uma resposta. Mas o que acontece entre o momento em que o servidor recebe `POST /alunos` e o momento em que o registro aparece no banco?",
                },
                {
                  tipo: "subtitulo",
                  texto: "O caminho de uma requisição",
                },
                {
                  tipo: "lista",
                  ordenada: true,
                  itens: [
                    "**Rota:** identifica o recurso e o verbo HTTP. Ex.: `POST /alunos`.",
                    "**Controller:** recebe a requisição, valida o formato e delega o trabalho.",
                    "**Service:** aplica as regras de negócio, como impedir e-mails duplicados.",
                    "**Repository:** conversa com o banco de dados usando consultas ou um ORM.",
                    "**Banco:** persiste ou recupera os dados e devolve o resultado.",
                  ],
                },
                {
                  tipo: "codigo",
                  linguagem: "texto",
                  codigo:
                    "POST /alunos\n  → valida os dados recebidos\n  → verifica regras de negócio\n  → grava no banco\n  → responde 201 Created",
                },
                {
                  tipo: "subtitulo",
                  texto: "Por que separar responsabilidades",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "Quando cada camada tem uma responsabilidade clara, fica mais fácil testar uma regra sem subir o servidor inteiro, trocar o banco sem reescrever a lógica e encontrar a origem de um bug. É exatamente esse modelo que frameworks como NestJS ajudam a organizar.",
                },
                {
                  tipo: "destaque",
                  titulo: "Atalho perigoso",
                  texto:
                    "Colocar tudo no controller funciona no começo, mas vira dívida técnica rápida. Se a função já tem validação, regra de negócio, SQL e montagem de resposta, é hora de separar.",
                },
              ],
            },
          ],
        },
      ],
    },

    /* ======================================================================
     * 4. NODE.JS & TYPESCRIPT
     * ==================================================================== */
    {
      id: "node-typescript",
      titulo: "Node.js & TypeScript",
      subtitulo: "Pré-requisitos para NestJS",
      descricao:
        "Fortaleça a base de JavaScript no servidor e aprenda a tipagem estática do TypeScript, os dois pilares para evoluir com segurança em frameworks como NestJS.",
      categoriaId: "linguagens",
      nivel: "Intermediário",
      icone: "terminal",
      imagem: "assets/img/trilhas/node-typescript.svg",
      destaque: false,
      tags: ["Node.js", "JavaScript", "TypeScript", "npm"],
      modulos: [
        {
          id: "node-js",
          titulo: "Node.js",
          descricao: "JavaScript fora do navegador e o modelo de runtime.",
          aulas: [
            {
              id: "node-js",
              titulo: "Node.js: primeiros passos",
              tipo: "video",
              url: "https://youtu.be/k-cHApRy6EY?si=AeyIgloGpfxdUfp8",
              youtubeId: "k-cHApRy6EY",
              canal: "YouTube",
              descricao:
                "O que é o Node.js, como ele executa JavaScript no servidor e como criar seus primeiros scripts e módulos.",
              tags: ["Node.js", "JavaScript"],
            },
            {
              id: "js-node-playlist",
              titulo: "JavaScript e Node.js — playlist",
              tipo: "playlist",
              url: "https://www.youtube.com/watch?v=lQAJ-T1QTYc&list=PL9tY_tDo_Q0C0hs1aGgtJbEH1EBlyzZdG",
              playlistId: "PL9tY_tDo_Q0C0hs1aGgtJbEH1EBlyzZdG",
              canal: "YouTube",
              descricao:
                "Uma sequência de aulas para consolidar JavaScript e Node.js na prática, do básico à construção de aplicações.",
              tags: ["Node.js", "JavaScript", "Playlist"],
            },
          ],
        },
        {
          id: "typescript",
          titulo: "TypeScript",
          descricao: "Tipos, interfaces e a segurança que o JavaScript não oferece.",
          aulas: [
            {
              id: "typescript-aula-1",
              titulo: "TypeScript — Aula 1",
              tipo: "video",
              url: "https://youtu.be/sv9ekpBTk_A?si=D-k4X8-qHfWhr0g5",
              youtubeId: "sv9ekpBTk_A",
              canal: "YouTube",
              descricao:
                "Introdução ao TypeScript: por que tipar, como configurar o ambiente e os primeiros conceitos de tipos.",
              tags: ["TypeScript", "Tipos"],
            },
            {
              id: "typescript-aula-2",
              titulo: "TypeScript — Aula 2",
              tipo: "video",
              url: "https://youtu.be/HMjXHypKF0o?si=-e_WxK4SK3bNcGe9",
              youtubeId: "HMjXHypKF0o",
              canal: "YouTube",
              descricao:
                "Continuidade da introdução ao TypeScript, aprofundando tipos, funções e organização do código.",
              tags: ["TypeScript", "Tipos"],
            },
            {
              id: "typescript-playlist",
              titulo: "TypeScript — playlist completa",
              tipo: "playlist",
              url: "https://www.youtube.com/watch?v=4pIo-p6pX34&list=PL9tY_tDo_Q0DOAzTaPnWYsryfNLsz1K6U",
              playlistId: "PL9tY_tDo_Q0DOAzTaPnWYsryfNLsz1K6U",
              canal: "YouTube",
              descricao:
                "Playlist para revisar e aprofundar TypeScript no seu ritmo, com aulas sequenciais.",
              tags: ["TypeScript", "Playlist"],
            },
          ],
        },
      ],
    },

    /* ======================================================================
     * 5. NESTJS, TESTES E SEGURANÇA
     * ==================================================================== */
    {
      id: "nestjs-qualidade",
      titulo: "NestJS, Testes & Segurança",
      subtitulo: "Framework, confiança e proteção",
      descricao:
        "Dê o próximo passo com NestJS, entenda os tipos de teste que realmente importam e conheça os cuidados básicos de segurança para APIs em produção.",
      categoriaId: "qualidade",
      nivel: "Avançado",
      icone: "shield",
      imagem: "assets/img/trilhas/nestjs-qualidade.svg",
      destaque: false,
      tags: ["NestJS", "Testes", "Segurança", "TypeScript"],
      modulos: [
        {
          id: "nestjs",
          titulo: "NestJS",
          descricao: "Arquitetura modular e injeção de dependências.",
          aulas: [
            {
              id: "nestjs",
              titulo: "NestJS: visão geral e primeiros passos",
              tipo: "video",
              url: "https://youtu.be/ju983eSUw-8?si=ycr1arysnXD6A92w",
              youtubeId: "ju983eSUw-8",
              canal: "YouTube",
              descricao:
                "Conheça a estrutura modular do NestJS, controllers, services e como o framework organiza aplicações Node.js escaláveis.",
              tags: ["NestJS", "Node.js", "Back-end"],
            },
          ],
        },
        {
          id: "seguranca",
          titulo: "Segurança",
          descricao: "Os cuidados que não podem ficar para depois.",
          aulas: [
            {
              id: "seguranca",
              titulo: "Segurança em aplicações web",
              tipo: "video",
              url: "https://youtu.be/aGVN6aHKkE0?si=VFBzspJVLn0-TZHY",
              youtubeId: "aGVN6aHKkE0",
              canal: "YouTube",
              descricao:
                "Fundamentos de segurança para quem desenvolve: autenticação, autorização, validação de dados e os erros mais comuns em APIs.",
              tags: ["Segurança", "Autenticação", "Back-end"],
            },
          ],
        },
        {
          id: "testes",
          titulo: "Testes",
          descricao: "Unitário, integração e E2E sem complicação.",
          aulas: [
            {
              id: "tipos-de-testes",
              titulo: "Testes unitários, de integração e E2E",
              tipo: "conceito",
              canal: "Cursos Web",
              descricao:
                "O que cada tipo de teste cobre, quanto custa manter e em qual momento da sua carreira ele passa a fazer diferença.",
              tags: ["Testes", "Qualidade", "Boas práticas"],
              conteudo: [
                {
                  tipo: "paragrafo",
                  texto:
                    "Testar é construir uma rede de segurança: você muda o código e descobre rapidamente se algo quebrou. Mas nem todo teste tem o mesmo custo nem o mesmo objetivo. Os três nomes que você mais vai ouvir são **unitário**, **integração** e **E2E**.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Teste unitário",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "Testa uma unidade pequena e isolada, como uma função que calcula desconto ou valida um e-mail. Dependências externas (banco, API, tempo) são substituídas por simulações. É rápido, barato e ótimo para cobrir regras de negócio e casos de borda.",
                },
                {
                  tipo: "lista",
                  itens: [
                    "Roda em milissegundos e pode ser executado a cada alteração.",
                    "Aponta com precisão onde está o problema quando falha.",
                    "Não garante que as peças funcionam juntas no mundo real.",
                  ],
                },
                {
                  tipo: "subtitulo",
                  texto: "Teste de integração",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "Verifica várias peças trabalhando juntas: um endpoint que passa pelo controller, service e repositório até chegar a um banco de teste. É mais lento que o unitário, mas pega problemas de contrato, configuração e consultas SQL.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Teste E2E (end-to-end)",
                },
                {
                  tipo: "paragrafo",
                  texto:
                    "Simula o fluxo completo do ponto de vista de quem usa: abrir a aplicação, fazer login, preencher um formulário e confirmar o resultado na tela ou no banco. É o mais próximo da realidade e também o mais lento e frágil — por isso deve cobrir os caminhos críticos, não cada detalhe.",
                },
                {
                  tipo: "tabela",
                  colunas: ["Tipo", "O que cobre", "Velocidade", "Quando importa"],
                  linhas: [
                    ["Unitário", "Uma função ou classe isolada", "Muito rápido", "Regras de negócio, validações e cálculos"],
                    ["Integração", "Serviço + banco, rota + service", "Médio", "Contratos, queries e configuração"],
                    ["E2E", "Fluxo completo da aplicação", "Lento", "Login, cadastro, pagamento, onboarding"],
                  ],
                },
                {
                  tipo: "subtitulo",
                  texto: "Na prática, por onde começar",
                },
                {
                  tipo: "lista",
                  ordenada: true,
                  itens: [
                    "Cubra com testes unitários as regras que podem causar prejuízo se quebrarem.",
                    "Adicione testes de integração nos pontos em que o código encontra o banco ou serviços externos.",
                    "Reserve o E2E para os dois ou três fluxos que não podem falhar de jeito nenhum.",
                    "Sempre que corrigir um bug, escreva um teste que reproduza o problema antes da correção.",
                  ],
                },
                {
                  tipo: "codigo",
                  linguagem: "ts",
                  codigo:
                    "// Exemplo de teste unitário de uma regra de negócio\nconst total = calcularDesconto(100, 10);\nexpect(total).toBe(90);",
                },
                {
                  tipo: "destaque",
                  titulo: "Comece pequeno",
                  texto:
                    "No início, não tente atingir 100% de cobertura. Aprenda a escrever testes unitários claros, adicione integração nos pontos críticos e evolua o E2E quando o projeto justificar. Testes existem para dar confiança, não para inflar métricas.",
                },
              ],
            },
          ],
        },
      ],
    },

    /* ======================================================================
     * 6. BANCO DE DADOS & ORM
     * ==================================================================== */
    {
      id: "dados-orm",
      titulo: "Banco de Dados & ORM",
      subtitulo: "SQL, modelagem e Prisma",
      descricao:
        "Aprenda a modelar dados, escrever SQL e usar um ORM no dia a dia. A base vale para PostgreSQL, MySQL e qualquer banco relacional.",
      categoriaId: "dados",
      nivel: "Intermediário",
      icone: "database",
      imagem: "assets/img/trilhas/dados-orm.svg",
      destaque: false,
      tags: ["SQL", "PostgreSQL", "MySQL", "Prisma", "ORM"],
      modulos: [
        {
          id: "prisma",
          titulo: "Prisma ORM",
          descricao: "Modelagem tipada e acesso ao banco com segurança.",
          aulas: [
            {
              id: "prisma-orm",
              titulo: "Prisma ORM: modelagem e consultas",
              tipo: "video",
              url: "https://youtu.be/x39vqeBTUmE?si=MCL7u_kHzKdQmJuc",
              youtubeId: "x39vqeBTUmE",
              canal: "YouTube",
              descricao:
                "Como o Prisma conecta o código ao banco: schema, migrations, consultas tipadas e boas práticas de modelagem.",
              tags: ["Prisma", "ORM", "PostgreSQL"],
            },
          ],
        },
        {
          id: "mysql",
          titulo: "MySQL",
          descricao: "Fundamentos de SQL e modelagem relacional.",
          aulas: [
            {
              id: "curso-mysql",
              titulo: "Curso de MySQL: fundamentos de SQL",
              tipo: "video",
              url: "https://youtu.be/Ofktsne-utM?si=-s4AHzHFLfK0WVGL",
              youtubeId: "Ofktsne-utM",
              canal: "YouTube",
              descricao:
                "Um curso introdutório de MySQL para entender tabelas, consultas, relacionamentos e modelagem de dados.",
              tags: ["MySQL", "SQL", "Banco de dados"],
              nota:
                "Embora o stack principal do time use PostgreSQL/psql, este curso é excelente para fundamentos de SQL e modelagem. Os conceitos são transferíveis; ajuste pequenas diferenças de sintaxe ao praticar no PostgreSQL.",
            },
          ],
        },
      ],
    },
  ],
};

/* ==========================================================================
 * HELPERS DO CATÁLOGO
 * Funções usadas pelas páginas e pelo módulo de progresso.
 * ======================================================================== */

(function (dados) {
  function achatarAulas(trilha) {
    if (!trilha || !Array.isArray(trilha.modulos)) return [];

    return trilha.modulos.flatMap((modulo) =>
      (modulo.aulas || []).map((aula) => ({
        modulo,
        aula,
        chave: `${trilha.id}/${modulo.id}/${aula.id}`,
      }))
    );
  }

  function obterTrilha(id) {
    return dados.trilhas.find((trilha) => trilha.id === id) || null;
  }

  function obterCategoria(id) {
    return dados.categorias.find((categoria) => categoria.id === id) || null;
  }

  function obterAula(trilhaId, moduloId, aulaId) {
    const trilha = obterTrilha(trilhaId);
    if (!trilha) return null;

    for (const modulo of trilha.modulos) {
      if (modulo.id !== moduloId) continue;
      const aula = modulo.aulas.find((item) => item.id === aulaId);
      if (aula) return { trilha, modulo, aula };
    }

    return null;
  }

  function localizarAula(trilha, aulaId) {
    if (!trilha) return null;

    for (const modulo of trilha.modulos) {
      const aula = modulo.aulas.find((item) => item.id === aulaId);
      if (aula) return { modulo, aula };
    }

    return null;
  }

  function listarTags() {
    const tags = new Set();
    dados.trilhas.forEach((trilha) => {
      (trilha.tags || []).forEach((tag) => tags.add(tag));
    });
    return Array.from(tags).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }

  function contarAulas(trilha) {
    return achatarAulas(trilha).length;
  }

  function validar() {
    const problemas = [];
    const trailIds = new Set();
    const categorias = new Set(dados.categorias.map((categoria) => categoria.id));
    const chavesDeAula = new Set();

    dados.trilhas.forEach((trilha, indiceTrilha) => {
      const ondeTrilha = `trilhas[${indiceTrilha}] (${trilha.id || "sem id"})`;

      if (!trilha.id) problemas.push(`${ondeTrilha}: falta o campo "id".`);
      if (trailIds.has(trilha.id)) problemas.push(`${ondeTrilha}: id de trilha duplicado.`);
      trailIds.add(trilha.id);

      if (!trilha.titulo) problemas.push(`${ondeTrilha}: falta o campo "titulo".`);
      if (
        trilha.imagem != null &&
        (typeof trilha.imagem !== "string" || !trilha.imagem.startsWith("assets/img/trilhas/"))
      ) {
        problemas.push(`${ondeTrilha}: "imagem" deve apontar para assets/img/trilhas/.`);
      }
      if (!categorias.has(trilha.categoriaId)) {
        problemas.push(`${ondeTrilha}: categoriaId "${trilha.categoriaId}" não existe em categorias.`);
      }
      if (!Array.isArray(trilha.modulos) || trilha.modulos.length === 0) {
        problemas.push(`${ondeTrilha}: a trilha precisa de pelo menos um módulo.`);
      }

      const idsModulos = new Set();

      (trilha.modulos || []).forEach((modulo, indiceModulo) => {
        const ondeModulo = `${ondeTrilha} > modulos[${indiceModulo}] (${modulo.id || "sem id"})`;

        if (!modulo.id) problemas.push(`${ondeModulo}: falta o campo "id".`);
        if (modulo.id && idsModulos.has(modulo.id)) {
          problemas.push(`${ondeModulo}: id de módulo duplicado nesta trilha.`);
        }
        if (modulo.id) idsModulos.add(modulo.id);

        if (!modulo.titulo) problemas.push(`${ondeModulo}: falta o campo "titulo".`);
        if (!Array.isArray(modulo.aulas) || modulo.aulas.length === 0) {
          problemas.push(`${ondeModulo}: o módulo precisa de pelo menos uma aula.`);
        }

        (modulo.aulas || []).forEach((aula, indiceAula) => {
          const ondeAula = `${ondeModulo} > aulas[${indiceAula}] (${aula.id || "sem id"})`;
          const chave = `${trilha.id}/${modulo.id}/${aula.id}`;

          if (!aula.id) problemas.push(`${ondeAula}: falta o campo "id".`);
          if (chavesDeAula.has(chave)) problemas.push(`${ondeAula}: chave de aula duplicada.`);
          chavesDeAula.add(chave);

          if (!aula.titulo) problemas.push(`${ondeAula}: falta o campo "titulo".`);
          if (!["video", "playlist", "conceito"].includes(aula.tipo)) {
            problemas.push(`${ondeAula}: tipo "${aula.tipo}" inválido (use video, playlist ou conceito).`);
          }

          if (aula.tipo === "video" && !aula.youtubeId) {
            problemas.push(`${ondeAula}: aula de vídeo precisa de "youtubeId".`);
          }
          if (aula.tipo === "playlist" && !aula.playlistId) {
            problemas.push(`${ondeAula}: aula de playlist precisa de "playlistId".`);
          }
          if (aula.tipo === "conceito" && (!Array.isArray(aula.conteudo) || aula.conteudo.length === 0)) {
            problemas.push(`${ondeAula}: aula conceitual precisa de "conteudo".`);
          }
          if ((aula.tipo === "video" || aula.tipo === "playlist") && !aula.url) {
            problemas.push(`${ondeAula}: aula de vídeo/playlist precisa de "url".`);
          }
          if (aula.url && !/^https:\/\//.test(aula.url)) {
            problemas.push(`${ondeAula}: "url" deve começar com https://.`);
          }
        });
      });
    });

    if (problemas.length) {
      console.warn("[Cursos Web] Problemas encontrados no catálogo:\n- " + problemas.join("\n- "));
    }

    return problemas;
  }

  dados.achatarAulas = achatarAulas;
  dados.obterTrilha = obterTrilha;
  dados.obterCategoria = obterCategoria;
  dados.obterAula = obterAula;
  dados.localizarAula = localizarAula;
  dados.listarTags = listarTags;
  dados.contarAulas = contarAulas;
  dados.validar = validar;
})(window.CURSOS_WEB);
