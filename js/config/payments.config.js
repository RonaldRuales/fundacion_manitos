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
    merchantStatus:
      "Token Web vinculado al RUC 1591727784001 activo — pendiente StoreId completo y enlace directo de cobro",
    /**
     * Opción A (Más rápida, 0 backend): Enlace directo de cobro / botón PayPhone del comercio.
     * Ejemplo esperado: "https://payp.page.link/..." o URL oficial de cobro PayPhone Business.
     */
    paymentLinkUrl: "",
    /**
     * Opción B (Cajita de Pagos PayPhone v1.1 embebida en la web):
     * Requiere StoreID completo (UUID) y Token público de la app web en PayPhone Developers.
     */
    cajita: {
      storeId: "", // Pendiente recibir el UUID completo (en captura se vio parcial: e0434985-57e5-4...)
      publicToken:
        "uh5Cv6rE4eaPkx2nh-OYSzJz92xGBH9P7jsXDZuoicNcoGtmdigbfvKI-LWvVVAXpuUimIqdG7pZqv0GYuCCNyw1YkVEeLKEorWV_3tef2VLv2QN9VTDoLjp7DfPl7YMVltcQJpU5Jol_L1mNZrYIPjp7z3YkDHy7fZ6Qg8Ph-N-G-gS3OG6YO2IVyijgPQ-oQw8BaWPEgo_E4hNjuYFsL97OhPpDgsiDytvCkDd_UspIHFLLckoK-cse8I9V2-7RstxnTVU5R7R3v6I2eYd4dynd4PFXbny4p6V2BSpd5B7EnKF-do7zOTbX1amw4D_q9UnDw",
      referencePrefix: "MQA-PP",
      confirmEndpoint: "" // Opcional: endpoint backend seguro para POST api/button/V2/Confirm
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
