# Matriz de Cumplimiento Normativo ISO — Portal Web

| Norma | Requisito Aplicado | Implementación en el Proyecto |
| :--- | :--- | :--- |
| **ISO/IEC 25010** | Mantenibilidad y Modularidad | Separación estricta entre `js/data/foundation-data.js`, `js/config/payments.config.js`, `js/services/payment-gateways.js` y `js/main.js`. |
| **ISO/IEC 25010** | Tolerancia a Fallos / Fiabilidad | Validación estricta de montos USD (`validateDonationAmount`), validación `https://` (`isSafeHttpsUrl`) y estado explícito cuando faltan credenciales de pasarela. |
| **ISO/IEC 40500 (WCAG 2.2 AA)** | Perceptible y Operable | Contraste `>= 7:1` en botones azules 2D (`#FFFFFF` sobre `#0057B8`), skip link, navegación por teclado completa, modales `<dialog>` con tecla `Escape` y soporte `prefers-reduced-motion`. |
| **ISO/IEC 27001 / LOPDP EC** | Seguridad y Privacidad | Cero secretos o `App Key` en frontend; cero `innerHTML` con entradas externas; `rel="noopener noreferrer"`; enmascaramiento de cédulas en tabla pública; cabecera `X-Content-Type-Options: nosniff` y prevención de path traversal en `serve-local.ps1`. |
| **ISO 9001** | Trazabilidad Documental | Cada afirmación institucional enlaza con `docs/pdf/MIES-CZ-2-2024-1145-OF.pdf`, `docs/pdf/RESOLUCION-0007-2019-MIES.pdf` y `docs/pdf/RUC-1591727784001-SRI.pdf`. Cero cifras inventadas. |
