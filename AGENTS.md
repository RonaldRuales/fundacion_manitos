# AGENTS.md — Guía Técnica para Agentes

## Arquitectura del Proyecto
- **Tecnología base**: HTML5 Semántico + Variables de Diseño CSS (`css/tokens.css`, `css/base.css`, `css/layout.css`) + Módulos JavaScript ES6 (`js/data/`, `js/config/`, `js/services/`, `js/main.js`).
- **Repositorio GitHub**: `https://github.com/RonaldRuales/fundacion_manitos` (subir siempre cada cambio verificado).
- **Idioma**: Español exclusivo en interfaz, documentación y commits.
- **Skills globales asociadas**: `~/Downloads/skills_ia/skills` mediante `.agents/skills.json`.
- **Reglas locales**: `.agents/rules/01-iso-quality-and-integrity.md` a `05-idioma-espanol-y-github.md`.

## Convenciones de Código
1. Mantener `js/data/foundation-data.js` como única fuente de verdad de los datos oficiales verificados.
2. Nunca usar `innerHTML` con contenido dinámico; utilizar `document.createElement` y `textContent`.
3. Toda imagen debe declarar `width` y `height` exactos para evitar desplazamientos de diseño.
4. Los botones azules 2D de donación para PayPhone y Nuvei deben mantener el estilo azul plano 2D (`--btn-donate-bg: #0057B8`) y respetar el contrato de `js/services/payment-gateways.js`.
