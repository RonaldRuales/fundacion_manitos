---
description: Estándares de ingeniería UI, accesibilidad WCAG 2.2 AA (ISO/IEC 40500), rendimiento Web Vitals y estilo visual 2D.
---

# Regla 02: Ingeniería Frontend, Accesibilidad WCAG 2.2 AA y Diseño 2D

1. **Accesibilidad obligatoria (ISO/IEC 40500 / WCAG 2.2 AA)**:
   - HTML5 semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), enlace de salto (*skip link*) y jerarquía estricta de encabezados (`h1` único, `h2`, `h3`).
   - Navegación completa por teclado (`Tab`, `Enter`, `Space`, `Escape` en modales `<dialog>`), `:focus-visible` de alto contraste y soporte para `prefers-reduced-motion`.
   - Contraste mínimo 4.5:1 en texto normal y 3:1 en texto grande o controles UI.
   - Todas las imágenes deben incluir `alt` descriptivo real, `width`/`height` explícitos para evitar CLS y `loading="lazy"` debajo del pliegue.
2. **Estética Profesional (Sin estética genérica de IA)**:
   - Usar la paleta real de la organización (blanco limpio, carmesí institucional `#B91C1C`, tinta neutra `#111827`) combinada con **botones azules 2D** de donación (`#0057B8` / `#004494`, plano 2D con borde nítido y alto contraste blanco).
   - Prohibido usar degradados morados genéricos, efectos 3D recargados o textos *lorem ipsum*.
3. **Rendimiento (Core Web Vitals)**:
   - LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
