# Cursos Web — skill do projeto

A skill completa de contexto e edição está em:

**`.opencode/skills/cursosweb/SKILL.md`**

Ela documenta a arquitetura, o schema do catálogo, as regras de progresso, as convenções visuais e o passo a passo para outra IA editar o projeto com segurança.

Atalho rápido:

1. Conteúdo de cursos: `assets/js/data.js`.
2. Progresso: `assets/js/progresso.js` + `localStorage["cursosweb:progresso:v1"]`.
3. Renderização: `assets/js/app.js` (home) e `assets/js/trilha.js` (player/sidebar).
4. Estilos: `assets/css/styles.css`.
5. Validação: `node -e "global.window=global; require('./assets/js/data.js'); console.log(window.CURSOS_WEB.validar())"`.

Antes de alterar IDs de trilha, módulo ou aula, leia a seção **“Progresso, persistência e migração”** da skill.
