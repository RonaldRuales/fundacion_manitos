import { PAYMENTS_CONFIG } from "../config/payments.config.js";
import { FOUNDATION_INFO } from "../data/foundation-data.js";

/**
 * Normaliza y valida un monto de donación en dólares estadounidenses (USD).
 * @param {number|string} rawAmount
 * @returns {{ valid: boolean, amount: number, amountCents: number, error?: string }}
 */
export function validateDonationAmount(rawAmount) {
  const parsed = Number(rawAmount);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return {
      valid: false,
      amount: 0,
      amountCents: 0,
      error: "Ingresa un monto válido igual o superior a $1.00 USD."
    };
  }
  const rounded = Math.round(parsed * 100) / 100;
  return {
    valid: true,
    amount: rounded,
    amountCents: Math.round(rounded * 100)
  };
}

/**
 * Valida que una URL de pasarela use HTTPS seguro antes de redirigir.
 * @param {string} url
 * @returns {boolean}
 */
export function isSafeHttpsUrl(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Genera un identificador único de trazabilidad para la transacción sin exponer PII.
 * @param {string} prefix
 * @returns {string}
 */
export function createClientTransactionId(prefix) {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${prefix}-${ts}-${rand}`;
}

/**
 * Evalúa el estado real de configuración de cada pasarela (sin simular credenciales).
 */
export function getGatewayCapabilities(overrides = {}) {
  const payphoneLink = overrides.payphoneLink || PAYMENTS_CONFIG.payphone.paymentLinkUrl;
  const nuveiLink = overrides.nuveiLink || PAYMENTS_CONFIG.nuvei.linkToPayUrl;
  const ppCajita = PAYMENTS_CONFIG.payphone.cajita;
  const nvCheckout = PAYMENTS_CONFIG.nuvei.checkout;

  const payphoneReady =
    isSafeHttpsUrl(payphoneLink) ||
    Boolean(ppCajita.storeId && ppCajita.publicToken);

  const nuveiReady =
    isSafeHttpsUrl(nuveiLink) ||
    Boolean(nvCheckout.appCode && isSafeHttpsUrl(nvCheckout.sessionEndpoint));

  return {
    payphone: {
      ready: payphoneReady,
      mode: isSafeHttpsUrl(payphoneLink)
        ? "link"
        : ppCajita.storeId && ppCajita.publicToken
          ? "cajita"
          : "unconfigured",
      missingFields: [
        "Enlace directo de cobro PayPhone (https://...)",
        "o Identificador de Tienda (StoreID) y Token público de Cajita de Pagos PayPhone"
      ]
    },
    nuvei: {
      ready: nuveiReady,
      mode: isSafeHttpsUrl(nuveiLink)
        ? "link"
        : nvCheckout.appCode && isSafeHttpsUrl(nvCheckout.sessionEndpoint)
          ? "checkout"
          : "unconfigured",
      missingFields: [
        "Enlace de pago directo HTTPS generado desde el portal Nuvei Ecuador",
        "o Código de Aplicación (App Code) más servidor seguro para firmar el token (la llave privada nunca se expone en el navegador)"
      ]
    }
  };
}

/**
 * Prepara la ejecución real para PayPhone o Nuvei.
 * Nunca simula una transacción aprobada si faltan credenciales reales.
 */
export function prepareGatewayDonation({ gateway, amount, purpose, overrides = {} }) {
  const amountCheck = validateDonationAmount(amount);
  if (!amountCheck.valid) {
    return { status: "INVALID_AMOUNT", message: amountCheck.error };
  }

  const caps = getGatewayCapabilities(overrides);

  if (gateway === "payphone") {
    const directUrl = overrides.payphoneLink || PAYMENTS_CONFIG.payphone.paymentLinkUrl;
    if (isSafeHttpsUrl(directUrl)) {
      return {
        status: "REDIRECT_READY",
        gatewayName: "PayPhone",
        url: directUrl.trim(),
        amount: amountCheck.amount,
        purpose
      };
    }

    const { storeId, publicToken, referencePrefix } = PAYMENTS_CONFIG.payphone.cajita;
    if (storeId && publicToken) {
      return {
        status: "SDK_PAYLOAD_READY",
        gatewayName: "PayPhone Cajita de Pagos",
        payload: {
          token: publicToken,
          storeId,
          amount: amountCheck.amountCents,
          amountWithoutTax: amountCheck.amountCents,
          currency: PAYMENTS_CONFIG.currency,
          clientTransactionId: createClientTransactionId(referencePrefix || "MQA-PP"),
          reference: purpose
        }
      };
    }

    return {
      status: "CONFIGURATION_REQUIRED",
      gatewayName: "PayPhone Ecuador",
      missingFields: caps.payphone.missingFields,
      amount: amountCheck.amount,
      purpose,
      directContact: FOUNDATION_INFO.contact
    };
  }

  if (gateway === "nuvei") {
    const directUrl = overrides.nuveiLink || PAYMENTS_CONFIG.nuvei.linkToPayUrl;
    if (isSafeHttpsUrl(directUrl)) {
      return {
        status: "REDIRECT_READY",
        gatewayName: "Nuvei",
        url: directUrl.trim(),
        amount: amountCheck.amount,
        purpose
      };
    }

    const { appCode, sessionEndpoint, environment } = PAYMENTS_CONFIG.nuvei.checkout;
    if (appCode && isSafeHttpsUrl(sessionEndpoint)) {
      return {
        status: "BACKEND_SESSION_READY",
        gatewayName: "Nuvei Checkout",
        endpoint: sessionEndpoint,
        payload: {
          appCode,
          environment,
          amount: amountCheck.amount,
          currency: PAYMENTS_CONFIG.currency,
          orderDescription: purpose,
          reference: createClientTransactionId("MQA-NV")
        }
      };
    }

    return {
      status: "CONFIGURATION_REQUIRED",
      gatewayName: "Nuvei Ecuador",
      missingFields: caps.nuvei.missingFields,
      amount: amountCheck.amount,
      purpose,
      directContact: FOUNDATION_INFO.contact
    };
  }

  return {
    status: "UNSUPPORTED_GATEWAY",
    message: "Pasarela de pago no reconocida."
  };
}
