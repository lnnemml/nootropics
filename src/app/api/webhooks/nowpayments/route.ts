// NowPayments IPN webhook. Status handling ported from isrib-next after its 2026-09-08 incident:
// nothing a buyer paid is dropped silently.
//  - "finished", or "partially_paid" at ≥98% of the requested crypto, marks the order paid.
//  - Any other status where crypto already arrived emails ops to decide by hand.
//  - A bad signature or body is 401, an unset secret 500; every other path is 200 so NowPayments
//    stops retrying. An already paid or fulfilled order is left alone (a late IPN must not send
//    the customer a second confirmation or pull a shipped order back to "paid").
import { db } from "@/lib/db";
import { orders } from "@/lib/db/schema";
import { sendOpsAlert, sendPaymentConfirmedEmail, sendPaymentConfirmedOpsAlert } from "@/lib/email/send";
import { ipnDepositAlertOps } from "@/lib/email/templates";
import { classifyIpn, PARTIAL_PAYMENT_TOLERANCE, verifyIpnSignature } from "@/lib/nowpayments";
import { createReferrerReward } from "@/lib/referral-reward";
import { claimCommissionAndNotify } from "@/lib/affiliate/earn";
import { trackServerEvent } from "@/lib/analytics/server";
import { eq } from "drizzle-orm";

function str(value: unknown): string | null {
  return value != null ? String(value) : null;
}

export async function POST(req: Request): Promise<Response> {
  const body = await req.text();
  const sig = req.headers.get("x-nowpayments-sig");

  if (!process.env.NOWPAYMENTS_IPN_SECRET) {
    console.error("NOWPAYMENTS_IPN_SECRET not set");
    return new Response("Server misconfigured", { status: 500 });
  }

  let data: Record<string, unknown>;
  try {
    if (!verifyIpnSignature(body, sig)) {
      return new Response("Unauthorized", { status: 401 });
    }
    data = JSON.parse(body) as Record<string, unknown>;
  } catch {
    return new Response("Unauthorized", { status: 401 });
  }

  // We passed orderNumber as order_id when creating the invoice.
  const orderNumber = typeof data.order_id === "string" ? data.order_id : null;
  const outcome = classifyIpn(data);

  if (outcome.kind === "deposit_alert") {
    const { subject, html } = ipnDepositAlertOps({
      orderNumber,
      status: str(data.payment_status),
      paymentId: str(data.payment_id),
      actuallyPaid: str(data.actually_paid),
      payAmount: str(data.pay_amount),
      payCurrency: str(data.pay_currency),
      priceAmountUsd: str(data.price_amount),
      paidRatio: outcome.paidRatio,
      toleranceRatio: PARTIAL_PAYMENT_TOLERANCE,
    });
    try {
      await sendOpsAlert(subject, html);
    } catch (err) {
      console.error("NowPayments IPN: deposit ops alert failed:", err);
    }
    return new Response("OK");
  }
  if (outcome.kind === "ignore" || !orderNumber) {
    return new Response("OK");
  }

  const [order] = await db.select().from(orders)
    .where(eq(orders.orderNumber, orderNumber))
    .limit(1);

  if (!order) {
    console.error(`NowPayments IPN: order not found for order_id=${orderNumber}`);
    return new Response("OK");
  }

  if (order.status === "paid" || order.status === "fulfilled") {
    return new Response("OK");
  }

  await db.update(orders)
    .set({ status: "paid" })
    .where(eq(orders.id, order.id));

  const paymentNote = outcome.partial
    ? `Partial accepted: received ${str(data.actually_paid) ?? "?"} of ${str(data.pay_amount) ?? "?"} ${str(data.pay_currency) ?? ""} (${(outcome.paidRatio * 100).toFixed(1)}%); the gap was absorbed.`
    : undefined;

  const results = await Promise.allSettled([
    createReferrerReward(order.id),
    claimCommissionAndNotify(order.id),
    sendPaymentConfirmedEmail({ ...order, status: "paid" }),
    sendPaymentConfirmedOpsAlert({ ...order, status: "paid" }, paymentNote),
    trackServerEvent({
      eventName: "Purchase",
      email: order.email,
      value: order.totalPrice / 100,
      currency: "USD",
      userAgent: req.headers.get("user-agent") ?? undefined,
      ip: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? undefined,
    }),
  ]);
  for (const r of results) {
    if (r.status === "rejected") console.error("NowPayments IPN side effect failed (non-fatal):", r.reason);
  }

  return new Response("OK");
}
