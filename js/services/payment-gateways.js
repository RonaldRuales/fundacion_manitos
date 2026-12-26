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
  const effectiveStoreId = (overrides.payphoneStoreId || ppCajita.storeId || "").trim();
  const effectiveToken = (ppCajita.publicToken || "").trim();
  const nvCheckout = PAYMENTS_CONFIG.nuvei.checkout;

  const payphoneLinkReady = isSafeHttpsUrl(payphoneLink);
  const payphoneCajitaReady = Boolean(effectiveStoreId && effectiveToken);
  const payphoneReady = payphoneLinkReady || payphoneCajitaReady;

  const payphoneMissingLink = [
    "Enlace directo de cobro HTTPS generado en PayPhone Business (https://...)"
  ];
  const payphoneMissingCajita = [];
  if (!effectiveStoreId) {
    payphoneMissingCajita.push(
      "Identificador completo de tienda (StoreId UUID copiado con el botón de portapapeles en PayPhone Developers)"
    );
  }
  if (!effectiveToken) {
    payphoneMissingCajita.push("Token público de la aplicación Web en PayPhone Developers");
  }

  const nuveiEnabled = PAYMENTS_CONFIG.nuvei.enabled !== false;
  const nuveiReady =
    nuveiEnabled &&
    (isSafeHttpsUrl(nuveiLink) ||
      Boolean(nvCheckout.appCode && isSafeHttpsUrl(nvCheckout.sessionEndpoint)));

  return {
    payphone: {
      ready: payphoneReady,
      linkReady: payphoneLinkReady,
      cajitaReady: payphoneCajitaReady,
      tokenConfigured: Boolean(effectiveToken),
      mode:
        payphoneLinkReady && payphoneCajitaReady
          ? "dual"
          : payphoneCajitaReady
            ? "cajita"
            : payphoneLinkReady
              ? "link"
              : "unconfigured",
      missingFields: [...payphoneMissingCajita, ...payphoneMissingLink],
      missingLinkFields: payphoneMissingLink,
      missingCajitaFields: payphoneMissingCajita
    },
    nuvei: {
      enabled: nuveiEnabled,
      ready: nuveiReady,
      mode: !nuveiEnabled
        ? "disabled"
        : isSafeHttpsUrl(nuveiLink)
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
export function prepareGatewayDonation({
  gateway,
  mode = "auto",
  amount,
  purpose,
  overrides = {}
}) {
  const caps = getGatewayCapabilities(overrides);

  if (gateway === "payphone" && mode === "link") {
    const directUrl = overrides.payphoneLink || PAYMENTS_CONFIG.payphone.paymentLinkUrl;
    const parsedAmount = Number(amount);
    const validOptionalAmount =
      Number.isFinite(parsedAmount) && parsedAmount > 0
        ? Math.round(parsedAmount * 100) / 100
        : null;

    return isSafeHttpsUrl(directUrl)
      ? {
          status: "REDIRECT_READY",
          gatewayName: "PayPhone (Enlace Directo)",
          url: directUrl.trim(),
          amount: validOptionalAmount,
          purpose
        }
      : {
          status: "CONFIGURATION_REQUIRED",
          gatewayName: "PayPhone — Link Directo de Donación",
          missingFields: caps.payphone.missingLinkFields,
          amount: validOptionalAmount || 0,
          purpose,
          directContact: FOUNDATION_INFO.contact
        };
  }

  const amountCheck = validateDonationAmount(amount);
  if (!amountCheck.valid) {
    return { status: "INVALID_AMOUNT", message: amountCheck.error };
  }

  if (gateway === "payphone") {
    const directUrl = overrides.payphoneLink || PAYMENTS_CONFIG.payphone.paymentLinkUrl;
    const { storeId, publicToken, referencePrefix, confirmEndpoint } =
      PAYMENTS_CONFIG.payphone.cajita;
    const effectiveStoreId = (overrides.payphoneStoreId || storeId || "").trim();

    const buildCajitaReady = () => ({
      status: "SDK_PAYLOAD_READY",
      gatewayName: "PayPhone Cajita de Pagos",
      confirmEndpoint: confirmEndpoint || "",
      payload: {
        token: publicToken,
        storeId: effectiveStoreId,
        amount: amountCheck.amountCents,
        amountWithoutTax: amountCheck.amountCents,
        amountWithTax: 0,
        tax: 0,
        service: 0,
        tip: 0,
        currency: PAYMENTS_CONFIG.currency,
        clientTransactionId: createClientTransactionId(referencePrefix || "MQA-PP"),
        reference: String(purpose || "Donacion Fundacion Manitos Que Ayudan").slice(0, 100),
        lang: "es",
        defaultMethod: "card",
        timeZone: -5
      }
    });

    const buildLinkReady = () => ({
      status: "REDIRECT_READY",
      gatewayName: "PayPhone (Enlace Directo)",
      url: directUrl.trim(),
      amount: amountCheck.amount,
      purpose
    });

    if (mode === "cajita") {
      return effectiveStoreId && publicToken
        ? buildCajitaReady()
        : {
            status: "CONFIGURATION_REQUIRED",
            gatewayName: "PayPhone — Cajita de Pagos",
            missingFields: caps.payphone.missingCajitaFields,
            amount: amountCheck.amount,
            purpose,
            directContact: FOUNDATION_INFO.contact
          };
    }

    if (effectiveStoreId && publicToken) return buildCajitaReady();
    if (isSafeHttpsUrl(directUrl)) return buildLinkReady();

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
    if (!caps.nuvei.enabled) {
      return {
        status: "DISABLED",
        gatewayName: "Nuvei Ecuador",
        message:
          "El botón de Nuvei está temporalmente deshabilitado. Puedes realizar tu aporte ahora mismo mediante PayPhone o transferencia oficial a BanEcuador."
      };
    }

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

/**
 * Extrae `id` y `clientTransactionId` tanto desde `window.location.search` (?id=...)
 * como desde un fragmento con query (`#donar?id=...`), escenario típico cuando la URL
 * de respuesta configurada en PayPhone incluye `#donar`.
 * @param {string} search
 * @param {string} hash
 * @returns {{ id: string, clientTransactionId: string }}
 */
export function extractPayphoneReturnParams(search = "", hash = "") {
  const cleanSearch = String(search || "").replace(/^\?/, "");
  const cleanHash = String(hash || "");
  const hashQueryIndex = cleanHash.indexOf("?");
  const hashQuery = hashQueryIndex >= 0 ? cleanHash.slice(hashQueryIndex + 1) : "";

  const searchParams = new URLSearchParams(cleanSearch);
  const hashParams = new URLSearchParams(hashQuery);

  const findCaseInsensitive = (params, targetKeys) => {
    const normalized = targetKeys.map((k) => k.toLowerCase());
    for (const [k, v] of params.entries()) {
      if (normalized.includes(k.toLowerCase()) && String(v).trim()) {
        return String(v).trim();
      }
    }
    return "";
  };

  const pickParam = (keys) =>
    findCaseInsensitive(searchParams, keys) || findCaseInsensitive(hashParams, keys);

  return {
    id: pickParam(["id", "transactionId"]),
    clientTransactionId: pickParam(["clientTransactionId", "clientTxId"])
  };
}

/**
 * Envía la confirmación real al endpoint seguro configurado para PayPhone V2/Confirm.
 * @param {{ confirmEndpoint: string, id: string|number, clientTransactionId: string }} params
 */
export async function confirmPayphoneTransaction({
  confirmEndpoint,
  id,
  clientTransactionId
}) {
  if (!isSafeHttpsUrl(confirmEndpoint)) {
    return {
      status: "CONFIRM_ENDPOINT_MISSING",
      message:
        "Falta configurar el endpoint seguro HTTPS (Cloudflare Worker) para confirmar V2/Confirm dentro de los 5 minutos."
    };
  }

  const numericId = Number(id);
  const txRef = String(clientTransactionId || "").trim();
  if (!Number.isInteger(numericId) || numericId <= 0 || !txRef) {
    return {
      status: "INVALID_PARAMS",
      message: "Parámetros de retorno de PayPhone incompletos para confirmar la transacción."
    };
  }

  try {
    const response = await fetch(confirmEndpoint.trim(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: numericId,
        clientTxId: txRef
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        status: "CONFIRM_ERROR",
        message:
          data?.message ||
          data?.error ||
          `PayPhone devolvió código HTTP ${response.status} al confirmar.`,
        data
      };
    }

    const approved = data?.statusCode === 3 || data?.transactionStatus === "Approved";
    return {
      status: approved ? "APPROVED" : "NOT_APPROVED",
      data
    };
  } catch {
    return {
      status: "NETWORK_ERROR",
      message: "No se pudo contactar con el servidor de confirmación de PayPhone."
    };
  }
}
