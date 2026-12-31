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

## ADR-004: Modalidad Dual de PayPhone (Cajita Web v1.1 + Link Directo) con Carga Bajo Demanda
- **Estado**: Aceptado
- **Fecha**: 2026-12-15
- **Contexto**: La Fundación requiere habilitar simultáneamente el botón embebido de Cajita de Pagos PayPhone y un botón de enlace directo de donación en el portal publicado en GitHub Pages, manteniendo un LCP rápido y estricto control de datos.
- **Decisión**: Separar las acciones de PayPhone en `Botón de Donación PayPhone (Cajita Web)` y `Link Directo de Donación PayPhone`, cargando el SDK oficial `cdn.payphonetodoesposible.com/box/v1.1/payphone-payment-box.{css,js}` únicamente bajo demanda cuando el donante abre el modal de Cajita Web y destruyendo la instancia al cerrar el diálogo. Se evita completar parciales de `StoreId` desde capturas de pantalla hasta recibir el UUID íntegro verificado.
- **Consecuencias**: Cero bloqueo de renderizado inicial, soporte simultáneo de ambas vías de recaudo y trazabilidad completa de retornos en `#donar`.

## ADR-005: Monto Libre en Donaciones, Contacto WhatsApp +593985288465 y Vista Exclusiva de Presidencia
- **Estado**: Aceptado
- **Fecha**: 2026-12-15
- **Contexto**: La Fundación solicitó eliminar montos sugeridos predeterminados para que cada donante digite libremente su aporte, actualizar el canal telefónico y botón WhatsApp oficial al `+593985288465`, y mostrar en la vista pública de representación únicamente a la Presidenta Nacional.
- **Decisión**: Vaciar `presetAmountsUsd`, iniciar el monto en `0` con validación accesible (`>= $1.00 USD`) y foco automático al campo si está vacío, implementar `.btn-whatsapp` en verde `#15803d` (contraste >= 5.1:1 WCAG 2.2 AA) apuntando a `https://wa.me/593985288465`, y limitar la tabla pública de representación a Carmen Cristina Rivero Reina manteniendo los PDFs oficiales como respaldo documental.
- **Consecuencias**: Experiencia directa sin montos impuestos, contacto inmediato por WhatsApp conforme a accesibilidad y menor exposición de datos personales de terceros en HTML plano (ISO/IEC 27001 / LOPDP).

## ADR-006: Confirmación V2/Confirm de PayPhone Cajita Web mediante Cloudflare Worker Gratuito
- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Contexto**: En pruebas reales en PayPhone Business (`Cobros e-commerce`), las transacciones realizadas mediante la Cajita Web fueron reversadas automáticamente a los 5 minutos (`Tx: 95223025`, `Tx: 95222818`) por no contar aún con una llamada servidor-a-servidor a `api/button/V2/Confirm`, mientras que los `Cobros directos` (`ppls.me`) aprobaron inmediatamente.
- **Decisión**: Incorporar `workers/payphone-confirm-worker.js` para desplegar en Cloudflare Workers utilizando el secreto privado `PAYPHONE_TOKEN` y CORS restringido a `https://www.manitosqueayudan.org.ec`, conectado al manejador de retorno en `js/main.js` y `js/services/payment-gateways.js`.
- **Consecuencias**: Se eliminan los reversos automáticos en la Cajita Web manteniendo GitHub Pages como alojamiento estático gratuito y sin exponer llaves en el repositorio público.

## ADR-007: Campaña Humanitaria Esmeraldas Nos Necesita y Desactivación Temporal de Nuvei
- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Contexto**: Se requiere lanzar la campaña solidaria de emergencia invernal para Esmeraldas maximizando conversiones reales desde $1.00 USD con cero datos inventados, y deshabilitar temporalmente el botón de Nuvei mientras solo opera PayPhone y BanEcuador.
- **Decisión**: Incorporar la sección `#campana-esmeraldas` en la parte superior tras la portada con los 3 afiches oficiales reales (`assets/img/campana-esmeraldas-*.jpg`), desglose tangible de víveres/aseo, copia en un clic de BanEcuador (`3001704037`), preselección directa de campaña hacia `#donar`, botón de compartición en WhatsApp, FAQ de respaldo institucional y la skill `humanitarian-campaign-ux`; asimismo deshabilitar Nuvei mediante `nuvei.enabled: false` con estado transparente en UI.
- **Consecuencias**: Menor fricción para donantes en emergencia manteniendo estricto cumplimiento ISO 9001, WCAG 2.2 AA e ISO/IEC 27001.

## ADR-008: Migración de Cajita de Pagos PayPhone a v2.0, Retorno Limpio y Endpoint `/api/confirm` (2026-12-26)
- **Contexto**: Transacciones reales en producción (`95249140`, `95248889`, `95247988`, `95246537`) se reversaron entre 5 y 12 minutos tras aprobarse en `VENTAS WEB` porque PayPhone Developers tenía `Url de respuesta: https://www.manitosqueayudan.org.ec/#donar`, dejando `?id=...&clientTransactionId=...` dentro de `window.location.hash` (ignorados por `window.location.search` y sin disparar `DOMContentLoaded`), sumado al uso de CDN `v1.1` y `/api/button/V2/Confirm`.
- **Decisión**:
  1. Migrar el cargador en `js/main.js` al CDN oficial `v2.0` (`type="module"`) y declarar `<meta name="referrer" content="origin-when-cross-origin">` en `index.html` y `respuesta-pago.html`.
  2. Crear `respuesta-pago.html` + `js/respuesta-pago.js` sin `#` para `Url de respuesta`, y paralelamente extraer parámetros de `search` y `hash` (`extractPayphoneReturnParams` + `hashchange`) en `js/services/payment-gateways.js` y `js/main.js`.
  3. Actualizar `workers/payphone-confirm-worker.js` para priorizar `https://paymentbox.payphonetodoesposible.com/api/confirm` con respaldo a `button/V2/Confirm`.
- **Consecuencias**: Tanto retornos antiguos a `#donar?id=...` como retornos nuevos a `respuesta-pago.html?id=...` ejecutan la confirmación automática dentro de los 5 minutos exigidos por PayPhone, manteniendo el `PAYPHONE_TOKEN` aislado en Cloudflare Secrets.

## ADR-009: Cuenta Transaccional Alterna Banco Pichincha (Representante Legal) bajo LOPDP Ecuador e ISO 9001 (2026-12-26)
- **Contexto**: Para evitar fricciones operativas bancarias y agilizar aportes desde Banco Pichincha, la administración habilitó la Cuenta Transaccional `2215471373` a nombre de la Presidenta Nacional y Representante Legal (`Carmen Cristina Rivero Reina`), adjuntando copia documental para validación interna.
- **Decisión**:
  1. Incorporar `secondaryBankTransfer` en `js/config/payments.config.js` y publicarla en `#campana-esmeraldas` y `#donar` como **Canal Alterno — Representante Legal**, citando su respaldo jurídico vigente (`Oficio Nro. MIES-CZ-2-2024-1145-OF`, período `2024–2029`) y el compromiso de reporte contable al RUC `1591727784001`.
  2. Cumplir estrictamente **ISO/IEC 27001 y LOPDP Ecuador**: no subir al repositorio ni renderizar en HTML público la foto ni los 10 dígitos completos de la cédula o certificado de votación de la titular; orientar a los donantes que requieran el número de identificación para registrar beneficiario al canal oficial WhatsApp `+593 98 528 8465`.
  3. Unificar la lógica de copia al portapapeles mediante `setupBankCopyButton(buttonId, feedbackId, bankConfig)` en `js/main.js`.
- **Consecuencias**: Los donantes cuentan con opciones de transferencia tanto en BanEcuador (cuenta jurídica) como en Banco Pichincha (cuenta alterna de la Representante Legal con justificación jurídica transparente), protegiendo la identidad de la titular frente a extracción automatizada y manteniendo integridad tributaria.

## ADR-010: Animaciones Nativas CSS/DOM vs Motores 3D Pesados y Remotion en Portal Institucional (2026-12-27)
- **Contexto**: Se instalaron en `C:\Users\Ronald\Downloads\skills_ia\repos` los 8 repositorios 3D solicitados (`threlte`, `tres`, `model-viewer`, `three-gpu-pathtracer`, `THREE-CustomShaderMaterial`, `TalkingHead`, `three-vrm`, `three-avatar`) evitando duplicar `remotion-dev--skills`, y se habilitó `remotion-best-practices` en `skills\`.
- **Decisión**: Para el portal en vivo (`HTML5 + CSS + ES6` en GitHub Pages), no incrustar motores 3D pesados ni renderizadores de React/Svelte/Vue/Node en tiempo real (`Remotion`, `Threlte`, `TresJS`, `PathTracer`, `VRM`) porque incumplirían la Regla 02 (*sin efectos 3D recargados*), exigirían archivos `.glb`/`.vrm` inexistentes en la documentación verificada de la Fundación y degradarían `LCP <= 2.5s`. En su lugar, dotar de vida al portal mediante animaciones nativas en el hilo compositor (`animation-timeline: scroll()/view()`, `@starting-style`, `allow-discrete`, `IntersectionObserver` y respeto estricto a `prefers-reduced-motion`).
- **Consecuencias**: La interfaz gana fluidez visual y microinteracciones reales sin dependencias externas ni impacto negativo en accesibilidad o Core Web Vitals, dejando los repositorios 3D y `remotion-best-practices` disponibles en `skills_ia` para piezas audiovisuales offline o proyectos dedicados.

## ADR-011: Patrones Scrolltide (Trazo Auto-Dibujado + Paralaje Ligero rAF) sin Secciones Fijadas Bloqueantes (2026-12-28)
- **Contexto**: Tras instalar `scrolltide/ai-studio-skill`, se evaluó qué patrones elevan la calidad visual del portal sin perjudicar la conversión solidaria ni violar la Regla 02 (`LCP <= 2.5s`, `CLS <= 0.1`, contraste WCAG 2.2 AA y botones 2D).
- **Decisión**:
  1. Adoptar del repertorio Scrolltide el trazo SVG auto-dibujado (`patterns/drawn.md`) para la trayectoria verificada `2019–2026` en `#proyecto`, el paralaje acotado en capas (`patterns/layers.md` adaptado a `.hero__img` y `.campaign-banner-img` con `overflow: hidden`), la curva medida `cubic-bezier(0.16, 1, 0.3, 1)` y el escalonamiento `--i` en revelaciones (`patterns/reveals.md`) ejecutados en un único `requestAnimationFrame` condicional.
  2. Omitir escenarios fijados de altura extrema (`440svh`–`600svh` o reemplazos de scroll con `Lenis` externo) para no retrasar el acceso inmediato al video de la Representante Legal, los botones PayPhone/Deuna y la legibilidad directa de donantes en móvil.
- **Consecuencias**: Mayor dinamismo y narrativa visual al recorrer el sitio manteniendo Cero CLS, LCP intacto y cumplimiento estricto de `prefers-reduced-motion`.

## ADR-012: Arquitectura Multi-Página y Correo Institucional Dedicado `@manitosqueayudan.org.ec` (2026-12-30)
- **Contexto**: Para activar la edición gratuita de **Google Workspace para Organizaciones sin Fines de Lucro**, el equipo revisor de Google solicitó formalmente dos ajustes sobre el sitio publicado en `manitosqueayudan.org.ec`: (1) evolucionar del diseño de una sola página a páginas separadas dedicadas para misión, historia, proyectos y contacto verificado; y (2) eliminar la dirección genérica `manitosayudan-01@hotmail.com` reemplazándola con una dirección profesional del dominio propio `@manitosqueayudan.org.ec`.
- **Decisión**:
  1. Crear cuatro páginas dedicadas (`mision.html`, `historia.html`, `proyectos.html` y `contacto.html`) manteniendo `index.html` como portada institucional y actualizando `sitemap.xml` y `respuesta-pago.html` sin duplicar lógica JavaScript ni estilos CSS (reutilizando `js/main.js`, `css/tokens.css`, `css/base.css` y `css/layout.css` con estado `aria-current="page"`).
  2. Sustituir todas las menciones públicas de `manitosayudan-01@hotmail.com` en el sitio web y datos estructurados Schema.org por el buzón profesional activo en Google Workspace `ronald.ruales@manitosqueayudan.org.ec`, conservando compatibilidad de redirección de destino (`?destino=esmeraldas#donar`) entre `proyectos.html` y `contacto.html`.
- **Consecuencias**: El portal cumple las políticas de transparencia y estructura multi-página exigidas por Google para Organizaciones sin Fines de Lucro sin sacrificar rendimiento, accesibilidad WCAG 2.2 AA ni el flujo operativo de PayPhone.

## ADR-013: Transición a Buzones Institucionales por Cargo en el Portal Público (`2026-12-31`)
- **Contexto**: Con la aprobación oficial de Google Workspace para Organizaciones sin Fines de Lucro, la administración creó buzones independientes por función institucional (`contacto@manitosqueayudan.org.ec`, `info@manitosqueayudan.org.ec` y `presidencia@manitosqueayudan.org.ec`).
- **Decisión**: Sustituir la cuenta administrativa personal temporal (`ronald.ruales@manitosqueayudan.org.ec`) en toda la interfaz pública, Schema.org y `js/data/foundation-data.js` por `contacto@manitosqueayudan.org.ec` como correo principal, publicando además `info@manitosqueayudan.org.ec` y `presidencia@manitosqueayudan.org.ec` en `contacto.html`, en el pie de página global y en la ficha de la Presidenta Nacional (`historia.html`), manteniendo la protección `<!--email_off-->` frente a ofuscación automática.
- **Consecuencias**: Los donantes, cooperantes y autoridades cuentan con canales funcionales diferenciados sin exponer cuentas personales en el portal público.
