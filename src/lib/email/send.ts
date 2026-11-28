import { Resend } from "resend";
import type { NewOrder, Order } from "@/lib/db/schema";
import { ORDERS_INBOX } from "./payment-details";
import { getCryptoRates } from "./rates";
import {
  orderAlertOps,
  orderPaymentConfirmed,
  orderPaymentConfirmedOps,
  orderReceivedCrypto,
  orderReceivedManual,
  orderShipped,
} from "./templates";

const resend = new Resend(process.env.RESEND_API_KEY);

function adminEmails(): string[] {
  return (process.env.ADMIN_EMAIL ?? "").split(",").map(e => e.trim()).filter(Boolean);
}

// Customer mail. replyTo routes buyer replies (payment screenshots, other-method requests,
// address fixes) to the orders inbox. Resend resolves with { error } instead of rejecting,
// so this throws on it; callers decide whether a failed send matters.
async function sendToCustomer(to: string, subject: string, html: string): Promise<void> {
  const { error } = await resend.emails.send({
    from: "NORA Alliance <orders@noraalliance.com>",
    to,
    replyTo: ORDERS_INBOX,
    subject,
    html,
  });
  if (error) throw new Error(`Resend send failed: ${error.name}`);
}

// Ops alert for every new order, plus the manual-payment email for manual orders. Crypto
// buyers get their email from sendCryptoOrderEmail once the NowPayments invoice exists.
// affiliateName is for the ops alert only. Resolves to true when a customer email went out.
// Never throws.
export async function sendOrderEmails(
  order: NewOrder,
  subtotalCents: number,
  affiliateName: string | null = null,
): Promise<boolean> {
  const sends: Promise<unknown>[] = [
    resend.emails.send({
      from: "NORA System <system@noraalliance.com>",
      to: adminEmails(),
      subject: `[NORA] ${order.orderNumber} — ${order.name} — ${order.paymentMethod} — $${(order.totalPrice / 100).toFixed(2)}`,
      html: orderAlertOps(order, affiliateName),
    }),
  ];
  const customer = order.paymentMethod === "manual" ? sendManualPaymentEmail(order, subtotalCents) : null;
  if (customer) sends.push(customer);

  await Promise.allSettled(sends);
  return customer ? await customer : false;
}

// Payment details by email (USDT / BTC / LTC, other methods on reply). Also the fallback
// for a crypto order whose invoice could not be created. Never throws.
export async function sendManualPaymentEmail(order: NewOrder, subtotalCents: number): Promise<boolean> {
  try {
    const { btcEquivalent, ltcEquivalent } = await getCryptoRates(order.totalPrice / 100);
    const { subject, html } = orderReceivedManual({ order, subtotalCents, btcEquivalent, ltcEquivalent });
    await sendToCustomer(order.email, subject, html);
    return true;
  } catch (err) {
    console.error("Manual payment email failed (non-fatal):", err);
    return false;
  }
}

// NowPayments invoice link for a crypto order. Never throws.
export async function sendCryptoOrderEmail(order: NewOrder, subtotalCents: number, invoiceUrl: string): Promise<boolean> {
  try {
    const { subject, html } = orderReceivedCrypto({ order, subtotalCents, invoiceUrl });
    await sendToCustomer(order.email, subject, html);
    return true;
  } catch (err) {
    console.error("Crypto order email failed (non-fatal):", err);
    return false;
  }
}

export async function sendPaymentConfirmedEmail(order: Order): Promise<void> {
  const { subject, html } = orderPaymentConfirmed(order);
  await sendToCustomer(order.email, subject, html);
}

// Awaited directly by the admin shipping action, so a failed send is logged, not thrown.
export async function sendOrderShippedEmail(
  order: Order,
  carrierLabel: string,
  trackingUrl: string | null
): Promise<void> {
  try {
    const { subject, html } = orderShipped(order, carrierLabel, trackingUrl);
    await sendToCustomer(order.email, subject, html);
  } catch (err) {
    console.error("Shipped email failed (non-fatal):", err);
  }
}

// Affiliate notifications and partner sign-in links. Throws on a Resend error so callers can tell
// a failed send from a sent one.
export async function sendPartnerEmail(to: string, subject: string, html: string): Promise<void> {
  const { error } = await resend.emails.send({
    from: "NORA Partners <partners@noraalliance.com>",
    to,
    subject,
    html,
  });
  if (error) throw new Error(`Resend send failed: ${error.name}`);
}

// paymentNote flags an accepted crypto underpayment, so the absorbed gap is visible to ops.
export async function sendPaymentConfirmedOpsAlert(order: Order, paymentNote?: string): Promise<void> {
  await resend.emails.send({
    from: "NORA System <system@noraalliance.com>",
    to: adminEmails(),
    subject: `✓ [NORA] ${order.orderNumber} — ${order.paymentMethod === "crypto" ? "Crypto payment" : "Manual payment"} confirmed${paymentNote ? " (partial)" : ""} — $${(order.totalPrice / 100).toFixed(2)}`,
    html: orderPaymentConfirmedOps(order, paymentNote),
  });
}

// Free-form ops alert (e.g. a NowPayments deposit that needs a human). Throws on a Resend error.
export async function sendOpsAlert(subject: string, html: string): Promise<void> {
  const { error } = await resend.emails.send({
    from: "NORA System <system@noraalliance.com>",
    to: adminEmails(),
    subject,
    html,
  });
  if (error) throw new Error(`Resend send failed: ${error.name}`);
}
