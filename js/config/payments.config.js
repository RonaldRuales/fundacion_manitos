/**
 * Configuración de Pasarelas de Pago Activas en Ecuador: PayPhone y Nuvei.
 *
 * REGLA ISO 27001 / INTEGRIDAD:
 *  - NO colocar secretos privados (como Nuvei App Key o tokens privados de servidor)
 *    directamente en archivos públicos de navegador si usan firma backend.
 *  - NO colocar enlaces falsos o simulados.
 *  - Rellenar únicamente con los enlaces o credenciales públicas reales provistas
 *    por la Fundación.
 */

export const PAYMENTS_CONFIG = {
  currency: "USD",
  presetAmountsUsd: [5, 10, 25, 50, 100],
  purposes: [
    "Proyecto Centro del Día \"Manitos que Ayudan\"",
    "Apoyo a Guerreros con Enfermedades Catastróficas y Discapacidad",
    "Canastas de Víveres y Asistencia Social",
    "Programa Socio Solidario (Aporte General)"
  ],
  payphone: {
    displayName: "PayPhone Ecuador",
    merchantStatus: "Cuenta comercial activa — pendiente de enlace o credenciales web",
    /**
     * Opción A (Más rápida, 0 backend): Enlace directo de cobro / botón PayPhone del comercio.
     * Ejemplo esperado: "https://payp.page.link/..." o URL oficial de cobro PayPhone.
     */
    paymentLinkUrl: "",
    /**
     * Opción B (Cajita de Pagos PayPhone embebida en la web):
     * Requiere StoreID y Token público de la app web generada en PayPhone Developers.
     */
    cajita: {
      storeId: "",
      publicToken: "",
      referencePrefix: "MQA-PP"
    }
  },
  nuvei: {
    displayName: "Nuvei Ecuador (antes Paymentez)",
    merchantStatus: "Cuenta comercial activa — pendiente de Link to Pay o endpoint backend",
    /**
     * Opción A (Más rápida, 0 backend): Link to Pay generado en el panel Nuvei Ecuador.
     */
    linkToPayUrl: "",
    /**
     * Opción B (Checkout SDK Nuvei):
     * El App Code es identificador de aplicación, pero el auth_token DEBE generarse
     * en un endpoint backend seguro usando la App Key privada (nunca en el navegador).
     */
    checkout: {
      appCode: "",
      environment: "prod", // "stg" | "prod"
      sessionEndpoint: "" // Ej: "https://api.tudominio.org/api/nuvei/session"
    }
  }
};
