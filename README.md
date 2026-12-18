# Webs

Proyecto para páginas web con la skill **scroll-craft** (Nate Herk).

- Claude Code: `.claude/skills/scroll-craft/`
- Codex: `.agents/skills/scroll-craft/`
- Imágenes con Google (Gemini / Nano Banana): `node scripts/nano.mjs "prompt" out/hero.png`

Copia `.env.example` a `.env` y pon tus claves. `.env` nunca se sube a git.

## Skills de diseño externas

`sh scripts/instalar-skills.sh` instala en `.claude/skills/`:

- **impeccable** (`/impeccable`): crear, criticar (`critique`), auditar (`audit`) y pulir páginas; detector de "cara de IA".
- **hallmark** (`/hallmark`): construir páginas nuevas con 50 temas; `redesign` y `audit`.
- **taste-skill** + **taste-copywriting**: dirección de arte y textos claros para landing pages y tiendas.

No se suben a git (pesan ~130 MB); córrelo al iniciar cada sesión nueva.
