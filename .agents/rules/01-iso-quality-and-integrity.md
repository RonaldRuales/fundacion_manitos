---
description: Reglas maestras de calidad ISO, trazabilidad documental y prohibición estricta de datos simulados o mockups.
---

# Regla 01: Calidad ISO e Integridad de Datos (Cero Datos Simulados)

1. **Cero datos ficticios**: Prohibido inventar cifras de impacto, contadores de beneficiarios, testimonios, montos recaudados, fechas no documentadas o credenciales de prueba falsas. Toda información institucional debe provenir exclusivamente de fuentes verificadas (documentos MIES, SRI, estatutos o material fotográfico real).
2. **Trazabilidad documental (ISO 9001)**: Cada dato legal (RUC, resoluciones, oficios, domicilios, directiva vigente) debe citar su documento fuente y período de vigencia.
3. **Privacidad y Seguridad (ISO/IEC 27001 / LOPDP Ecuador)**:
   - No exponer secretos, tokens privados o `App Key` en el código frontend.
   - Proteger datos personales sensibles en vistas públicas (no publicar cédulas personales completas en HTML plano si no es estrictamente requerido; mantener visibles los datos institucionales como RUC y números de resolución).
   - Prohibido usar `innerHTML` con entradas externas y prohibido simular aprobaciones de pago en pantalla.
4. **Calidad de Software (ISO/IEC 25010)**: Separar estrictamente capa de datos (`data/`), configuración (`config/`), servicios de pasarela (`services/`), estilos (`css/`) y lógica de interfaz (`main.js`).
