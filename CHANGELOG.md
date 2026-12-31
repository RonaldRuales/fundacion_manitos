# Historial de Cambios — Fundación Manitos Que Ayudan

Todos los cambios relevantes del proyecto se registran cronológicamente en este historial (solo inserciones nuevas, nunca sobrescribir entradas previas).

## [1.22.0] - 2026-12-31
### Agregado y Actualizado (Buzones Oficiales de Google Workspace for Nonprofits en el Portal)
- Publicados los tres buzones institucionales oficiales recién creados en Google Workspace for Nonprofits (`contacto@manitosqueayudan.org.ec`, `info@manitosqueayudan.org.ec` y `presidencia@manitosqueayudan.org.ec`) en reemplazo de `ronald.ruales@manitosqueayudan.org.ec` en la vista pública:
  - `js/data/foundation-data.js`: actualizado `contact.email` a `contacto@manitosqueayudan.org.ec` y añadido catálogo `institutionalEmails`.
  - `index.html`, `mision.html`, `historia.html`, `proyectos.html`, `contacto.html`: actualizados encabezado, datos estructurados Schema.org, sección `#donar` y pie de página con los tres buzones protegidos por `<!--email_off-->`, incorporando además el correo directo `presidencia@manitosqueayudan.org.ec` en la ficha de la Presidenta Nacional (`historia.html`) y tarjeta ampliada de correos en `contacto.html`.
  - Actualizado versionado CDN de scripts a `?v=20261231a` en todas las páginas HTML, `js/main.js` y `js/respuesta-pago.js`.

## [1.21.2] - 2026-12-30
### Mejorado (Visibilidad Directa de Correo ante Revisores Sin JavaScript)
- Añadidas etiquetas oficiales `<!--email_off-->...<!--/email_off-->` en torno a las direcciones `ronald.ruales@manitosqueayudan.org.ec` y enlaces `mailto:` en `index.html`, `mision.html`, `historia.html`, `proyectos.html` y `contacto.html` para evitar que Cloudflare ofusque el correo institucional como `[email protected]` ante revisores o rastreadores automáticos.
- Retirado el atributo `src=""` inicial de `#lightbox-image` en `proyectos.html` hasta que se abra una fotografía.

## [1.21.1] - 2026-12-30
### Optimizado (Portada Ejecutiva Multi-Página en `index.html`)
- Depurado `index.html` eliminando los bloques extensos duplicados (Misión/Visión, Línea de Tiempo, Presidenta, Centro del Día, Galería y Documentos PDF) para que vivan exclusivamente en sus páginas dedicadas (`mision.html`, `historia.html`, `proyectos.html` y `contacto.html`), dejando en portada únicamente el Hero, las 4 tarjetas de navegación por área, el llamado resumido de Campaña Activa y el canal directo de donaciones (`#donar`).

## [1.21.0] - 2026-12-30
### Agregado y Actualizado (Arquitectura Multi-Página y Correo Institucional `.org.ec` para Google Workspace for Nonprofits)
- Convertido el portal de una sola página en una estructura **multi-página real** con navegación principal unificada (`aria-current="page"`), migas de pan accesibles y enlaces cruzados en pie de página:
  - `mision.html`: Misión oficial, Visión institucional, actividades económicas CIIU SRI (`Q87900101` / `Q87900102`) y alcance territorial en Ecuador.
  - `historia.html`: Línea de tiempo documentada (`2019–2026`), trayectoria y directiva de la Presidenta Nacional (`Oficio MIES-CZ-2-2024-1145-OF`), acceso a los documentos PDF oficiales y estándares ISO.
  - `proyectos.html`: Proyecto Social Centro del Día (8 áreas), Campaña Humanitaria *"Esmeraldas Nos Necesita"* (con redirección directa `?destino=esmeraldas#donar` hacia la sección de pagos) y galería fotográfica real con visor accesible.
  - `contacto.html`: Canales oficiales verificados, domicilios legales MIES/SRI en Tena (Napo), representación legal y pasarela completa de donaciones (`#donar`).
- Reemplazado por completo el correo genérico previo por la dirección institucional activa en Google Workspace (`ronald.ruales@manitosqueayudan.org.ec`) en `js/data/foundation-data.js`, `index.html`, Schema.org `NGO` y todas las páginas nuevas.
- Añadidos estilos modulares en `css/layout.css` (`.page-hero`, `.breadcrumb`, `.hub-cards-grid`, `.contact-grid`, `.footer-links-list`, `.site-nav__link[aria-current="page"]`), actualizado `js/main.js`, `js/respuesta-pago.js`, `respuesta-pago.html` (versionado CDN `?v=20261230a`) y `sitemap.xml` con las 5 URLs públicas.

## [1.20.0] - 2026-12-28
### Agregado (Boceto Reutilizable de Credencial Institucional — LOPDP)
- Creada la carpeta `docs/credenciales/` con el **boceto oficial reutilizable de credencial institucional (anverso y reverso)** en formato estándar CR80 vertical (`54 × 85,6 mm`):
  - `docs/credenciales/boceto-carnet-institucional.html`: plantilla interactiva editable con la identidad cromática de la Fundación (`#B91C1C`, `#0057B8`, `#111827`), logotipo oficial, respaldo legal MIES/SRI, espacio para firma/sello físico de la Presidencia Nacional y exportación directa a impresión o PDF.
  - `docs/credenciales/README.md`: guía de uso e integridad LOPDP (cero datos personales ni cédulas publicados en el repositorio).

## [1.19.0] - 2026-12-28
### Refinado (Redacción Institucional Directa sin Lenguaje de Borrador ni Recomendaciones)
- Reescritos íntegramente los expedientes Word y libros financieros Excel en voz institucional directa de **Fundación Manitos Que Ayudan** y su equipo multidisciplinario (Planificación, Asesoría Jurídica, Dirección Financiera-Contable CPA, Psicología, Fisioterapia, Trabajo Social y Promotores Territoriales), eliminando por completo notas internas, recomendaciones, encabezados de edición (`(Editar)`), filas ilustrativas y autoevaluaciones de borrador:
  - `02-Proyecto-Centro-Dia-y-Equipamiento-Ecuador.docx` (`45` párrafos, `7` tablas) y `03-Guia-Inscripcion-Portales-y-Cooperacion.docx` (`35` párrafos, `10` tablas): transformados en documentos institucionales terminados con comunicaciones formales de presentación.
  - `01-Presupuesto-y-Marco-Logico-Empleo.xlsx` (`5` hojas: `Presupuesto del Proyecto`, `Punto de Equilibrio y Flujo`, `Cobertura y Metas`, `Gestión Preventiva de Riesgos`, `Realidad Nacional Ecuador`; `80` fórmulas verificadas) y `02-Presupuesto-Centro-Dia-Ecuador.xlsx` (`4` hojas, `65` fórmulas verificadas): estética uniforme en blanco/gris limpio y terminología ejecutiva final.
  - `01-Proyecto-Empleo-Inclusivo-Ecuador.docx` (`62` párrafos, `13` tablas, `28.436` caracteres): regenerado y validado en disco junto con los otros cuatro archivos tras cierre de la vista previa (`locked=[]`), quedando los 5 expedientes al 100 % en versión institucional definitiva.

## [1.18.0] - 2026-12-28
### Completado y Cerrado (Presupuestos Referenciales Ecuador, Metas de Diseño MIES y Desbloqueo de `01-...docx`)
- Eliminados todos los marcadores pendientes (`[Completar...]`) en los **3 expedientes Word** y completados al 100 % ambos **libros financieros Excel** (`docs/proyectos-fondos/`) utilizando precios reales publicados en Ecuador (2025–2026), normas técnicas MIES (`Acuerdo Ministerial 058`) y el SBU oficial 2026 (`USD 482,00`, `MDT-2025-195`):
  - `01-Proyecto-Empleo-Inclusivo-Ecuador.docx` (`71` párrafos, `13` tablas, `34.355` caracteres, desbloqueado y actualizado en disco) y `01-Presupuesto-y-Marco-Logico-Empleo.xlsx` (`5` hojas, `97` fórmulas): presupuesto cerrado en **`USD 27.400,00`** (solicitud neta alternativa para Embajada de Alemania: **`USD 20.400,00`**), punto de equilibrio referencial (`PE_Q = 300 u/mes`, `PE_$ = USD 1.200,00/mes`), flujo de caja positivo 12 meses, metas de diseño Fase 1 Zona 1 (`60` participantes / `20` kits semilla / `12` vinculaciones B2B cuota `4 %`) y hoja `Realidad Nacional Ecuador` (`INEC`, `CONADIS`, `MDT`, `SNGR`).
  - `02-Proyecto-Centro-Dia-y-Equipamiento-Ecuador.docx` (`50` párrafos, `7` tablas) y `02-Presupuesto-Centro-Dia-Ecuador.xlsx` (`4` hojas, `72` fórmulas): **Modalidad A (Japón APC Kusanone, 0 % sueldos/IVA)** cerrada en **`USD 49.000,00` netos** (IVA referencial contraparte 15 %: `USD 7.350,00`) y **Modalidad B (MIES/GAD/UE)** cerrada en **`USD 98.422,16/año`** (`6` empleos directos con cargas legales Ecuador sobre SBU `USD 482,00` + `12` brigadas Zona 1 + comedor/botiquín; `CUAD` Fase 1 = **`USD 45,57/atención`** sobre `180` atenciones mensuales).
  - `03-Guia-Inscripcion-Portales-y-Cooperacion.docx` (`44` párrafos, `13` tablas): actualizada auditoría técnica pre-envío (`0` placeholders pendientes) y detalle de los 4 anexos físicos externos emitidos por terceros (proformas PDF, balances CPA/SRI, certificado BanEcuador `3001704037` y códigos NCAGE/PADOR según ventanilla).

## [1.17.0] - 2026-12-28
### Agregado (Estudio Diagnóstico Real del Ecuador + Directorio Exacto de Envío y Plantillas)
- Incorporado el **Estudio Diagnóstico Real de la Realidad del Ecuador y Zona 1** basado exclusivamente en cifras oficiales verificadas (`INEC ENEMDU 2025–2026`, `INEC Censo 2022 NBI y Jefatura Femenina`, `INEC Cuentas Satélite de Trabajo No Remunerado`, `CONADIS / MSP Nacional y Zona 1`, `Ministerio del Trabajo Acuerdo MDT-2025-195` SBU 2026 `USD 482,00`, y `SNGR / COE` Esmeraldas):
  - `01-Presupuesto-y-Marco-Logico-Empleo.xlsx`: agregada 5.ª hoja `Realidad Nacional Ecuador` con la línea base estadística oficial (`97` fórmulas verificadas).
  - `02-Presupuesto-Centro-Dia-Ecuador.xlsx`: preconfigurada celda `F4` de `Modalidad B Operacion` con el **SBU oficial 2026 de Ecuador (`USD 482,00`, Acuerdo `MDT-2025-195`)** (`72` fórmulas verificadas).
  - `02-Proyecto-Centro-Dia-y-Equipamiento-Ecuador.docx`: agregada Sección `1.1 Diagnóstico Real de Necesidades en Ecuador y Zona 1`.
  - `03-Guia-Inscripcion-Portales-y-Cooperacion.docx`: actualizado el **Directorio Exacto de Envío** (páginas web, correos electrónicos oficiales `CFLI-FCIL.QUITO@international.gc.ca`, `apc@qi.mofa.go.jp`, `quito.diplo.de`, `smecedfecuador@iom.int`, `sociedadcivil.gob.ec/portal`, `economiasolidaria.gob.ec`, `re-cid.org`, `globalgiving.org`, `sam.gov`/`nspa.nato.int`, `webgate.ec.europa.eu/europeaid/pador`, direcciones en Quito y teléfonos) más **3 modelos de correo electrónico listos para copiar y enviar**.
- Nota operativa: la actualización correspondiente en `01-Proyecto-Empleo-Inclusivo-Ecuador.docx` quedó validada en borrador temporal pendiente de cierre del archivo por el usuario en Microsoft Word para su reemplazo en disco.

## [1.16.0] - 2026-12-28
### Mejorado y Ampliado (Profundización Técnica Multidisciplinaria de los 3 Expedientes de Fondos)
- Ampliados integralmente los 3 expedientes Word (`.docx`) y los 2 libros financieros Excel (`.xlsx`) en `docs/proyectos-fondos/` integrando planificación estratégica, modelado económico-tributario ecuatoriano, metodología clínica-psicosocial/inclusión y estrategia bilingüe de cooperación sin cifras simuladas:
  - `01-Proyecto-Empleo-Inclusivo-Ecuador.docx` (`68` párrafos, `12` tablas): incorpora Resumen Ejecutivo de 3 minutos en página 1, matriz de elegibilidad e IVA (`0 %` / `15 %` LRTI) por donante, diagnóstico psicosocial «Doble Impacto», valoración funcional CIF-OMS y tamizaje no diagnóstico, adaptaciones razonables, protocolo anti-deserción en 3 etapas, Teoría del Cambio, análisis PESTEL Ecuador, diseño económico EPS de 2 niveles (`LOEPS`), punto de equilibrio (`PE_Q`, `PE_$`) y cascada de reinversión, Marco Lógico ampliado a 4 componentes, cronograma de 12 meses, matriz Pre-Mortem (`Tigers`, `Paper Tigers`, `Elephants`), estrategia empresarial B2B (cuota legal del `4 %`) y Plan de Visibilidad.
  - `01-Presupuesto-y-Marco-Logico-Empleo.xlsx` (`4` hojas, `97` fórmulas verificadas sin errores): agrega `Punto de Equilibrio y Flujo` (conciliación 12 meses con `BanEcuador 3001704037`), regla tributaria/elegibilidad en `Presupuesto Editables`, `Cobertura y Metas` desagregada y `Matriz Pre-Mortem y Riesgos`.
  - `02-Proyecto-Centro-Dia-y-Equipamiento-Ecuador.docx` (`44` párrafos, `7` tablas): incorpora comparativa financiera Modalidad A (Japón APC sin sueldos/viáticos/IVA y 3 proformas) vs. Modalidad B (cargas laborales Ecuador `12,15 %`, 13°, 14°, reserva `8,33 %`, vacaciones `4,17 %` y regla UE), gobernanza en 4 niveles, desarrollo clínico-psicosocial y accesibilidad `NTE INEN/CONADIS` de las 8 áreas oficiales, protocolo ACP-F en 5 fases, despliegue territorial en 3 fases (Zona 1 -> Costa/Sierra -> 24 provincias), matriz Poder × Interés, KPIs `CUAD`/`IEA` y sostenibilidad post-donación.
  - `02-Presupuesto-Centro-Dia-Ecuador.xlsx` (`4` hojas, `71` fórmulas verificadas sin errores): incorpora cálculo automatizado de cargas sociales Ecuador en `Modalidad B Operacion`, IVA referencial de contraparte en `Modalidad A Equipamiento`, `Control Presupuestario` enlazado y `Despliegue 3 Fases` con cálculo `CUAD`.
  - `03-Guia-Inscripcion-Portales-y-Cooperacion.docx` (`39` párrafos, `10` tablas): agrega alineación ODS (`1, 3, 5, 8, 10`) y PND Ecuador `2025–2029`, respuestas modelo bilingües ES/EN listas para GlobalGiving / PADOR UE / EE. UU.-Canadá, checklist SRI (`Form. 101/104/103/ATS/APS`), `2 CFR 200`, `PRAG 7 %` y regla bancaria exclusiva `BanEcuador 3001704037`, cláusulas vinculantes PSEA/LOPDP y auditoría eliminatoria `18/18` (`14/18` actual señalando los 4 cierres obligatorios).
- Validación automatizada con cero hallazgos de términos excluidos (`Tena`, referencias tecnológicas ajenas o cédulas personales) y actualización de `docs/proyectos-fondos/README.md`.

## [1.15.0] - 2026-12-28
### Agregado (Expedientes Oficiales de Proyectos para Fondos No Reembolsables — Cobertura Nacional y Zona 1)
- Creada la carpeta técnica `docs/proyectos-fondos/` con los 3 paquetes documentales y financieros completos (en Word `.docx` con el logotipo oficial y libros Excel `.xlsx` con fórmulas dinámicas y celdas editables para proformas reales), enfocados en **cobertura nacional en el Ecuador y prioridad inicial en Zona 1** (Esmeraldas, Imbabura, Carchi y Sucumbíos):
  - `docs/proyectos-fondos/01-Proyecto-Empleo-Inclusivo-Ecuador.docx` y `01-Presupuesto-y-Marco-Logico-Empleo.xlsx` (*Talleres Productivos y Empleo Inclusivo "Manitos que Emprenden"* para FCIL Canadá, Microproyectos Alemania, OIM-EDF e IEPS).
  - `docs/proyectos-fondos/02-Proyecto-Centro-Dia-y-Equipamiento-Ecuador.docx` y `02-Presupuesto-Centro-Dia-Ecuador.xlsx` (*Centro del Día y Brigadas Integrales*, separando Modalidad A Equipamiento sin sueldos/IVA tipo Japón APC y Modalidad B Operación Técnica tipo MIES/GAD).
  - `docs/proyectos-fondos/03-Guia-Inscripcion-Portales-y-Cooperacion.docx` (perfil bilingüe español/inglés y hoja de ruta paso a paso para RUOSC/SUIOS, RECID, GlobalGiving, NCAGE/SAM.gov, PADOR/PROSPECT e IEPS) y `docs/proyectos-fondos/README.md`.

## [1.14.0] - 2026-12-28
### Mejorado (Patrones Scrolltide AI Studio + Trazo Documental y Paralaje Compositor)
- Instalada `scrolltide-ai-studio` en `C:\Users\Ronald\Downloads\skills_ia\skills\scrolltide-ai-studio` y aplicados sus patrones de movimiento sin romper estética 2D ni LCP (`index.html`, `css/layout.css`, `js/main.js`):
  - **Trazo documental auto-dibujado en `#proyecto`** (`#timeline-track` + `pathLength="1"`): ruta SVG institucional `2019–2026` con punto viajero (`getPointAtLength`), lectura tabular en tiempo real y resaltado sincronizado de hitos (`.timeline__item.is-active`).
  - **Motor único `requestAnimationFrame` en `setupScrolltideMotionEngine()`**: paralaje suave de profundidad (`translate3d` acotado dentro de `overflow: hidden`) en `.hero__img` y `.campaign-banner-img`, desactivado automáticamente ante `prefers-reduced-motion: reduce`.
  - **Curvas y selectores corregidos**: adoptada curva Scrolltide (`cubic-bezier(0.16, 1, 0.3, 1)`), escalonamiento progresivo `--i` (`65ms`), cifras tabulares (`tabular-nums`) y corrección de selectores de revelación (`.timeline__item`, `.area-card`, `.mv-grid > *`, `.ciiu-grid > *`, `.faq-item`), actualizando caché CDN a `?v=20261228a`.

## [1.13.0] - 2026-12-27
### Agregado y Optimizado (Animaciones Modernas WCAG 2.2 AA)
- Implementadas animaciones nativas en el hilo compositor (`css/base.css`, `css/layout.css`, `index.html`, `js/main.js`) siguiendo **Modern Web Guidance**:
  - Barra superior de progreso de lectura (`.scroll-progress`) con `animation-timeline: scroll(root)`.
  - Entradas suaves al desplazarse (*Scroll-Driven Reveals*) con `animation-timeline: view()` y respaldo progresivo mediante `IntersectionObserver` (`setupScrollRevealAnimations`) sin dejar contenido oculto ante errores o `prefers-reduced-motion`.
  - Transiciones de entrada/salida de `<dialog>` (`@starting-style`, `transition-behavior: allow-discrete`, `overlay` y respaldo `closeAnimatedDialog`).
  - Microinteracciones 2D de tarjetas, subrayado dinámico de navegación (`setupActiveNavHighlight`) y eliminación del reinicio global de `0.01ms` en `css/base.css`, actualizando caché CDN a `?v=20261227d`.

## [1.12.1] - 2026-12-27
### Actualizado
- Reemplazado el código QR de Deuna! por el **QR oficial de Deuna! Negocios creado con el RUC `1591727784001` (`FUNDACION MANITOS QUE AYUDAN`)** extraído de `qrDeunaNegocios.pdf` (`assets/img/qr-deuna-fundacion.png`), manteniendo la acreditación en la cuenta Banco Pichincha `2215471373` de la Representante Legal Carmen Cristina Rivero Reina tanto en el flyer (`assets/img/flyer-qr-payphone-esmeraldas.png`) como en la web (`index.html`), actualizando caché CDN a `?v=20261227c`.

## [1.12.0] - 2026-12-27
### Agregado y Mejorado
- Añadido el código QR oficial de **Deuna! / Banco Pichincha** (`assets/img/qr-deuna-pichincha.png`, Cuenta Transaccional `2215471373` de la Representante Legal Carmen Cristina Rivero Reina) junto al QR de **PayPhone** en versión dual lado a lado dentro del flyer (`assets/img/flyer-qr-payphone-esmeraldas.png`, `1080×1350`).
- Integrados ambos códigos QR en vivo dentro de las tarjetas de pago de `#donar` (`index.html`, `.qr-inline-row` en `css/layout.css`) y actualizado el título descriptivo en `js/data/foundation-data.js` con versionado CDN `?v=20261227b`.

## [1.11.1] - 2026-12-27
### Mejorado
- Rediseñado `assets/img/flyer-qr-payphone-esmeraldas.png` (`1080×1350 px`) aumentando entre un 25 % y un 48 % el tamaño tipográfico de todos los textos (títulos, botones, cuentas `2215471373` / `3001704037` a `34 px`, WhatsApp y RUC), reforzando el contraste del encabezado y manteniendo intacto el código QR de PayPhone.

## [1.11.0] - 2026-12-27
### Agregado y Verificado
- Diseñado y renderizado el **Flyer oficial QR PayPhone (`assets/img/flyer-qr-payphone-esmeraldas.png`, 1080×1350 px)** integrando el código QR real intacto (`assets/img/qr-payphone-donaciones.png`), el logotipo oficial de la Fundación (`assets/img/logo-fundacion.jpg`), el logotipo vectorial oficial de PayPhone (`assets/img/logo-payphone-oficial.svg`), métodos aceptados y las cuentas verificadas de Banco Pichincha (`2215471373`) y BanEcuador (`3001704037`).
- Integrado en `ESMERALDAS_CAMPAIGN.posters` (`js/data/foundation-data.js`) y añadido botón directo de descarga en `#campana-esmeraldas` (`index.html`), actualizando el versionado CDN a `?v=20261227a`.

## [1.10.0] - 2026-12-26
### Agregado y Verificado
- Incorporado el **video oficial en vivo de la Representante Legal** (`assets/video/mensaje-esmeraldas-presidenta.mp4`, 55 s, 528×944, 6.54 MB) en `#campana-esmeraldas` (`index.html` y `.campaign-video-showcase` en `css/layout.css`) con póster oficial, botones directos de donación/WhatsApp y descarga para difusión ciudadana en redes.
- Actualizado el versionado CDN a `?v=20261226h`.

## [1.9.1] - 2026-12-26
### Mejorado
- Añadida guía rápida preventiva dentro del modal de PayPhone Cajita Web (`js/main.js`) para evitar rechazos por código de país (`+593` vs código extranjero), tipo de documento (`Pasaporte` para exterior) y activación bancaria de débito/compras internacionales, actualizando caché a `?v=20261226g`.

## [1.9.0] - 2026-12-26
### Agregado y Estandarizado (LOPDP / ISO 9001)
- Incorporada la **Cuenta Transaccional Banco Pichincha `2215471373`** a nombre de la Presidenta Nacional y Representante Legal vigente (`Carmen Cristina Rivero Reina`, según `Oficio MIES-CZ-2-2024-1145-OF`) como canal alterno autorizado de transferencia y respaldo ante contingencias bancarias de BanEcuador, en `js/config/payments.config.js`, `js/main.js` y `index.html` (`#campana-esmeraldas` y `#donar`).
- Protegidos los datos personales sensibles conforme a **ISO/IEC 27001 y LOPDP Ecuador**: sin publicación de imagen ni número completo de cédula personal en HTML plano; entrega verificada bajo solicitud por WhatsApp oficial `+593 98 528 8465` y trazabilidad contable hacia el RUC `1591727784001`.
- Registrado el `ADR-009` en `.agents/memory/DECISIONS.md` y actualizado el versionado CDN a `?v=20261226f`.

## [1.8.0] - 2026-12-26
### Agregado y Verificado
- Incorporada la guía visible paso a paso en `#donar` (`.donation-guides-grid` en `index.html` y `css/layout.css`) explicando cómo habilitar tarjetas de crédito y débito nacionales o internacionales (compras por internet, permisos internacionales y 3D Secure) y cómo realizar transferencias bancarias nacionales (BanEcuador `3001704037`) o solicitar asistencia oficial para transferencias internacionales.
- Confirmada en vivo en PayPhone Business la persistencia definitiva (visto verde ✔ sin reverso después de ~1 hora) de la transacción `95252297` (`VENTAS WEB`) mediante Cajita v2.0 + Worker `/api/confirm` + `respuesta-pago.html`.

## [1.7.2] - 2026-12-26
### Mejorado y Auditado
- Añadidos `service: 0`, `tip: 0`, `timeZone: -5` y límite seguro de 100 caracteres en `reference` al payload de `PPaymentButtonBox` según especificación oficial Cajita de Pagos `v2.0`.
- Implementada lectura insensible a mayúsculas/minúsculas en `extractPayphoneReturnParams` (`js/services/payment-gateways.js`) y actualizado el versionado CDN a `?v=20261226d`.

## [1.7.1] - 2026-12-26
### Corregido y Verificado en Producción
- Añadido versionado de caché (`?v=20261226c`) en los enlaces CSS y módulos JavaScript de `index.html`, `respuesta-pago.html`, `js/main.js` y `js/respuesta-pago.js` para invalidar de inmediato la caché de borde en Cloudflare CDN y evitar mezclas con archivos `v1.1` previos.

## [1.7.0] - 2026-12-26
### Corregido y Actualizado (Cajita de Pagos PayPhone v2.0)
- Diagnosticada la causa raíz de los reversos automáticos a los 5–12 minutos en `VENTAS WEB` (`95249140`, `95248889`, `95247988`, `95246537`): la `Url de respuesta` terminada en `#donar` dejaba `?id=...&clientTransactionId=...` dentro de `window.location.hash` en vez de `window.location.search`, además del uso previo del script `v1.1` y de `/api/button/V2/Confirm`.
- Actualizado el SDK oficial de **PayPhone Cajita de Pagos** en `js/main.js` a **`v2.0`** (`box/v2.0/payphone-payment-box.css` y `box/v2.0/payphone-payment-box.js` con `type="module"`) y agregada la etiqueta `<meta name="referrer" content="origin-when-cross-origin">` en `index.html` y `respuesta-pago.html`.
- Implementado `extractPayphoneReturnParams` en `js/services/payment-gateways.js` y escucha de `hashchange` en `js/main.js` para procesar retornos tanto por query (`?id=...`) como por hash (`#donar?id=...`).
- Creadas `respuesta-pago.html` y `js/respuesta-pago.js` como página dedicada limpia (sin `#`) para configurar en `Url de respuesta` (`https://www.manitosqueayudan.org.ec/respuesta-pago.html`).
- Actualizado `workers/payphone-confirm-worker.js` para consumir primero el endpoint oficial de Cajita de Pagos (`https://paymentbox.payphonetodoesposible.com/api/confirm`) con respaldo automático a `button/V2/Confirm`.

## [1.6.0] - 2026-12-26
### Agregado y Verificado
- Incorporado el bloque explicativo de emergencia real en Esmeraldas (`¿Qué pasó en Esmeraldas y por qué tu ayuda es urgente?`) y el detalle de cantones y comunidades afectadas (Esmeraldas capital, Atacames, Muisne, Rioverde, Quinindé y Eloy Alfaro) respaldado en reportes oficiales de Gestión de Riesgos.
- Añadido eslogan destacado de campaña (`“Esmeraldas Nos Necesita: Juntos devolvemos agua segura, alimento y abrigo a quienes el agua les quitó todo.”`) y collage visual interactivo de 6 piezas (`assets/img/campana-esmeraldas-calles-inundadas.jpg`, `campana-esmeraldas-albergue-solidario.jpg`, banner, kits y fotografía documental real en Esmeraldas) en grilla simétrica `3×3` ampliable en visor accesible.
- Corregido el desbordamiento horizontal de `11px` en vista móvil (`375px`) en `.president-layout` y verificado `0` desbordamiento en escritorio y móvil mediante Playwright.

## [1.5.0] - 2026-12-26
### Agregado, Optimizado y Verificado
- Incorporadas 3 ilustraciones editoriales de campaña (`assets/img/campana-esmeraldas-banner.jpg`, `campana-esmeraldas-alimentos-kit.jpg`, `campana-esmeraldas-aseo-abrigo.jpg`) claramente identificadas como material ilustrativo de campaña, junto a narrativa humanitaria y bloque de 3 pasos en `#campana-esmeraldas`.
- Eliminadas todas las referencias de monto fijo de `$1 USD` en botones, portada, campaña y preguntas frecuentes, dejando el aporte voluntario 100% abierto en USD; además `Link Directo de Donación PayPhone` ahora abre directamente el formulario oficial de monto abierto (`AmountEdit`) incluso sin escribir cantidad previa.
- Actualizada la skill `humanitarian-campaign-ux` en `C:\Users\Ronald\Downloads\skills_ia\skills\humanitarian-campaign-ux\SKILL.md` con directrices visuales y de transparencia ISO.
- Verificados en navegador real (Playwright): carga limpia de las 29 imágenes visibles, cero desbordamiento en escritorio y móvil (`375px`), Cajita Web de PayPhone renderizando formulario real, y Link Directo abriendo `Check out - PayPhone` a nombre de `Fundacion Manitos Que Ayudan`.

## [1.4.0] - 2026-12-26
### Agregado y Actualizado
- Incorporada la sección de campaña humanitaria **"Esmeraldas Nos Necesita"** (`#campana-esmeraldas`) con los 3 afiches oficiales (`assets/img/campana-esmeraldas-*.jpg`), desglose tangible de alimentos y artículos de primera necesidad, botón directo de donación desde `$1.00 USD` en PayPhone, copia en un clic de la Cuenta Corriente oficial **BanEcuador `3001704037`**, coordinación y compartición por WhatsApp (`+593985288465`) y preguntas frecuentes de transparencia.
- Deshabilitado temporalmente el botón de **Nuvei Ecuador** en `js/config/payments.config.js`, `js/services/payment-gateways.js`, `index.html` y `js/main.js`, dejando activos **PayPhone** y **BanEcuador**.
- Creada la skill local `humanitarian-campaign-ux` en `C:\Users\Ronald\Downloads\skills_ia\skills\humanitarian-campaign-ux\SKILL.md`.

## [1.3.2] - 2026-12-26
### Configurado
- Conectada la URL de producción del Cloudflare Worker (`https://young-lake-d61a.ronaldruales.workers.dev`) en `confirmEndpoint` dentro de `js/config/payments.config.js` para confirmar automáticamente los pagos de **PayPhone Cajita Web** (`V2/Confirm`).

## [1.3.1] - 2026-12-26
### Agregado
- Añadido `workers/payphone-confirm-worker.js` para ejecutar la confirmación obligatoria `POST api/button/V2/Confirm` de PayPhone Cajita Web desde Cloudflare Workers sin exponer secretos en GitHub (ISO/IEC 27001).
- Implementado `confirmPayphoneTransaction` en `js/services/payment-gateways.js` y consumo automático en `js/main.js` al recibir `?id=...&clientTransactionId=...` en la URL de retorno `#donar`, mostrando únicamente el estado real devuelto por PayPhone.

## [1.3.0] - 2026-12-16
### Actualizado (SEO Nacional y Datos Estructurados)
- Actualizadas las etiquetas `<head>` de `index.html` con enfoque nacional en Ecuador: `<title>`, `<meta name="description">`, `<meta name="keywords">`, `<link rel="canonical">`, Open Graph (`og:*` con `es_EC` e imagen real `assets/img/galeria-08-jornada-maqueta-centro-dia.jpg`) y tarjetas de Twitter.
- Actualizado el esquema JSON-LD (`@type: "NGO"`) incorporando `url`, `logo`, `image` y `areaServed` para todo Ecuador junto a los datos legales verificados (RUC SRI `1591727784001`, MIES, domicilios y Representante Legal).
- Optimizados los encabezados (`<h1>`, `<h2>`) y textos visibles en español con palabras clave nacionales naturales sin alterar ni simular datos.

## [1.2.1] - 2026-12-15
### Configurado
- Integrado el enlace directo oficial de cobro **PayPhone** (`https://ppls.me/a06js4HRicPmoVQQEA964Q`) en `js/config/payments.config.js`, dejando activas ambas opciones de PayPhone (Cajita Web + Link Directo). Solo queda pendiente configurar **Nuvei Ecuador**.

## [1.2.0] - 2026-12-15
### Actualizado y Configurado
- Activada la **Cajita Web de PayPhone** con el `StoreId` completo `e0434985-57e5-4ff2-aace-61ec6ee7a6e6` y `Token` Web del RUC `1591727784001` en `js/config/payments.config.js`.
- Eliminados los montos sugeridos predefinidos (`presetAmountsUsd: []`) y el valor inicial prellenado para que cada donante ingrese libremente la cantidad en USD (`$`).
- Actualizado el teléfono oficial a `+593985288465` (`0985288465`) e incorporado el botón accesible 2D de WhatsApp hacia `https://wa.me/593985288465` en encabezado, portada, pie de página y diálogo de contacto.
- Actualizada la vista pública de representación legal dejando únicamente a la Presidenta Nacional y Representante Legal (`Carmen Cristina Rivero Reina`).

## [1.1.0] - 2026-12-15
### Agregado y Actualizado
- Confirmada la publicación en vivo de GitHub Pages en `https://ronaldruales.github.io/fundacion_manitos/` (`HTTP 200`).
- Integrado el `Token` público de la aplicación Web de **PayPhone Developers** vinculado al RUC `1591727784001` en `js/config/payments.config.js`.
- Implementados dos botones azules 2D independientes para **PayPhone** en `index.html`, `js/services/payment-gateways.js` y `js/main.js`: **Botón de Donación PayPhone (Cajita Web `PPaymentButtonBox` v1.1)** y **Link Directo de Donación PayPhone**, además del lector de retorno (`id` y `clientTransactionId`) y configurador en sesión de `StoreId` completo.

## [1.0.2] - 2026-12-15
### Sincronizado
- Confirmada la vinculación y autenticación automática de la rama `main` con `https://github.com/RonaldRuales/fundacion_manitos.git` (commit base `ac71555`).
- Actualizado el registro de tareas en `.agents/memory/PROJECT_MEMORY.md`.

## [1.0.1] - 2026-12-15
### Corregido y Estandarizado
- Estandarización integral de textos visibles, documentación, memoria e historial exclusivamente al idioma español.
- Incorporación de `.gitignore` para excluir archivos de entorno y llaves privadas (ISO/IEC 27001).
- Registro de la regla obligatoria `05-idioma-espanol-y-github.md` y enlace del repositorio oficial `https://github.com/RonaldRuales/fundacion_manitos`.

## [1.0.0] - 2026-12-15
### Agregado
- Estructura inicial del proyecto `fundacion-manitos-que-ayudan` con arquitectura modular HTML5/CSS/JavaScript.
- Carga verificada de las 12 imágenes reales de la Fundación (`assets/img/`) con dimensiones exactas para evitar saltos visuales.
- Bóveda documental oficial (`docs/pdf/`) con los 3 documentos PDF verificados del MIES y SRI.
- Botones azules 2D (`#0057B8`) de donación en dólares estadounidenses (USD) preparados para **PayPhone** y **Nuvei Ecuador**, más configurador de enlaces seguros en sesión.
- Memoria persistente del proyecto (`.agents/memory/PROJECT_MEMORY.md`), decisiones de arquitectura (`.agents/memory/DECISIONS.md`), matriz de cumplimiento ISO (`docs/iso-compliance-matrix.md`) y guía de pasarelas (`docs/payphone-nuvei-guide.md`).
- Servidor de pruebas local seguro en PowerShell (`scripts/serve-local.ps1`).
