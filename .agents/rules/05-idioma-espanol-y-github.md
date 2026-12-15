---
description: Regla obligatoria de idioma español exclusivo y sincronización continua con el repositorio GitHub del proyecto.
---

# Regla 05: Idioma Español Exclusivo y Sincronización Obligatoria con GitHub

1. **Idioma 100% en Español**:
   - Todas las respuestas al usuario, interfaces web, textos visibles, documentación (`README.md`, `CHANGELOG.md`, guías), memoria del proyecto (`PROJECT_MEMORY.md`, `DECISIONS.md`) y mensajes de confirmación (`git commit`) deben redactarse íntegramente en **español**.
   - Evitar anglicismos en textos visibles al usuario y en la documentación operativa.
2. **Actualización Obligatoria en GitHub**:
   - Repositorio oficial asignado para el proyecto Fundación Manitos Que Ayudan: `https://github.com/RonaldRuales/fundacion_manitos` (rama principal `main`).
   - Ante cualquier cambio implementado y verificado, se debe:
     1. Actualizar `CHANGELOG.md` y `.agents/memory/PROJECT_MEMORY.md`.
     2. Verificar con `git status` que no existan archivos `.env`, tokens privados ni llaves secretas (`App Key`).
     3. Ejecutar `git add`, `git commit` (mensaje descriptivo en español) y `git push` hacia `https://github.com/RonaldRuales/fundacion_manitos`.
   - Si faltan credenciales locales de GitHub para ejecutar `git push`, informar el motivo exacto al usuario.
