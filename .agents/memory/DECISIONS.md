# Registro de Decisiones de Arquitectura (ADR)

## ADR-001: Arquitectura Web Modular Estándar sin Dependencias Externas Pesadas
- **Estado**: Aceptado
- **Fecha**: 2026-12-15
- **Contexto**: El portal informativo y de donaciones requiere máxima portabilidad, carga rápida, auditoría sencilla bajo la norma ISO/IEC 25010 y cero vulnerabilidades de paquetes de terceros.
- **Decisión**: Implementar la aplicación con HTML5 semántico, variables de diseño CSS (`tokens.css`, `base.css`, `layout.css`) y módulos JavaScript estándar (`foundation-data.js`, `payments.config.js`, `payment-gateways.js`, `main.js`).
- **Consecuencias**: Despliegue inmediato en cualquier alojamiento web (GitHub Pages, Cloudflare, Vercel, Nginx o cPanel) y separación estricta entre datos verificados, configuración de pagos y vista.

## ADR-002: Protección de Datos Personales en Vista Pública (ISO/IEC 27001 y LOPDP Ecuador)
- **Estado**: Aceptado
- **Fecha**: 2026-12-15
- **Contexto**: Los documentos oficiales del MIES contienen los números completos de cédula de ciudadanía de los directivos y socios fundadores.
- **Decisión**: Enmascarar los últimos dígitos de las cédulas personales en la tabla HTML pública (`080299***-*`), manteniendo totalmente visibles los identificadores institucionales (RUC `1591727784001`, Resolución `0007-2019-CZ-2-DDT-MIES`, Oficio `MIES-CZ-2-2024-1145-OF`) y el acceso a los documentos PDF oficiales.
- **Consecuencias**: Se protege la privacidad personal frente a recolección automatizada sin perder trazabilidad legal ISO 9001.

## ADR-003: Arquitectura No Simulada para Botones Azules 2D (PayPhone y Nuvei Ecuador)
- **Estado**: Aceptado
- **Fecha**: 2026-12-15
- **Contexto**: La Fundación dispone de cuentas comerciales activas en PayPhone y Nuvei, y exige cero datos simulados ni valores falsos, además de botones azules 2D para recaudar aportes en dólares.
- **Decisión**: Diseñar componentes `.btn-donate-2d` (`#0057B8`) conectados a un adaptador (`payment-gateways.js`) con validación de monto en USD y estado transparente: si faltan credenciales reales en `payments.config.js`, informa exactamente qué parámetros faltan y muestra los canales directos verificados, sin simular pagos aprobados. Asimismo, la llave privada de Nuvei queda reservada exclusivamente para un servidor seguro futuro.
- **Consecuencias**: Cumplimiento estricto de seguridad PCI e ISO/IEC 27001 desde el inicio y activación inmediata al ingresar los enlaces o credenciales del comercio.
