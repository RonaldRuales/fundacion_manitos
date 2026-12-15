# Guía de Activación Real: PayPhone y Nuvei Ecuador

Los **botones azules 2D** del portal ya están implementados en `index.html`, `css/layout.css` y `js/services/payment-gateways.js`. Para activar cobros reales sin simulaciones, selecciona una de las modalidades para cada pasarela y envíanos los datos correspondientes:

## 1. PayPhone Ecuador (Cuenta Activa)

### Modalidad A — Enlace de Pago Directo (Sin servidor intermedio, activación en minutos)
1. Ingresa a tu cuenta comercial de **PayPhone** (PayPhone Business / App Comercios).
2. Genera o copia el **Enlace de Pago / Botón de Cobro** de la Fundación (ejemplo: `https://payp.page.link/...`).
3. **Qué debes enviarnos:** esa dirección URL completa (`https://...`) para colocarla en `js/config/payments.config.js` (`payphone.paymentLinkUrl`).

### Modalidad B — Cajita de Pagos PayPhone (Embebida dentro de la página)
1. Ingresa al portal **PayPhone Developers** (`docs.payphone.app` / panel de desarrolladores) con la cuenta de la Fundación.
2. Crea una nueva **Aplicación de tipo Web** e indica el dominio público donde se publicará la página.
3. **Qué debes enviarnos:**
   - **Identificador de Tienda (`StoreID`)** asignado por PayPhone.
   - **Token público** de la aplicación web.
   - **Confirmación de IVA:** indicar si las donaciones se facturan con **0% IVA** (exentas/sin fines de lucro) o tarifa aplicable, para enviar los montos exactos.
   - **URL final de confirmación:** dirección web pública donde retornará el donante tras pagar.

---

## 2. Nuvei Ecuador / antes Paymentez (Cuenta Activa)

### Modalidad A — Enlace de Pago Directo (Sin servidor intermedio, activación en minutos)
1. Ingresa al panel administrativo de **Nuvei Ecuador**.
2. Crea un enlace de cobro (**Enlace de Pago / Link to Pay**) de tipo abierto o por monto definido para donaciones de la Fundación.
3. **Qué debes enviarnos:** la dirección URL completa (`https://...`) para colocarla en `js/config/payments.config.js` (`nuvei.linkToPayUrl`).

### Modalidad B — Pasarela Integrada Nuvei en Ventana Emergente (Con verificación 3DS y notificaciones automáticas)
- **Regla de Seguridad ISO/IEC 27001:** La llave secreta (`App Key`) **nunca** debe colocarse en el navegador (`index.html` o archivos `js/` públicos). Debe guardarse únicamente en variables de entorno de un servidor seguro o función en la nube para generar la firma temporal (`auth_token`).
- **Qué debes enviarnos o preparar:**
  1. **Código de Aplicación (`App Code`)** de producción (o pruebas) entregado por Nuvei.
  2. **Llave Secreta (`App Key`)**: solo se configurará en el servidor seguro (nunca en código público de GitHub).
  3. **Alojamiento con servidor o función en la nube** (por ejemplo: Cloudflare Workers, Vercel, Node.js o PHP en cPanel) para firmar las sesiones y recibir los avisos de confirmación (*webhooks*).
  4. **Confirmación tributaria del RUC `1591727784001`:** confirmar si las donaciones llevan base imponible exenta / 0% IVA para enviar los campos tributarios exigidos por Nuvei Ecuador.
