import { createHmac, timingSafeEqual } from "node:crypto";

const API_BASE = "https://api.nowpayments.io/v1";

export interface NowPaymentsInvoice {
  id: string;
  invoice_url: string;
}

export async function createInvoice(params: {
  orderId: string;
  orderNumber: string;
  amountUsd: number;
  successUrl: string;
  cancelUrl: string;
  ipnCallbackUrl: string;
}): Promise<NowPaymentsInvoice> {
  const res = await fetch(`${API_BASE}/invoice`, {
    method: "POST",
    headers: {
      "x-api-key": process.env.NOWPAYMENTS_API_KEY!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      price_amount:        params.amountUsd,
      price_currency:      "usd",
      order_id:            params.orderNumber,
      order_description:   `NORA — NeuroDrive × ${params.orderId}`,
      success_url:         params.successUrl,
      cancel_url:          params.cancelUrl,
      ipn_callback_url:    params.ipnCallbackUrl,
      // Floating rate, as isrib-next after its 2026-09-08 incident: with the ~10-min fixed-rate
      // lock, a slow on-chain confirmation lands in NowPayments as "failed" instead of "finished".
      is_fixed_rate:       false,
      is_fee_paid_by_user: false,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`NowPayments API error ${res.status}: ${body}`);
  }

  return res.json();
}

// Ported from isrib-next (src/lib/nowpayments.ts). NowPayments signs the JSON body with its keys
// sorted recursively; arrays keep their order.
function sortObjectRecursive(obj: Record<string, unknown>): Record<string, unknown> {
  return Object.keys(obj).sort().reduce(
    (result: Record<string, unknown>, key: string) => {
      const val = obj[key];
      result[key] =
        val !== null && typeof val === "object" && !Array.isArray(val)
          ? sortObjectRecursive(val as Record<string, unknown>)
          : val;
      return result;
    },
    {},
  );
}

// HMAC-SHA512 check of the x-nowpayments-sig header, compared in constant time. False for a missing
// or wrong signature. Throws when the secret is unset or the body is not JSON; the webhook treats
// either throw as its own failure.
export function verifyIpnSignature(rawBody: string, signature: string | null): boolean {
  const secret = process.env.NOWPAYMENTS_IPN_SECRET;
  if (!secret) throw new Error("NOWPAYMENTS_IPN_SECRET not set");
  if (!signature) return false;

  const data = JSON.parse(rawBody) as Record<string, unknown>;
  const expected = createHmac("sha512", secret)
    .update(JSON.stringify(sortObjectRecursive(data)))
    .digest("hex");

  const sigBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  // timingSafeEqual throws on unequal lengths, so a wrong-length signature fails here instead.
  if (sigBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(sigBuf, expectedBuf);
}

// ADR 0019 in isrib-next: a crypto underpayment of at most 2% is almost always the sender's network
// fee, so it counts as paid and the shop absorbs the gap. Below that a human decides.
export const PARTIAL_PAYMENT_TOLERANCE = 0.98;

export type IpnOutcome =
  | { kind: "paid"; partial: boolean; paidRatio: number }
  | { kind: "deposit_alert"; paidRatio: number }
  | { kind: "ignore" };

// What an IPN means for the order. Pure, so the webhook's branches can be checked without a DB.
// "finished" pays the order; "partially_paid" pays it at or above the tolerance; any other status
// where crypto already arrived (actually_paid > 0, or partially_paid below the tolerance) needs an
// ops alert, because NowPayments will not credit it on its own. The rest (waiting, confirming...)
// is progress noise.
export function classifyIpn(data: Record<string, unknown>): IpnOutcome {
  const status = typeof data.payment_status === "string" ? data.payment_status : null;
  const payAmount = Number(data.pay_amount ?? 0);
  const actuallyPaid = Number(data.actually_paid ?? 0);
  const paidRatio =
    Number.isFinite(payAmount) && payAmount > 0 && Number.isFinite(actuallyPaid)
      ? actuallyPaid / payAmount
      : 0;

  if (status === "finished") return { kind: "paid", partial: false, paidRatio };
  if (status === "partially_paid" && paidRatio >= PARTIAL_PAYMENT_TOLERANCE) {
    return { kind: "paid", partial: true, paidRatio };
  }
  const depositLanded =
    status === "partially_paid" || (Number.isFinite(actuallyPaid) && actuallyPaid > 0);
  return depositLanded ? { kind: "deposit_alert", paidRatio } : { kind: "ignore" };
}
