# GEMINI.md — Fundación Manitos Que Ayudan (Portal Web Institucional)

## Contexto y Reglas Obligatorias
Este proyecto implementa el portal oficial de **Fundación Manitos Que Ayudan** (RUC `1591727784001`, Resolución MIES `Nro. 0007-2019-CZ-2-DDT-MIES`, Tena, Napo, Ecuador).

- **Idioma 100% español**: Toda interfaz, documentación, comentarios de historial y mensajes de confirmación en Git deben escribirse en español.
- **Sincronización con GitHub**: Repositorio oficial `https://github.com/RonaldRuales/fundacion_manitos`. Todo cambio verificado debe confirmarse y subirse al repositorio tras actualizar el historial.
- **Cero datos simulados ni valores falsos**: Toda cifra, fecha, resolución, domicilio, miembro de directiva y fotografía debe provenir únicamente de la documentación verificada en `docs/pdf/` y `assets/img/`.
- **Memoria obligatoria**: Antes de cualquier modificación, lee `.agents/memory/PROJECT_MEMORY.md`, `.agents/memory/DECISIONS.md` y `CHANGELOG.md`. Al terminar, actualiza el historial y las decisiones arquitectónicas.
- **Normas ISO**:
  - `ISO/IEC 25010`: Arquitectura modular desacoplada (`js/data/`, `js/config/`, `js/services/`, `css/`).
  - `ISO/IEC 40500 (WCAG 2.2 AA)`: Contraste mayor o igual a 4.5:1, HTML5 semántico, navegación por teclado y soporte para movimiento reducido.
  - `ISO/IEC 27001 / LOPDP Ecuador`: Cero secretos en código cliente y protección de datos personales en vistas públicas.
  - `ISO 9001`: Trazabilidad documental directa hacia `docs/pdf/`.
- **Pasarelas de Pago**: Botones azules 2D (`#0057B8`) para **PayPhone** y **Nuvei** configurables en `js/config/payments.config.js` sin simular transacciones.
