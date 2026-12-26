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
  presetAmountsUsd: [],
  purposes: [
    "Campaña Humanitaria: Esmeraldas Nos Necesita (Inundaciones)",
    "Proyecto Centro del Día \"Manitos que Ayudan\"",
    "Apoyo a Guerreros con Enfermedades Catastróficas y Discapacidad",
    "Canastas de Víveres y Asistencia Social",
    "Programa Socio Solidario (Aporte General)"
  ],
  bankTransfer: {
    bankName: "BanEcuador",
    accountType: "Cuenta corriente",
    accountNumber: "3001704037",
    accountHolder: "Fundación Manitos Que Ayudan",
    ruc: "1591727784001"
  },
  secondaryBankTransfer: {
    bankName: "Banco Pichincha",
    accountType: "Cuenta Transaccional",
    accountNumber: "2215471373",
    accountHolder: "Carmen Cristina Rivero Reina",
    legalRole:
      "Presidenta Nacional y Representante Legal vigente (Oficio Nro. MIES-CZ-2-2024-1145-OF · 2024–2029)",
    justification:
      "Cuenta alterna autorizada de la Representante Legal para facilitar transferencias rápidas desde Banco Pichincha y respaldar contingencias bancarias, con reporte contable obligatorio al RUC 1591727784001."
  },
  payphone: {
    displayName: "PayPhone Ecuador",
    merchantStatus:
      "Cajita Web y Link Directo PayPhone configurados (RUC 1591727784001 · Tienda Fundacion Manitos Que Ayudan)",
    /**
     * Opción A (Más rápida, 0 backend): Enlace directo de cobro / botón PayPhone del comercio.
     */
    paymentLinkUrl: "https://ppls.me/a06js4HRicPmoVQQEA964Q",
    /**
     * Opción B (Cajita de Pagos PayPhone v2.0 embebida en la web):
     * StoreID completo y Token público de la app web en PayPhone Developers.
     */
    cajita: {
      storeId: "e0434985-57e5-4ff2-aace-61ec6ee7a6e6",
      publicToken:
        "uh5Cv6rE4eaPkx2nh-OYSzJz92xGBH9P7jsXDZuoicNcoGtmdigbfvKI-LWvVVAXpuUimIqdG7pZqv0GYuCCNyw1YkVEeLKEorWV_3tef2VLv2QN9VTDoLjp7DfPl7YMVltcQJpU5Jol_L1mNZrYIPjp7z3YkDHy7fZ6Qg8Ph-N-G-gS3OG6YO2IVyijgPQ-oQw8BaWPEgo_E4hNjuYFsL97OhPpDgsiDytvCkDd_UspIHFLLckoK-cse8I9V2-7RstxnTVU5R7R3v6I2eYd4dynd4PFXbny4p6V2BSpd5B7EnKF-do7zOTbX1amw4D_q9UnDw",
      referencePrefix: "MQA-PP",
      confirmEndpoint: "https://young-lake-d61a.ronaldruales.workers.dev"
    }
  },
  nuvei: {
    enabled: false,
    displayName: "Nuvei Ecuador (antes Paymentez)",
    merchantStatus:
      "Deshabilitado temporalmente — canal digital activo actual: PayPhone Ecuador y BanEcuador",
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
