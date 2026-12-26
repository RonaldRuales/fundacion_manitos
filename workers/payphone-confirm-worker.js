/**
 * Cloudflare Worker para confirmación segura de PayPhone Cajita Web (V2/Confirm).
 *
 * Cumplimiento ISO/IEC 27001:
 *  - NO incluir el token en este archivo.
 *  - Configurar la variable secreta `PAYPHONE_TOKEN` en Cloudflare Workers
 *    (Settings -> Variables and Secrets -> Add -> Secret).
 */

const PAYPHONE_CONFIRM_URL = "https://pay.payphonetodoesposible.com/api/button/V2/Confirm";

const ALLOWED_ORIGINS = new Set([
  "https://www.manitosqueayudan.org.ec",
  "https://manitosqueayudan.org.ec",
  "https://ronaldruales.github.io"
]);

function getCorsHeaders(origin) {
  const allowOrigin = ALLOWED_ORIGINS.has(origin)
    ? origin
    : "https://www.manitosqueayudan.org.ec";

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
    "Content-Type": "application/json; charset=utf-8"
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const corsHeaders = getCorsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response(
        JSON.stringify({ error: "Método no permitido. Usa POST." }),
        { status: 405, headers: corsHeaders }
      );
    }

    if (!env.PAYPHONE_TOKEN) {
      return new Response(
        JSON.stringify({
          error: "Falta configurar el secreto PAYPHONE_TOKEN en Cloudflare Workers."
        }),
        { status: 500, headers: corsHeaders }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(
        JSON.stringify({ error: "Cuerpo JSON inválido." }),
        { status: 400, headers: corsHeaders }
      );
    }

    const numericId = Number(body?.id);
    const clientTxId = String(body?.clientTxId || body?.clientTransactionId || "").trim();

    if (!Number.isInteger(numericId) || numericId <= 0 || !clientTxId) {
      return new Response(
        JSON.stringify({
          error: "Se requieren los parámetros válidos 'id' (entero positivo) y 'clientTxId'."
        }),
        { status: 400, headers: corsHeaders }
      );
    }

    try {
      const ppResponse = await fetch(PAYPHONE_CONFIRM_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.PAYPHONE_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          id: numericId,
          clientTxId
        })
      });

      const data = await ppResponse.json().catch(() => ({}));
      return new Response(JSON.stringify(data), {
        status: ppResponse.status,
        headers: corsHeaders
      });
    } catch {
      return new Response(
        JSON.stringify({
          error: "No fue posible comunicarse con el servicio V2/Confirm de PayPhone."
        }),
        { status: 502, headers: corsHeaders }
      );
    }
  }
};
