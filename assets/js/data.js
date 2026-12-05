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
 *   - "playlist" → aula com uma playlist do YouTube (campo `playlistId`).
 *                  Legado: prefira expandir playlists em aulas de vídeo.
 *   - "conceito" → aula de leitura própria (campo `conteudo`)
 * ============================================================================
 */

window.CURSOS_WEB = {
  meta: {
    nome: "Cursos Web",
    versao: "1.0.0",
    descricao: "Trilhas gratuitas de onboarding para desenvolvedores.",
    storageKey: "cursosweb:progresso:v1",
    atualizadoEm: "2026-12-05",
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
      jornada: {
        ordem: 1,
        etapa: "Base da web",
        prerequisitos: [],
        foco: "Entender a web, HTML, CSS e versionamento antes de escolher uma especialidade.",
        limite: "A série de HTML/CSS cobre uma introdução; não substitui prática com JavaScript no navegador, acessibilidade e projetos completos.",
      },
      tags: ["HTML", "CSS", "Git", "GitHub", "HTTP", "IA"],
      modulos: [
        {
          id: "frontend-base",
          titulo: "Base de Front-end: HTML e CSS",
          descricao: "A estrutura e a apresentação de qualquer página.",
          aulas: [
            {
              id: "html-css-01",
              titulo: "Começa aqui o novo @Curso em Vídeo de HTML5 e CSS3",
              tipo: "video",
              url: "https://youtu.be/Ejkb_YpuHWs",
              youtubeId: "Ejkb_YpuHWs",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 1 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
              nota:
                "Sugestão: faça os exercícios em paralelo e adapte o ritmo à sua base. Esta sequência cobre o Módulo 1 do curso do Curso em Vídeo.",
            },
            {
              id: "html-css-02",
              titulo: "O que vamos aprender no módulo 01?",
              tipo: "video",
              url: "https://youtu.be/jgQjeqGRdgA",
              youtubeId: "jgQjeqGRdgA",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 2 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-03",
              titulo: "Precisamos fazer um acordo",
              tipo: "video",
              url: "https://youtu.be/VfIXgGJWLvA",
              youtubeId: "VfIXgGJWLvA",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 3 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-04",
              titulo: "Será que este curso é para mim?",
              tipo: "video",
              url: "https://youtu.be/57wyfS560Uk",
              youtubeId: "57wyfS560Uk",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 4 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-05",
              titulo: "Melhores livros para aprender HTML5 e CSS3",
              tipo: "video",
              url: "https://youtu.be/0zLjVhHdOm8",
              youtubeId: "0zLjVhHdOm8",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 5 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-06",
              titulo: "Como a Internet chega na minha casa?",
              tipo: "video",
              url: "https://youtu.be/F74GKCLXUWM",
              youtubeId: "F74GKCLXUWM",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 6 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-07",
              titulo: "Como a Internet funciona?",
              tipo: "video",
              url: "https://youtu.be/nlO5hySqJFA",
              youtubeId: "nlO5hySqJFA",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 7 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-08",
              titulo: "O que é domínio e hospedagem?",
              tipo: "video",
              url: "https://youtu.be/RFHSt1PCy0k",
              youtubeId: "RFHSt1PCy0k",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 8 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-09",
              titulo: "A diferença entre HTML, CSS e JavaScript",
              tipo: "video",
              url: "https://youtu.be/B4FU3NFRTDw",
              youtubeId: "B4FU3NFRTDw",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 9 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-10",
              titulo: "Front-end, Back-end e Full stack",
              tipo: "video",
              url: "https://youtu.be/iSqf2iPqJNM",
              youtubeId: "iSqf2iPqJNM",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 10 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-11",
              titulo: "Instalando todas as ferramentas",
              tipo: "video",
              url: "https://youtu.be/UForX7ehChM",
              youtubeId: "UForX7ehChM",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 11 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-12",
              titulo: "Seu primeiro código HTML",
              tipo: "video",
              url: "https://youtu.be/E6CdIawPTh0",
              youtubeId: "E6CdIawPTh0",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 12 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-13",
              titulo: "Parágrafos e Quebras",
              tipo: "video",
              url: "https://youtu.be/f6NTJdtEFOc",
              youtubeId: "f6NTJdtEFOc",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 13 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-14",
              titulo: "Símbolos e Emoji no seu site",
              tipo: "video",
              url: "https://youtu.be/nhMdFe3WwYc",
              youtubeId: "nhMdFe3WwYc",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 14 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-15",
              titulo: "Você tem o direito de usar qualquer imagem no seu site?",
              tipo: "video",
              url: "https://youtu.be/bDULqeGEvAw",
              youtubeId: "bDULqeGEvAw",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 15 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-16",
              titulo: "Quais são os formatos para imagens na Web?",
              tipo: "video",
              url: "https://youtu.be/xg-vHgLF0mI",
              youtubeId: "xg-vHgLF0mI",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 16 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-17",
              titulo: "O tamanho das imagens importa para um site?",
              tipo: "video",
              url: "https://youtu.be/8rkuukKA8a4",
              youtubeId: "8rkuukKA8a4",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 17 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-18",
              titulo: "A tag img em HTML5",
              tipo: "video",
              url: "https://youtu.be/CwOmEetWMnU",
              youtubeId: "CwOmEetWMnU",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 18 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-19",
              titulo: "Como mudar o favicon de um site",
              tipo: "video",
              url: "https://youtu.be/1ZeettFfxys",
              youtubeId: "1ZeettFfxys",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 19 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-20",
              titulo: "Hierarquia de Títulos",
              tipo: "video",
              url: "https://youtu.be/aiOEBhozEOg",
              youtubeId: "aiOEBhozEOg",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 20 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-21",
              titulo: "Semântica na HTML5 é importante",
              tipo: "video",
              url: "https://youtu.be/HaSgt1hK2Fs",
              youtubeId: "HaSgt1hK2Fs",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 21 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-22",
              titulo: "Negrito e Itálico do jeito certo",
              tipo: "video",
              url: "https://youtu.be/T-d_hsO3hUI",
              youtubeId: "T-d_hsO3hUI",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 22 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-23",
              titulo: "Formatações adicionais em HTML",
              tipo: "video",
              url: "https://youtu.be/8TgKFYkcO5Y",
              youtubeId: "8TgKFYkcO5Y",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 23 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-24",
              titulo: "Citações e Códigos",
              tipo: "video",
              url: "https://youtu.be/4ynvsrkamt8",
              youtubeId: "4ynvsrkamt8",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 24 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-25",
              titulo: "Listas OL e UL",
              tipo: "video",
              url: "https://youtu.be/JlE0pzESf5g",
              youtubeId: "JlE0pzESf5g",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 25 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-26",
              titulo: "Listas mistas e de definição",
              tipo: "video",
              url: "https://youtu.be/Ez1kgIyoGuE",
              youtubeId: "Ez1kgIyoGuE",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 26 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-27",
              titulo: "Links e Âncoras em HTML5",
              tipo: "video",
              url: "https://youtu.be/LeOVXQDsAIY",
              youtubeId: "LeOVXQDsAIY",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 27 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-28",
              titulo: "Links internos",
              tipo: "video",
              url: "https://youtu.be/LeLnlT-ZKw8",
              youtubeId: "LeLnlT-ZKw8",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 28 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-29",
              titulo: "Links para download",
              tipo: "video",
              url: "https://youtu.be/Jszz7M676y8",
              youtubeId: "Jszz7M676y8",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 29 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-30",
              titulo: "Desafios propostos",
              tipo: "video",
              url: "https://youtu.be/suL56Mdx22Y",
              youtubeId: "suL56Mdx22Y",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 30 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-31",
              titulo: "Imagens Dinâmicas",
              tipo: "video",
              url: "https://youtu.be/E01LDVj0Rpg",
              youtubeId: "E01LDVj0Rpg",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 31 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-32",
              titulo: "Imagens que se adaptam sozinhas",
              tipo: "video",
              url: "https://youtu.be/cAgkwPWE4hU",
              youtubeId: "cAgkwPWE4hU",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 32 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-33",
              titulo: "Colocando áudio no seu site",
              tipo: "video",
              url: "https://youtu.be/4OZYsFl-J9s",
              youtubeId: "4OZYsFl-J9s",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 33 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-34",
              titulo: "Formatos de vídeo para seu site",
              tipo: "video",
              url: "https://youtu.be/DjOSM72cYac",
              youtubeId: "DjOSM72cYac",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 34 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-35",
              titulo: "Vídeos em hospedagem própria",
              tipo: "video",
              url: "https://youtu.be/TCeyIwFGkYo",
              youtubeId: "TCeyIwFGkYo",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 35 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-36",
              titulo: "Incorporação de vídeos externos",
              tipo: "video",
              url: "https://youtu.be/3hng-hmSv2Y",
              youtubeId: "3hng-hmSv2Y",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 36 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-37",
              titulo: "Desafio: um site com vídeos",
              tipo: "video",
              url: "https://youtu.be/gqrySQQzvvQ",
              youtubeId: "gqrySQQzvvQ",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 37 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-38",
              titulo: "Estilos CSS inline",
              tipo: "video",
              url: "https://youtu.be/byqhpuVpvEI",
              youtubeId: "byqhpuVpvEI",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 38 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-39",
              titulo: "Estilos CSS internos",
              tipo: "video",
              url: "https://youtu.be/fzyab4P2pn8",
              youtubeId: "fzyab4P2pn8",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 39 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-40",
              titulo: "Estilos CSS externos",
              tipo: "video",
              url: "https://youtu.be/-i1JVMspDJQ",
              youtubeId: "-i1JVMspDJQ",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 40 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
            },
            {
              id: "html-css-41",
              titulo: "Fim do Módulo 1: Certificados liberados",
              tipo: "video",
              url: "https://youtu.be/xYLizixflv4",
              youtubeId: "xYLizixflv4",
              canal: "Curso em Vídeo",
              descricao:
                "Vídeo 41 de 41 da série “Curso completo de HTML5 e CSS3”, do Curso em Vídeo.",
              tags: ["HTML", "CSS", "Front-end"],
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
        {
          id: "pratica-web",
          titulo: "Prática guiada: página responsiva",
          descricao: "Uma entrega pequena para consolidar HTML, CSS, acessibilidade e Git.",
          aulas: [
            {
              id: "projeto-pagina-responsiva",
              titulo: "Projeto guiado: página de apresentação",
              tipo: "conceito",
              canal: "Cursos Web",
              descricao: "Transforme os fundamentos em uma entrega que você consiga explicar e revisar.",
              tags: ["HTML", "CSS", "Acessibilidade", "Git"],
              conteudo: [
                {
                  tipo: "paragrafo",
                  texto: "Este roteiro é uma atividade prática, não um curso completo. Crie uma página de apresentação pessoal ou de um projeto usando apenas HTML e CSS, sem copiar uma solução pronta.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Requisitos mínimos",
                },
                {
                  tipo: "lista",
                  itens: [
                    "Use títulos em ordem, landmarks semânticos, links com propósito claro e imagens com texto alternativo quando necessário.",
                    "Organize o conteúdo em seções com navegação por âncoras.",
                    "Aplique CSS externo e faça o layout funcionar em uma tela estreita e em uma tela larga.",
                    "Versione em commits pequenos e escreva um README com objetivo, como abrir e decisões tomadas.",
                  ],
                },
                {
                  tipo: "subtitulo",
                  texto: "Revise antes de considerar concluído",
                },
                {
                  tipo: "lista",
                  itens: [
                    "Consigo navegar usando apenas o teclado?",
                    "O conteúdo continua legível sem depender de cor ou hover?",
                    "Há rolagem horizontal indesejada em 390 px?",
                    "Consigo explicar cada regra CSS e cada elemento HTML que usei?",
                  ],
                },
                {
                  tipo: "destaque",
                  titulo: "Critério de aprendizagem",
                  texto: "Peça uma revisão a outra pessoa e registre pelo menos uma melhoria de acessibilidade, uma de responsividade e uma de clareza semântica.",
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
      jornada: {
        ordem: 3,
        etapa: "Interfaces",
        prerequisitos: ["fundamentos", "node-typescript"],
        foco: "Experimentar componentes, estado e estilos utilitários depois de HTML, CSS e JavaScript.",
        limite: "Há apenas uma aula introdutória de React e uma de Tailwind; esta trilha não forma, sozinha, um desenvolvedor front-end pronto para produção.",
      },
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
        {
          id: "pratica-interface",
          titulo: "Prática guiada: interface com React",
          descricao: "Aplicar componentes, props, estado e responsividade em uma pequena interface.",
          aulas: [
            {
              id: "projeto-interface-react",
              titulo: "Projeto guiado: catálogo filtrável",
              tipo: "conceito",
              canal: "Cursos Web",
              descricao: "Um exercício de consolidação para acompanhar as aulas introdutórias de React e Tailwind.",
              tags: ["React", "Tailwind CSS", "Estado", "Acessibilidade"],
              conteudo: [
                {
                  tipo: "paragrafo",
                  texto: "Construa uma interface de catálogo pequena, com dados locais e filtros. O objetivo é praticar a decomposição da tela e o fluxo de dados; não é necessário conectar a uma API.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Divida em entregas",
                },
                {
                  tipo: "lista",
                  ordenada: true,
                  itens: [
                    "Desenhe a tela e identifique componentes que podem ser reutilizados.",
                    "Passe os dados por props e mantenha o estado do filtro no menor componente que o controla.",
                    "Implemente busca ou filtro por categoria e inclua estados de carregamento vazio e sem resultados.",
                    "Aplique estilos responsivos e verifique foco visível, rótulos e navegação por teclado.",
                    "Registre no README o que é estado, o que é prop e como a interface responde a cada interação.",
                  ],
                },
                {
                  tipo: "subtitulo",
                  texto: "Critérios de revisão",
                },
                {
                  tipo: "lista",
                  itens: [
                    "Cada componente tem uma responsabilidade compreensível.",
                    "Os resultados são derivados dos dados e do filtro, sem duplicar estado desnecessário.",
                    "O filtro funciona com teclado e tem um rótulo acessível.",
                    "A tela continua usável em celular e desktop.",
                  ],
                },
                {
                  tipo: "destaque",
                  titulo: "Escopo honesto",
                  texto: "Este projeto não cobre roteamento, testes, chamadas de API, formulários complexos nem publicação. Trate esses temas como próximos passos, não como habilidades já concluídas.",
                },
              ],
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
      jornada: {
        ordem: 4,
        etapa: "Serviços e APIs",
        prerequisitos: ["fundamentos", "node-typescript"],
        foco: "Ler contratos HTTP e entender o caminho de uma requisição antes de construir serviços.",
        limite: "É uma introdução curta: faltam prática de CRUD, validação, autenticação, persistência e testes automatizados.",
      },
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
            {
              id: "api-tarefas-pratica",
              titulo: "Exercício guiado: desenhe uma API de tarefas",
              tipo: "conceito",
              canal: "Cursos Web",
              descricao: "Planeje o contrato e os casos de erro de uma API antes de implementá-la.",
              tags: ["API", "HTTP", "Validação", "Documentação"],
              conteudo: [
                {
                  tipo: "paragrafo",
                  texto: "Antes de abrir o editor, escreva uma especificação curta para uma API de tarefas. O exercício treina comunicação e decisões de contrato; não pressupõe framework nem banco específico.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Defina o recurso e as operações",
                },
                {
                  tipo: "lista",
                  itens: [
                    "Escolha os campos de uma tarefa e marque quais são obrigatórios.",
                    "Especifique operações para listar, consultar uma tarefa, criar, atualizar parcialmente e remover.",
                    "Para cada operação, anote verbo, caminho, entrada, resposta de sucesso e status HTTP.",
                    "Defina o que acontece quando o identificador não existe, os dados são inválidos ou o servidor falha.",
                    "Escreva um exemplo de requisição e resposta para a documentação.",
                  ],
                },
                {
                  tipo: "subtitulo",
                  texto: "Revise o desenho",
                },
                {
                  tipo: "lista",
                  itens: [
                    "Uma pessoa consegue usar a API sem perguntar como chamar cada rota?",
                    "Erros têm formato consistente e não revelam detalhes internos?",
                    "O contrato separa validação de entrada das regras de negócio?",
                    "Você consegue listar testes para os caminhos de sucesso e erro?",
                  ],
                },
                {
                  tipo: "destaque",
                  titulo: "Próximo passo",
                  texto: "Implemente somente depois de revisar o contrato com alguém. O catálogo não traz aqui uma implementação completa de CRUD, autenticação ou persistência — esses assuntos precisam de prática orientada no projeto e no time.",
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
      jornada: {
        ordem: 2,
        etapa: "Programação com JavaScript",
        prerequisitos: ["fundamentos"],
        foco: "Consolidar lógica e JavaScript no Node.js; depois avançar para tipos e projetos com TypeScript.",
        limite: "É a base de programação mais extensa do catálogo, mas não cobre por si só engenharia de software, testes e operação de uma aplicação real.",
      },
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
              id: "js-node-01",
              titulo: "Introdução ao Curso de Javascript em NodeJs",
              tipo: "video",
              url: "https://youtu.be/lQAJ-T1QTYc",
              youtubeId: "lQAJ-T1QTYc",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 1 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
              nota:
                "Série indicada para consolidar a base de JavaScript antes de avançar para APIs.",
            },
            {
              id: "js-node-02",
              titulo: "Passos Iniciais",
              tipo: "video",
              url: "https://youtu.be/BybQKM6dNSk",
              youtubeId: "BybQKM6dNSk",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 2 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-03",
              titulo: "Variáveis const let var",
              tipo: "video",
              url: "https://youtu.be/CjqID5jnt6c",
              youtubeId: "CjqID5jnt6c",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 3 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-04",
              titulo: "Comentários",
              tipo: "video",
              url: "https://youtu.be/-7eLC-S0rsg",
              youtubeId: "-7eLC-S0rsg",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 4 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-05",
              titulo: "Operadores aritméticos",
              tipo: "video",
              url: "https://youtu.be/JYuanjMc7-E",
              youtubeId: "JYuanjMc7-E",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 5 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-06",
              titulo: "Operadores de atribuição",
              tipo: "video",
              url: "https://youtu.be/Nyam6lfIozQ",
              youtubeId: "Nyam6lfIozQ",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 6 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-07",
              titulo: "Operadores de comparação",
              tipo: "video",
              url: "https://youtu.be/QGlWpVAwd0w",
              youtubeId: "QGlWpVAwd0w",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 7 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-08",
              titulo: "Operadores lógicos",
              tipo: "video",
              url: "https://youtu.be/lvxlgdbiadg",
              youtubeId: "lvxlgdbiadg",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 8 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-09",
              titulo: "Operador ternário",
              tipo: "video",
              url: "https://youtu.be/b0wdsEeL9Qs",
              youtubeId: "b0wdsEeL9Qs",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 9 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-10",
              titulo: "Estrutura condicional IF ELSE",
              tipo: "video",
              url: "https://youtu.be/2bJJk-h9vnk",
              youtubeId: "2bJJk-h9vnk",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 10 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-11",
              titulo: "Estrutura condicional Switch",
              tipo: "video",
              url: "https://youtu.be/KnVQK7MA5-M",
              youtubeId: "KnVQK7MA5-M",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 11 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-12",
              titulo: "Laço de repetição For",
              tipo: "video",
              url: "https://youtu.be/mqUENFTPaJ4",
              youtubeId: "mqUENFTPaJ4",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 12 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-13",
              titulo: "Laço de repetição While",
              tipo: "video",
              url: "https://youtu.be/cEsja73uCv0",
              youtubeId: "cEsja73uCv0",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 13 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-14",
              titulo: "Funções",
              tipo: "video",
              url: "https://youtu.be/vEaXCspfdn4",
              youtubeId: "vEaXCspfdn4",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 14 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-15",
              titulo: "Arrays",
              tipo: "video",
              url: "https://youtu.be/lI_zXy8QXKw",
              youtubeId: "lI_zXy8QXKw",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 15 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-16",
              titulo: "Objetos",
              tipo: "video",
              url: "https://youtu.be/l-Mp5leVKIE",
              youtubeId: "l-Mp5leVKIE",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 16 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-17",
              titulo: "Escopos (Bloco, Função e Léxico)",
              tipo: "video",
              url: "https://youtu.be/QojABD2cq-w",
              youtubeId: "QojABD2cq-w",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 17 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-18",
              titulo: "Desestruturação",
              tipo: "video",
              url: "https://youtu.be/1HVN0zYU8IE",
              youtubeId: "1HVN0zYU8IE",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 18 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-19",
              titulo: "Módulos (CommonJs vs ES Modules)",
              tipo: "video",
              url: "https://youtu.be/mfKnoUgzlVs",
              youtubeId: "mfKnoUgzlVs",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 19 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-20",
              titulo: "Bibliotecas (Dependências)",
              tipo: "video",
              url: "https://youtu.be/-Oer9-x3Kkk",
              youtubeId: "-Oer9-x3Kkk",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 20 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-21",
              titulo: "Scripts",
              tipo: "video",
              url: "https://youtu.be/4F7Smv-A1aY",
              youtubeId: "4F7Smv-A1aY",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 21 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-22",
              titulo: "Caminhos",
              tipo: "video",
              url: "https://youtu.be/IwNpt6p9YH8",
              youtubeId: "IwNpt6p9YH8",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 22 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-23",
              titulo: "Strings do javascript",
              tipo: "video",
              url: "https://youtu.be/Fb9qN5XdN64",
              youtubeId: "Fb9qN5XdN64",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 23 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-24",
              titulo: "Booleans do javascript",
              tipo: "video",
              url: "https://youtu.be/NBEZD49tEh0",
              youtubeId: "NBEZD49tEh0",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 24 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-25",
              titulo: "Funções callbacks",
              tipo: "video",
              url: "https://youtu.be/Kri5hBvvJxk",
              youtubeId: "Kri5hBvvJxk",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 25 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-26",
              titulo: "O que são callbacks?",
              tipo: "video",
              url: "https://youtu.be/RhZmIdu46SY",
              youtubeId: "RhZmIdu46SY",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 26 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-27",
              titulo: "Funções recursivas",
              tipo: "video",
              url: "https://youtu.be/1BDpbxpHNng",
              youtubeId: "1BDpbxpHNng",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 27 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-28",
              titulo: "Promises async/await",
              tipo: "video",
              url: "https://youtu.be/fHZpT-gyZbI",
              youtubeId: "fHZpT-gyZbI",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 28 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-29",
              titulo: "Tratamento de erros (try/catch)",
              tipo: "video",
              url: "https://youtu.be/u0s_0tdqUaI",
              youtubeId: "u0s_0tdqUaI",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 29 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-30",
              titulo: "Classes (constructor, get, set)",
              tipo: "video",
              url: "https://youtu.be/y2ZynuzG0VI",
              youtubeId: "y2ZynuzG0VI",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 30 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-31",
              titulo: "Datas",
              tipo: "video",
              url: "https://youtu.be/JoeSipSn78g",
              youtubeId: "JoeSipSn78g",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 31 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-32",
              titulo: "Sets",
              tipo: "video",
              url: "https://youtu.be/X4YxCFZ_HOI",
              youtubeId: "X4YxCFZ_HOI",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 32 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-33",
              titulo: "Maps",
              tipo: "video",
              url: "https://youtu.be/k9g6z5o5F-M",
              youtubeId: "k9g6z5o5F-M",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 33 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-34",
              titulo: "Operadores Spread e Rest",
              tipo: "video",
              url: "https://youtu.be/BRSFr-EWyDA",
              youtubeId: "BRSFr-EWyDA",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 34 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-35",
              titulo: "This do javascript",
              tipo: "video",
              url: "https://youtu.be/Rsp0IJS9xP4",
              youtubeId: "Rsp0IJS9xP4",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 35 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-36",
              titulo: "Formato JSON",
              tipo: "video",
              url: "https://youtu.be/i7vukLGC0Gk",
              youtubeId: "i7vukLGC0Gk",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 36 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-37",
              titulo: "Mini programa de tarefas",
              tipo: "video",
              url: "https://youtu.be/AZvgKXN2CQM",
              youtubeId: "AZvgKXN2CQM",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 37 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-39",
              titulo: "Arrays - push pop shift unshift fill",
              tipo: "video",
              url: "https://youtu.be/Hp534Nez-cE",
              youtubeId: "Hp534Nez-cE",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 39 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-40",
              titulo: "Arrays - at indexOf includes",
              tipo: "video",
              url: "https://youtu.be/s-HRkEftZvw",
              youtubeId: "s-HRkEftZvw",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 40 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-41",
              titulo: "Arrays - forEach map filter some every find",
              tipo: "video",
              url: "https://youtu.be/gczyA2CYNQ4",
              youtubeId: "gczyA2CYNQ4",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 41 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-42",
              titulo: "Arrays - Entendendo o método reduce",
              tipo: "video",
              url: "https://youtu.be/IoudeE-4bgg",
              youtubeId: "IoudeE-4bgg",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 42 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-43",
              titulo: "Arrays - splice slice concat flat keys values entries",
              tipo: "video",
              url: "https://youtu.be/3A_jPSFl3lg",
              youtubeId: "3A_jPSFl3lg",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 43 de 43 da série “JavaScript e Node.js”, de Rincko Dev.",
              tags: ["JavaScript", "Node.js"],
            },
            {
              id: "js-node-38",
              titulo: "Encerramento do curso",
              tipo: "video",
              url: "https://youtu.be/hyMbq76tLKI",
              youtubeId: "hyMbq76tLKI",
              canal: "Rincko Dev",
              descricao:
                "Encerramento da série após as aulas complementares sobre arrays.",
              tags: ["JavaScript", "Node.js"],
            },
          ],
        },
        {
          id: "pratica-javascript",
          titulo: "Prática guiada: JavaScript no Node.js",
          descricao: "Consolidar funções, arrays, módulos, assincronismo e tratamento de erros.",
          aulas: [
            {
              id: "projeto-lista-tarefas-node",
              titulo: "Projeto guiado: lista de tarefas em linha de comando",
              tipo: "conceito",
              canal: "Cursos Web",
              descricao: "Um exercício incremental para aplicar os fundamentos de JavaScript antes de avançar para TypeScript.",
              tags: ["JavaScript", "Node.js", "Módulos", "Async"],
              conteudo: [
                {
                  tipo: "paragrafo",
                  texto: "Crie uma pequena aplicação de terminal para registrar, listar, concluir e remover tarefas. Comece usando dados em memória; só adicione persistência em arquivo se já souber explicar os módulos e os erros envolvidos.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Construa em etapas",
                },
                {
                  tipo: "lista",
                  ordenada: true,
                  itens: [
                    "Modele uma tarefa com identificador, descrição e estado de conclusão.",
                    "Separe a leitura dos argumentos do terminal da lógica que manipula a lista.",
                    "Implemente as operações com funções pequenas e escolha métodos de array adequados.",
                    "Trate comando desconhecido, identificador inexistente e entrada vazia sem encerrar com erro confuso.",
                    "Se persistir dados, encapsule leitura e gravação e trate falha de arquivo.",
                  ],
                },
                {
                  tipo: "subtitulo",
                  texto: "Critérios de conclusão",
                },
                {
                  tipo: "lista",
                  itens: [
                    "As regras funcionam sem depender da interface de terminal.",
                    "Há exemplos de uso no README e commits que contam a evolução.",
                    "Você consegue explicar os fluxos síncronos e assíncronos, se houver.",
                    "Teste manualmente sucesso, dados vazios, comando inválido e tarefa inexistente.",
                  ],
                },
                {
                  tipo: "destaque",
                  titulo: "Antes de seguir",
                  texto: "Faça uma revisão do próprio código e anote dúvidas. Esta atividade não substitui testes automatizados, persistência de produção, APIs ou TypeScript; ela cria uma base para esses próximos passos.",
                },
              ],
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
              id: "typescript-01",
              titulo: "Curso completo de Typescript em NodeJs",
              tipo: "video",
              url: "https://youtu.be/4pIo-p6pX34",
              youtubeId: "4pIo-p6pX34",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 1 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
              nota:
                "Série para revisar e aprofundar TypeScript no seu ritmo, com aulas sequenciais.",
            },
            {
              id: "typescript-02",
              titulo: "Setup do projeto typescript",
              tipo: "video",
              url: "https://youtu.be/pFnxAakXUXI",
              youtubeId: "pFnxAakXUXI",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 2 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-03",
              titulo: "Setup ATUALIZADO do projeto typescript (2026)",
              tipo: "video",
              url: "https://youtu.be/nAva_j5wXVM",
              youtubeId: "nAva_j5wXVM",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 3 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-04",
              titulo: "O que é o typescript?",
              tipo: "video",
              url: "https://youtu.be/xHz3-mQMmUo",
              youtubeId: "xHz3-mQMmUo",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 4 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-05",
              titulo: "Typescript é javascript!",
              tipo: "video",
              url: "https://youtu.be/9BBEv5ibNak",
              youtubeId: "9BBEv5ibNak",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 5 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-06",
              titulo: "Type anotations",
              tipo: "video",
              url: "https://youtu.be/fQxgKChQvt4",
              youtubeId: "fQxgKChQvt4",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 6 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-07",
              titulo: "Interface",
              tipo: "video",
              url: "https://youtu.be/YwtudT9ji0A",
              youtubeId: "YwtudT9ji0A",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 7 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-08",
              titulo: "Type alias",
              tipo: "video",
              url: "https://youtu.be/KVUo0ROPuBc",
              youtubeId: "KVUo0ROPuBc",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 8 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-09",
              titulo: "Tuplas",
              tipo: "video",
              url: "https://youtu.be/tSskvyIYHIs",
              youtubeId: "tSskvyIYHIs",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 9 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-10",
              titulo: "Enum (Enumeration)",
              tipo: "video",
              url: "https://youtu.be/EfO9JwGA620",
              youtubeId: "EfO9JwGA620",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 10 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-11",
              titulo: "Intersections (type intersection)",
              tipo: "video",
              url: "https://youtu.be/nSjDwCnmTMI",
              youtubeId: "nSjDwCnmTMI",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 11 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-12",
              titulo: "Union types",
              tipo: "video",
              url: "https://youtu.be/PPK5wUVrKaU",
              youtubeId: "PPK5wUVrKaU",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 12 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-13",
              titulo: "Tipagem de funções",
              tipo: "video",
              url: "https://youtu.be/Xne-b7peCeo",
              youtubeId: "Xne-b7peCeo",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 13 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-14",
              titulo: "Classes com typescript",
              tipo: "video",
              url: "https://youtu.be/U_RNBSIit-w",
              youtubeId: "U_RNBSIit-w",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 14 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-15",
              titulo: "Overload",
              tipo: "video",
              url: "https://youtu.be/Th6XR3e6M1g",
              youtubeId: "Th6XR3e6M1g",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 15 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-16",
              titulo: "Type guard",
              tipo: "video",
              url: "https://youtu.be/pC9tJOLSaGM",
              youtubeId: "pC9tJOLSaGM",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 16 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-17",
              titulo: "Narrowing (Refinamento de tipos)",
              tipo: "video",
              url: "https://youtu.be/uFUuYmwwycE",
              youtubeId: "uFUuYmwwycE",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 17 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-18",
              titulo: "Tipos genéricos",
              tipo: "video",
              url: "https://youtu.be/XCDP-PvGFt8",
              youtubeId: "XCDP-PvGFt8",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 18 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-19",
              titulo: "Records",
              tipo: "video",
              url: "https://youtu.be/jMLw_VIWzQA",
              youtubeId: "jMLw_VIWzQA",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 19 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-20",
              titulo: "\"Anotation\", \"as\" e \"satisfies\"",
              tipo: "video",
              url: "https://youtu.be/OtukmmalKh4",
              youtubeId: "OtukmmalKh4",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 20 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-21",
              titulo: "typeof",
              tipo: "video",
              url: "https://youtu.be/-148AKWEqdY",
              youtubeId: "-148AKWEqdY",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 21 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-22",
              titulo: "keyof",
              tipo: "video",
              url: "https://youtu.be/sdB2VRWxgV4",
              youtubeId: "sdB2VRWxgV4",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 22 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-23",
              titulo: "Tipagem condicional",
              tipo: "video",
              url: "https://youtu.be/kZyjVxL0nsY",
              youtubeId: "kZyjVxL0nsY",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 23 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-24",
              titulo: "never",
              tipo: "video",
              url: "https://youtu.be/j2O7A4zkZAA",
              youtubeId: "j2O7A4zkZAA",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 24 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-25",
              titulo: "readonly",
              tipo: "video",
              url: "https://youtu.be/LN08k_IFgys",
              youtubeId: "LN08k_IFgys",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 25 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-26",
              titulo: "as const",
              tipo: "video",
              url: "https://youtu.be/bKMav8BaAx0",
              youtubeId: "bKMav8BaAx0",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 26 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-27",
              titulo: "Pick",
              tipo: "video",
              url: "https://youtu.be/2UvBEd3Mztg",
              youtubeId: "2UvBEd3Mztg",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 27 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-28",
              titulo: "Omit",
              tipo: "video",
              url: "https://youtu.be/fyiI1uAlufg",
              youtubeId: "fyiI1uAlufg",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 28 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-29",
              titulo: "Partial",
              tipo: "video",
              url: "https://youtu.be/t6NdS0Uk8RY",
              youtubeId: "t6NdS0Uk8RY",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 29 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-30",
              titulo: "Required",
              tipo: "video",
              url: "https://youtu.be/Am6rTHg1FN0",
              youtubeId: "Am6rTHg1FN0",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 30 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-31",
              titulo: "Exclude",
              tipo: "video",
              url: "https://youtu.be/gPQWq9Iglr0",
              youtubeId: "gPQWq9Iglr0",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 31 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-33",
              titulo: "Extract",
              tipo: "video",
              url: "https://youtu.be/2Vb8C5-KnE0",
              youtubeId: "2Vb8C5-KnE0",
              canal: "Rincko Dev",
              descricao:
                "Episódio 30 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-32",
              titulo: "NonNullable",
              tipo: "video",
              url: "https://youtu.be/em7Ir2bRwhA",
              youtubeId: "em7Ir2bRwhA",
              canal: "Rincko Dev",
              descricao:
                "Episódio 31 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-34",
              titulo: "Mapped Types",
              tipo: "video",
              url: "https://youtu.be/kq-7J5w_LUA",
              youtubeId: "kq-7J5w_LUA",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 34 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-35",
              titulo: "infer",
              tipo: "video",
              url: "https://youtu.be/IdW0Z9npMb8",
              youtubeId: "IdW0Z9npMb8",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 35 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-36",
              titulo: "Tipagem recursiva",
              tipo: "video",
              url: "https://youtu.be/RYSgZjau1rw",
              youtubeId: "RYSgZjau1rw",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 36 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-37",
              titulo: "Módulos em typescript",
              tipo: "video",
              url: "https://youtu.be/bPTONsV6q0U",
              youtubeId: "bPTONsV6q0U",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 37 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-38",
              titulo: "declare e .d.ts",
              tipo: "video",
              url: "https://youtu.be/9CAcvhI5JV4",
              youtubeId: "9CAcvhI5JV4",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 38 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-39",
              titulo: "Import alias (atalhos/apelidos de importação)",
              tipo: "video",
              url: "https://youtu.be/3txg1WdCp9w",
              youtubeId: "3txg1WdCp9w",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 39 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-40",
              titulo: "Criando um projeto de API com fastify",
              tipo: "video",
              url: "https://youtu.be/KGMcmEgTcpo",
              youtubeId: "KGMcmEgTcpo",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 40 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-41",
              titulo: "Compilação typescript (build / transpilação)",
              tipo: "video",
              url: "https://youtu.be/5JDT_QrhB8c",
              youtubeId: "5JDT_QrhB8c",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 41 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-42",
              titulo: "Concluindo (final)",
              tipo: "video",
              url: "https://youtu.be/fVNYPH6PUwc",
              youtubeId: "fVNYPH6PUwc",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 42 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
            },
            {
              id: "typescript-43",
              titulo: "Agora o node.js roda typescript nativamente (.ts imports)",
              tipo: "video",
              url: "https://youtu.be/Hbxhl-Qm9-c",
              youtubeId: "Hbxhl-Qm9-c",
              canal: "Rincko Dev",
              descricao:
                "Vídeo 43 de 43 da série “TypeScript”, de Rincko Dev.",
              tags: ["TypeScript"],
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
      jornada: {
        ordem: 6,
        etapa: "Especialização e qualidade",
        prerequisitos: ["node-typescript", "backend-apis", "dados-orm"],
        foco: "Conhecer NestJS, segurança básica e vocabulário de testes depois de entender APIs e persistência.",
        limite: "Uma aula por assunto é apenas uma visão geral; segurança, testes e NestJS exigem estudo e prática adicionais.",
      },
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
            {
              id: "exercicio-casos-de-teste",
              titulo: "Exercício guiado: casos de teste para uma API",
              tipo: "conceito",
              canal: "Cursos Web",
              descricao: "Transforme requisitos e falhas comuns em uma matriz de testes verificável.",
              tags: ["Testes", "API", "Qualidade"],
              conteudo: [
                {
                  tipo: "paragrafo",
                  texto: "Use a API de tarefas desenhada na trilha de Back-end & APIs. Sem escolher uma biblioteca de testes, escreva primeiro os casos que precisam ser protegidos e classifique cada um pelo nível adequado.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Monte a matriz",
                },
                {
                  tipo: "lista",
                  itens: [
                    "Unitário: regra de validação de campos e transição de estado da tarefa.",
                    "Integração: endpoint, validação, regra e repositório trabalhando juntos com dependências controladas.",
                    "E2E: o fluxo principal de criar, listar e concluir uma tarefa pela interface ou cliente HTTP.",
                    "Para cada caso, registre preparação, ação, resultado esperado e se altera dados.",
                    "Inclua entradas inválidas, recurso inexistente e falha de dependência sem expor detalhes internos.",
                  ],
                },
                {
                  tipo: "subtitulo",
                  texto: "Revise a utilidade",
                },
                {
                  tipo: "lista",
                  itens: [
                    "O teste falha quando a regra correspondente é removida?",
                    "O teste verifica comportamento observável, não detalhes privados da implementação?",
                    "Os testes de integração limpam ou isolam os dados?",
                    "O conjunto é rápido o bastante para rodar com frequência?",
                  ],
                },
                {
                  tipo: "destaque",
                  titulo: "Importante",
                  texto: "Esta matriz é um plano de estudo, não prova de domínio de testes. Implemente os casos no framework usado pela equipe e peça revisão de alguém que conheça a arquitetura do projeto.",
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
      jornada: {
        ordem: 5,
        etapa: "Dados e persistência",
        prerequisitos: ["node-typescript", "backend-apis"],
        foco: "Relacionar SQL e modelagem com acesso a dados pelo Prisma, após estudar APIs.",
        limite: "Há uma introdução a SQL e uma ao Prisma; isso não basta para dominar modelagem, migrations, transações ou otimização.",
      },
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
        {
          id: "pratica-dados",
          titulo: "Prática guiada: persistência de tarefas",
          descricao: "Planeje o modelo e as consultas antes de ligar a API a um banco.",
          aulas: [
            {
              id: "projeto-modelagem-tarefas",
              titulo: "Projeto guiado: modelo relacional para tarefas",
              tipo: "conceito",
              canal: "Cursos Web",
              descricao: "Um exercício de modelagem para acompanhar a introdução a SQL e Prisma.",
              tags: ["SQL", "Modelagem", "Prisma", "PostgreSQL"],
              conteudo: [
                {
                  tipo: "paragrafo",
                  texto: "Desenhe a persistência para uma API de tarefas. Comece pelo domínio e pelas relações; depois registre consultas que a aplicação precisará fazer. Não escolha tipos ou sintaxe antes de identificar os dados e regras.",
                },
                {
                  tipo: "subtitulo",
                  texto: "Roteiro",
                },
                {
                  tipo: "lista",
                  ordenada: true,
                  itens: [
                    "Liste entidades, atributos obrigatórios e relações; justifique cada chave primária.",
                    "Identifique restrições que precisam ser garantidas também pelo banco, como unicidade ou referência válida.",
                    "Escreva em linguagem natural as consultas para listar tarefas, filtrar por estado e buscar uma tarefa.",
                    "Pense no que deve acontecer se uma gravação relacionada falhar e onde uma transação seria necessária.",
                    "Descreva como uma migration poderia criar e depois alterar esse modelo.",
                  ],
                },
                {
                  tipo: "subtitulo",
                  texto: "Compare SQL e ORM",
                },
                {
                  tipo: "lista",
                  itens: [
                    "Rascunhe a consulta SQL e a operação equivalente no Prisma.",
                    "Confira se a consulta retorna apenas os campos necessários.",
                    "Planeje dados de teste e uma forma segura de limpar o ambiente de desenvolvimento.",
                    "Anote diferenças de sintaxe entre MySQL e PostgreSQL em vez de assumir que são idênticos.",
                  ],
                },
                {
                  tipo: "destaque",
                  titulo: "Escopo",
                  texto: "Este roteiro não cobre índices, tuning, replicação, backup ou operação de banco. Pratique no banco usado pela equipe e revise o modelo com alguém experiente antes de tratar dados reais.",
                },
              ],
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
    const idsTrilhas = new Set(dados.trilhas.map((trilha) => trilha.id));
    const ordensJornada = new Set();
    const categorias = new Set(dados.categorias.map((categoria) => categoria.id));
    const chavesDeAula = new Set();

    dados.trilhas.forEach((trilha, indiceTrilha) => {
      const ondeTrilha = `trilhas[${indiceTrilha}] (${trilha.id || "sem id"})`;

      if (!trilha.id) problemas.push(`${ondeTrilha}: falta o campo "id".`);
      if (trailIds.has(trilha.id)) problemas.push(`${ondeTrilha}: id de trilha duplicado.`);
      trailIds.add(trilha.id);

      if (!trilha.titulo) problemas.push(`${ondeTrilha}: falta o campo "titulo".`);
      if (
        !trilha.jornada ||
        !Number.isInteger(trilha.jornada.ordem) ||
        trilha.jornada.ordem < 1 ||
        !trilha.jornada.etapa
      ) {
        problemas.push(`${ondeTrilha}: informe jornada com ordem e etapa.`);
      } else {
        if (ordensJornada.has(trilha.jornada.ordem)) {
          problemas.push(`${ondeTrilha}: a ordem ${trilha.jornada.ordem} da jornada está duplicada.`);
        }
        ordensJornada.add(trilha.jornada.ordem);

        if (!Array.isArray(trilha.jornada.prerequisitos)) {
          problemas.push(`${ondeTrilha}: jornada.prerequisitos precisa ser uma lista.`);
        } else {
          trilha.jornada.prerequisitos.forEach((id) => {
            if (!idsTrilhas.has(id)) {
              problemas.push(`${ondeTrilha}: pré-requisito "${id}" não aponta para uma trilha existente.`);
            }
          });
        }

        if (!trilha.jornada.foco || !trilha.jornada.limite) {
          problemas.push(`${ondeTrilha}: informe foco e limite do conteúdo na jornada.`);
        }
      }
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
