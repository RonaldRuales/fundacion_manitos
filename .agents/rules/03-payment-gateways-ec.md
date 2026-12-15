---
description: Estándares de integración para pasarelas de pago en Ecuador (PayPhone y Nuvei) y botones azules 2D de donación.
---

# Regla 03: Pasarelas de Pago Ecuador (PayPhone y Nuvei)

1. **Botones Azules 2D de Donación**:
   - Proveer componentes reutilizables en estilo azul 2D plano de alto contraste para **PayPhone** y **Nuvei**.
   - Permitir seleccionar monto sugerido o monto libre en USD (`$`), con propósito de aporte claro.
2. **Integración Real y Segura (Sin simulaciones)**:
   - **PayPhone**: Soportar enlace directo de comercio (`paymentLink`) o **Cajita de Pagos** (`StoreID` + `Token` público de aplicación web + `amount` en centavos + `clientTransactionId` único).
   - **Nuvei (antes Paymentez Ecuador)**: Soportar **Link to Pay** directo o **Checkout SDK** (`App Code` + generación de `auth_token` en backend con `App Key` — nunca exponer `App Key` en el navegador) + desglose tributario Ecuador (entidades sin fines de lucro/exoneración o tarifa vigente aplicable).
   - Si alguna credencial o enlace comercial aún no está configurado en `payments.config.js`, mostrar estado transparente ("Pendiente de activar credenciales") con guía de requisitos y canales oficiales verificados de contacto directo (`+593985288465` / `manitosayudan-01@hotmail.com`), jamás simular un cobro exitoso.
