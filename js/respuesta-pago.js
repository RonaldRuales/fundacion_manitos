import { PAYMENTS_CONFIG } from "./config/payments.config.js";
import { FOUNDATION_INFO } from "./data/foundation-data.js?v=20261231a";
import {
  confirmPayphoneTransaction,
  extractPayphoneReturnParams,
  isSafeHttpsUrl
} from "./services/payment-gateways.js?v=20261230a";

function appendDetailRow(list, label, value) {
  if (!value) return;
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = String(value);
  list.appendChild(dt);
  list.appendChild(dd);
}

function renderReceiptError(badge, heading, summary, detailsList, badgeText, headingText, bodyText, extraRows = []) {
  badge.textContent = badgeText;
  heading.textContent = headingText;
  summary.textContent = bodyText;
  detailsList.replaceChildren();
  extraRows.forEach(([label, val]) => appendDetailRow(detailsList, label, val));
  detailsList.hidden = detailsList.childElementCount === 0;
}

async function processPayphoneReturn() {
  const badge = document.getElementById("payment-return-badge");
  const heading = document.getElementById("payment-return-heading");
  const summary = document.getElementById("payment-return-summary");
  const detailsList = document.getElementById("payment-return-details");
  if (!badge || !heading || !summary || !detailsList) return;

  const { id: txId, clientTransactionId: clientTxId } = extractPayphoneReturnParams(
    window.location.search,
    window.location.hash
  );

  if (!txId && !clientTxId) {
    renderReceiptError(
      badge,
      heading,
      summary,
      detailsList,
      "Sin transacción en URL",
      "No se encontraron datos de retorno de PayPhone",
      "Si acabas de intentar una donación o deseas realizar un aporte voluntario, regresa a la sección Donaciones del portal oficial."
    );
    return;
  }

  const confirmUrl = PAYMENTS_CONFIG.payphone.cajita.confirmEndpoint;
  if (!isSafeHttpsUrl(confirmUrl)) {
    renderReceiptError(
      badge,
      heading,
      summary,
      detailsList,
      "Endpoint pendiente",
      "Falta configurar el servicio de confirmación segura",
      "Se recibieron los parámetros de retorno, pero no existe un endpoint HTTPS configurado para ejecutar /api/confirm.",
      [
        ["ID de transacción PayPhone", txId || "N/D"],
        ["Referencia de donación", clientTxId || "N/D"],
        ["Canal de contacto", FOUNDATION_INFO.contact.phoneDisplay]
      ]
    );
    return;
  }

  const result = await confirmPayphoneTransaction({
    confirmEndpoint: confirmUrl,
    id: txId,
    clientTransactionId: clientTxId
  });

  if (result.status === "APPROVED") {
    const amountUsd =
      typeof result.data?.amount === "number"
        ? `$${(result.data.amount / 100).toFixed(2)} USD`
        : "";
    renderReceiptError(
      badge,
      heading,
      summary,
      detailsList,
      "Confirmación exitosa",
      "¡Donación confirmada en PayPhone!",
      "PayPhone registró y confirmó tu aporte correctamente ante Fundación Manitos Que Ayudan. Muchas gracias por tu solidaridad.",
      [
        ["Monto confirmado", amountUsd],
        ["ID de transacción PayPhone", String(result.data?.transactionId || txId)],
        ["Referencia", String(result.data?.clientTransactionId || clientTxId)],
        ["Código de autorización", result.data?.authorizationCode || ""],
        ["Estado", result.data?.transactionStatus || "Approved"],
        ["Método / Tarjeta", result.data?.cardBrand || result.data?.lastDigits ? `${result.data?.cardBrand || ""} ${result.data?.lastDigits ? `**** ${result.data.lastDigits}` : ""}`.trim() : ""]
      ]
    );
    return;
  }

  if (result.status === "NOT_APPROVED") {
    renderReceiptError(
      badge,
      heading,
      summary,
      detailsList,
      "No aprobada / Cancelada",
      "La transacción no fue aprobada",
      result.data?.message ||
        "PayPhone reportó que el cobro fue cancelado o no se completó. No se realizó el cargo definitivo.",
      [
        ["ID de transacción PayPhone", txId || "N/D"],
        ["Referencia", clientTxId || "N/D"],
        ["Estado reportado", result.data?.transactionStatus || "No aprobada"]
      ]
    );
    return;
  }

  renderReceiptError(
    badge,
    heading,
    summary,
    detailsList,
    "Requiere revisión",
    "No se pudo completar la confirmación automática",
    result.message ||
      "Ocurrió un inconveniente al consultar el servicio de confirmación de PayPhone. Verifica tu comprobante o contáctanos por WhatsApp.",
    [
      ["ID de transacción PayPhone", txId || "N/D"],
      ["Referencia", clientTxId || "N/D"],
      ["WhatsApp oficial", FOUNDATION_INFO.contact.whatsappDisplay]
    ]
  );
}

document.addEventListener("DOMContentLoaded", processPayphoneReturn);
