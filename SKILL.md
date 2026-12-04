# Cursos Web

Skill completa: `.opencode/skills/cursosweb/SKILL.md` — leia antes de editar.

- Catálogo (fonte da verdade): `assets/js/data.js`.
- Progresso: `assets/js/progresso.js` — chave `cursosweb:progresso:v1`; não renomeie IDs sem migração.
- Validar: `node -e "global.window=global; require('./assets/js/data.js'); console.log(window.CURSOS_WEB.validar())"` → deve retornar `[]`.
