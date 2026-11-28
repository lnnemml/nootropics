// Order email templates. The customer emails follow isrib-next's transactional templates
// (same copy, payment blocks and warnings), adapted to NORA/NeuroDrive and NORA's light
// palette. Email-client-safe: table layout, inline styles only, no external CSS, no flexbox.
//
// COMPLIANCE: payment coordination and shipping logistics only; no card fields / Pay-Now /
// Stripe (ADR 0005); no efficacy, guarantee or money-back language.

import type { NewOrder, Order } from "@/lib/db/schema";
import { BTC_ADDRESS, LTC_ADDRESS, ORDERS_INBOX, USDT_TRC20_ADDRESS } from "./payment-details";

function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

// ── Palette (Dark Bento light-theme values, ADR 0025) ─────────────────────────
const C = {
  page: "#FAFAF7",
  card: "#FFFFFF",
  panel: "#F3F3EE",
  text: "#242424",
  ink: "#2E3A3C",
  muted: "#696C6D",
  faint: "#9A9C9C",
  accent: "#1E9C78",
  danger: "#B91C1C",
  hairline: "#E5E5E0",
} as const;

const FONT =
  "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = "'SFMono-Regular',Consolas,'Liberation Mono',monospace";

const SITE_URL = "https://www.noraalliance.com";

// Shipping facts, kept to NORA's own (terms page §5 and the checkout success page).
const DISPATCH_LINE = "We ship within 24 hours of confirmed payment.";
const DELIVERY_LINE = "Typical delivery: 7–21 business days depending on your location.";

// Product line shown in every items table. Purity matches the box label and site (2026-11-26).
const PRODUCT_NAME = "NeuroDrive";
const PRODUCT_META = "Sublingual bromantane drops · 30 ml · ≥99.2% (HPLC) · NMR-verified";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ── Layout wrapper ────────────────────────────────────────────────────────────
// Wordmark header + research-use footer; `preheader` is the hidden inbox-preview snippet.
function layout(innerHtml: string, preheader?: string): string {
  const preheaderHtml = preheader
    ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.card};font-size:1px;line-height:1px;">${preheader}</div>`
    : "";
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:${C.page};font-family:${FONT};">
  ${preheaderHtml}
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${C.page};padding:32px 16px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:560px;background:${C.card};border-radius:16px;border:1px solid ${C.hairline};overflow:hidden;">
        <tr><td style="padding:28px 32px 20px;border-bottom:1px solid ${C.hairline};">
          <span style="color:${C.ink};font-size:16px;font-weight:700;letter-spacing:0.02em;">NORA</span><span style="color:${C.accent};font-size:16px;font-weight:700;">.</span>
        </td></tr>
        <tr><td style="padding:28px 32px 32px;">
          ${innerHtml}
        </td></tr>
        <tr><td style="padding:18px 32px;border-top:1px solid ${C.hairline};">
          <p style="color:${C.faint};font-size:12px;line-height:1.6;margin:0;">
            NORA Alliance · <a href="${SITE_URL}" style="color:${C.faint};text-decoration:none;">noraalliance.com</a><br>
            For research use only.
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// ── Items table ───────────────────────────────────────────────────────────────
// One NeuroDrive line, then subtotal, one row per discount, and total. Post-payment emails
// pass subtotalCents = null: the line then shows what was paid, with no discount rows
// (the bundle price is not stored on the order). Discounts are
// rebuilt the way submitOrder applies them: an affiliate code replaces everything else;
// otherwise crypto, referral and reward stack on the bundle price. The reward row takes
// whatever is left so the rows always add up to the stored total.
function discountRows(order: NewOrder, subtotalCents: number): { label: string; cents: number }[] {
  const total = order.totalPrice;
  if (order.affiliateDiscountBps) {
    const code = order.promoCode ? ` (${escapeHtml(order.promoCode)})` : "";
    return [{ label: `Partner code${code} — ${order.affiliateDiscountBps / 100}%`, cents: subtotalCents - total }];
  }
  const rows: { label: string; cents: number }[] = [];
  let left = subtotalCents - total;
  if (order.cryptoDiscountPct) {
    const cents = Math.round(subtotalCents * order.cryptoDiscountPct / 100);
    rows.push({ label: `Crypto discount — ${order.cryptoDiscountPct}%`, cents });
    left -= cents;
  }
  if (order.referralDiscountPct) {
    const cents = Math.round(subtotalCents * order.referralDiscountPct / 100);
    const code = order.referralCodeUsed ? ` (${escapeHtml(order.referralCodeUsed)})` : "";
    rows.push({ label: `Referral discount${code} — ${order.referralDiscountPct}%`, cents });
    left -= cents;
  }
  if (order.discountLedgerId && left > 0) {
    rows.push({ label: "Reward applied", cents: left });
  }
  return rows.filter((r) => r.cents > 0);
}

function itemsTable(order: NewOrder, subtotalCents: number | null): string {
  const lineCents = subtotalCents ?? order.totalPrice;
  const discounts = (subtotalCents === null ? [] : discountRows(order, subtotalCents))
    .map(
      (d) => `
      <tr>
        <td style="padding:8px 0 4px;color:${C.accent};font-size:13px;">${d.label}</td>
        <td align="right" style="padding:8px 0 4px;color:${C.accent};font-size:13px;font-weight:600;white-space:nowrap;">− ${formatPrice(d.cents)}</td>
      </tr>`,
    )
    .join("");

  return `
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${C.panel};border:1px solid ${C.hairline};border-radius:10px;padding:6px 18px 14px;margin:0 0 24px;">
      <tr><td colspan="2" style="padding-top:12px;">
        <span style="color:${C.muted};font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;">Your order</span>
      </td></tr>
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid ${C.hairline};vertical-align:top;">
          <div style="color:${C.text};font-size:14px;font-weight:600;">${PRODUCT_NAME} × ${order.quantity}</div>
          <div style="color:${C.muted};font-size:12px;margin-top:3px;">${PRODUCT_META}</div>
        </td>
        <td align="right" style="padding:12px 0;border-bottom:1px solid ${C.hairline};vertical-align:top;color:${C.text};font-size:14px;font-weight:600;white-space:nowrap;">
          ${formatPrice(lineCents)}
        </td>
      </tr>
      ${discounts ? `
      <tr>
        <td style="padding:14px 0 4px;color:${C.muted};font-size:13px;">Subtotal</td>
        <td align="right" style="padding:14px 0 4px;color:${C.text};font-size:13px;font-weight:600;white-space:nowrap;">${formatPrice(lineCents)}</td>
      </tr>
      ${discounts}` : ""}
      <tr>
        <td style="color:${C.text};font-size:15px;font-weight:700;border-top:1px solid ${C.hairline};padding-top:12px;">${subtotalCents === null ? "Total paid" : "Total"}</td>
        <td align="right" style="color:${C.text};font-size:15px;font-weight:700;border-top:1px solid ${C.hairline};padding-top:12px;white-space:nowrap;">${formatPrice(order.totalPrice)}</td>
      </tr>
    </table>`;
}

// Primary button (table-wrapped for Outlook).
function button(href: string, label: string): string {
  return `
    <table cellpadding="0" cellspacing="0" role="presentation" style="margin:4px 0 24px;">
      <tr><td style="border-radius:8px;background:${C.accent};">
        <a href="${href}" style="display:inline-block;padding:13px 30px;color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;border-radius:8px;">${label}</a>
      </td></tr>
    </table>`;
}

// ── Shipping address panel ────────────────────────────────────────────────────
// Buyer-typed free text, so every value is escaped.
function addressBlock(order: NewOrder, label = "Shipping to"): string {
  const lines = [order.name, order.address, order.city, order.stateRegion ?? "", order.postalCode, order.country, order.phone]
    .map((v) => v.trim())
    .filter(Boolean)
    .map((v) => escapeHtml(v))
    .join("<br>");
  return `
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${C.panel};border:1px solid ${C.hairline};border-radius:10px;margin:0 0 16px;">
      <tr><td style="padding:16px 18px;">
        <p style="color:${C.muted};font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 10px;">
          ${label}
        </p>
        <p style="color:${C.text};font-size:14px;line-height:1.6;margin:0;">
          ${lines}
        </p>
      </td></tr>
    </table>`;
}

// Eyebrow + H1 + order number. The title carries the buyer's name, so it is escaped here.
function heading(eyebrow: string, title: string, orderNumber: string): string {
  return `
    <p style="color:${C.accent};font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 14px;">
      ${eyebrow}
    </p>
    <h1 style="color:${C.ink};font-size:22px;font-weight:700;line-height:1.3;margin:0 0 6px;">
      ${escapeHtml(title)}
    </h1>
    <p style="color:${C.muted};font-size:14px;margin:0 0 24px;">
      Order number: <span style="color:${C.text};font-family:${MONO};font-weight:600;">${orderNumber}</span>
    </p>`;
}

// ── Payment blocks ────────────────────────────────────────────────────────────
function paymentBlock(title: string, rowsHtml: string, noteHtml: string): string {
  return `
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${C.panel};border:1px solid ${C.hairline};border-radius:10px;margin:0 0 12px;">
      <tr><td style="padding:16px 18px;">
        <div style="margin-bottom:10px;">
          <span style="color:${C.text};font-size:14px;font-weight:700;">${title}</span>
        </div>
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="font-size:13px;">
          ${rowsHtml}
        </table>
        ${noteHtml}
      </td></tr>
    </table>`;
}

function payRow(label: string, valueHtml: string, last = false): string {
  const border = last ? "" : `border-bottom:1px solid ${C.hairline};`;
  return `
    <tr>
      <td style="padding:7px 0;${border}color:${C.muted};width:120px;vertical-align:top;">${label}</td>
      <td style="padding:7px 0;${border}vertical-align:top;">${valueHtml}</td>
    </tr>`;
}

function addressCode(address: string): string {
  return `<code style="color:${C.ink};font-family:${MONO};font-size:12px;word-break:break-all;">${address}</code>`;
}

function coinAmount(coin: "BTC" | "LTC", amountUsd: number, equivalent?: string): string {
  const value = equivalent ? `≈ ${equivalent} ${coin}` : `≈ $${amountUsd.toFixed(2)} USD equivalent`;
  const hint = equivalent
    ? "(rate at time of order — verify before sending)"
    : `(check current ${coin} rate before sending)`;
  return `<span style="color:${C.text};font-weight:700;">${value}</span>
         <span style="color:${C.faint};font-size:11px;display:block;margin-top:2px;">${hint}</span>`;
}

// USDT (TRC-20) / BTC / LTC / other-methods panels. Addresses come only from
// payment-details.ts so they live in exactly one place.
function manualPaymentBlocks(
  orderNumber: string,
  amountUsd: number,
  btcEquivalent?: string,
  ltcEquivalent?: string,
): string {
  const coinHint = `
    <p style="color:${C.muted};font-size:13px;line-height:1.6;margin:0 0 12px;">
      Pick whichever is easiest — every coin below converts to the same dollar value.
      USDT keeps the amount exact; Litecoin is the simplest to send from a wallet.
    </p>`;

  const usdt = paymentBlock(
    "USDT (TRC-20)",
    payRow("Address", addressCode(USDT_TRC20_ADDRESS)) +
      payRow("Network", `<span style="color:${C.text};">TRON (TRC-20) only</span>`) +
      payRow("Amount", `<span style="color:${C.text};font-weight:700;">${amountUsd.toFixed(2)} USDT</span>`, true),
    `<p style="color:${C.danger};font-size:12px;margin:10px 0 0;">
       ⚠ Send only on TRC-20 network. Sending on wrong network = lost funds.
     </p>`,
  );

  const btc = paymentBlock(
    "Bitcoin (BTC)",
    payRow("Address", addressCode(BTC_ADDRESS)) +
      payRow("Amount", coinAmount("BTC", amountUsd, btcEquivalent), true),
    "",
  );

  const ltc = paymentBlock(
    "Litecoin (LTC)",
    payRow("Address", addressCode(LTC_ADDRESS)) +
      payRow("Amount", coinAmount("LTC", amountUsd, ltcEquivalent), true),
    "",
  );

  const otherMethods = `
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${C.panel};border:1px solid ${C.hairline};border-radius:10px;margin:8px 0 20px;">
      <tr><td style="padding:14px 18px;">
        <p style="color:${C.muted};font-size:13px;line-height:1.6;margin:0;">
          Prefer PayPal, SEPA, SWIFT, or Western Union?
          <a href="mailto:${ORDERS_INBOX}?subject=${encodeURIComponent(`Payment method for ${orderNumber}`)}"
             style="color:${C.accent};text-decoration:none;font-weight:600;">Reply to this email</a>
          and we will arrange the details.
        </p>
      </td></tr>
    </table>`;

  return `${coinHint}${usdt}${btc}${ltc}${otherMethods}`;
}

function greetingName(order: NewOrder): string {
  return order.name.trim().split(/\s+/)[0] || order.name;
}

// ════════════════════════════════════════════════════════════════════════════
// 1. orderReceivedManual — payment details by email (USDT / BTC / LTC / other)
// ════════════════════════════════════════════════════════════════════════════
// Sent on submit for manual orders, and for crypto orders whose NowPayments invoice could
// not be created (amount is then the crypto-discounted total the buyer was quoted).
export function orderReceivedManual({
  order,
  subtotalCents,
  btcEquivalent,
  ltcEquivalent,
}: {
  order: NewOrder;
  subtotalCents: number;
  btcEquivalent?: string;
  ltcEquivalent?: string;
}): { subject: string; html: string } {
  const closing = `
    <div style="border-top:1px solid ${C.hairline};padding-top:16px;">
      <p style="color:${C.muted};font-size:13px;line-height:1.6;margin:0;">
        After sending, reply with a screenshot or transaction ID to speed up confirmation.
        ${DISPATCH_LINE} ${DELIVERY_LINE}
      </p>
    </div>`;

  const inner = `
    ${heading("Order received — awaiting payment", `${greetingName(order)}, your order is in.`, order.orderNumber)}
    <p style="color:${C.muted};font-size:15px;line-height:1.7;margin:0 0 22px;">
      Send payment using one of the methods below. Once received, we will confirm and start preparing your order.
    </p>
    ${itemsTable(order, subtotalCents)}
    ${addressBlock(order)}
    <p style="color:${C.muted};font-size:13px;line-height:1.6;margin:0 0 24px;">
      Spotted a typo in your address? Just reply to this email.
    </p>
    ${manualPaymentBlocks(order.orderNumber, order.totalPrice / 100, btcEquivalent, ltcEquivalent)}
    ${closing}`;

  return {
    subject: "Your NORA order — payment details inside",
    html: layout(inner, "Payment details for your NeuroDrive order are inside."),
  };
}

// ════════════════════════════════════════════════════════════════════════════
// 2. orderReceivedCrypto — NowPayments hosted-invoice link
// ════════════════════════════════════════════════════════════════════════════
export function orderReceivedCrypto({
  order,
  subtotalCents,
  invoiceUrl,
}: {
  order: NewOrder;
  subtotalCents: number;
  invoiceUrl: string;
}): { subject: string; html: string } {
  const saving = order.cryptoDiscountPct
    ? `
    <p style="color:${C.accent};font-size:14px;font-weight:700;line-height:1.6;margin:0 0 22px;">
      You are saving ${order.cryptoDiscountPct}% by paying with crypto — the discount is already applied below.
    </p>`
    : "";

  const inner = `
    ${heading("Order received", `${greetingName(order)}, your order is placed.`, order.orderNumber)}
    <p style="color:${C.muted};font-size:15px;line-height:1.7;margin:0 0 ${saving ? "12px" : "22px"};">
      Complete your payment using the secure link below. We accept BTC, ETH, USDT and 150+ cryptocurrencies.
    </p>
    ${saving}
    ${itemsTable(order, subtotalCents)}
    ${button(invoiceUrl, "Complete Payment →")}
    ${addressBlock(order)}
    <p style="color:${C.muted};font-size:13px;line-height:1.6;margin:0;">
      Once payment is received, we will prepare your order and ship it to the address above.
      ${DISPATCH_LINE} ${DELIVERY_LINE}
    </p>`;

  return {
    subject: "Complete your NORA payment",
    html: layout(inner, "Complete your NeuroDrive payment."),
  };
}

// ════════════════════════════════════════════════════════════════════════════
// 3. orderPaymentConfirmed — payment received, we prepare and ship
// ════════════════════════════════════════════════════════════════════════════
export function orderPaymentConfirmed(order: Order): { subject: string; html: string } {
  const firstName = greetingName(order);
  const inner = `
    ${heading("✓ Payment received", `${firstName}, your payment is confirmed.`, order.orderNumber)}
    <p style="color:${C.muted};font-size:15px;line-height:1.7;margin:0 0 16px;">
      Thanks — your payment is confirmed. We'll ship your order to:
    </p>
    ${addressBlock(order)}
    <p style="color:${C.muted};font-size:15px;line-height:1.7;margin:0 0 22px;">
      If anything needs correcting, just reply to this email before we dispatch.
    </p>
    ${itemsTable(order, null)}
    <p style="color:${C.muted};font-size:13px;line-height:1.6;margin:0;">
      ${DISPATCH_LINE} We'll email you a tracking number as soon as it ships.
      ${DELIVERY_LINE}
    </p>`;

  return {
    subject: `${firstName}, payment confirmed — we're preparing your order`,
    html: layout(inner, "Payment confirmed — we're preparing your order."),
  };
}

// ════════════════════════════════════════════════════════════════════════════
// 4. orderShipped — dispatched, carrier + tracking number
// ════════════════════════════════════════════════════════════════════════════
export function orderShipped(
  order: Order,
  carrierLabel: string,
  trackingUrl: string | null,
): { subject: string; html: string } {
  const trackingNumber = escapeHtml(order.trackingNumber ?? "");
  const trackingValue = trackingUrl
    ? `<a href="${trackingUrl}" style="color:${C.accent};font-family:${MONO};font-size:15px;font-weight:700;word-break:break-all;text-decoration:none;">${trackingNumber}</a>`
    : `<span style="color:${C.ink};font-family:${MONO};font-size:15px;font-weight:700;word-break:break-all;">${trackingNumber}</span>`;

  const trackingBlock = `
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${C.panel};border:1px solid ${C.hairline};border-radius:10px;margin:0 0 24px;">
      <tr><td style="padding:18px 20px;">
        <p style="color:${C.muted};font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 12px;">
          Tracking
        </p>
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="font-size:14px;">
          <tr>
            <td style="padding:7px 0;border-bottom:1px solid ${C.hairline};color:${C.muted};width:130px;vertical-align:top;">Carrier</td>
            <td style="padding:7px 0;border-bottom:1px solid ${C.hairline};color:${C.text};font-weight:600;vertical-align:top;">${escapeHtml(carrierLabel)}</td>
          </tr>
          <tr>
            <td style="padding:7px 0;color:${C.muted};width:130px;vertical-align:top;">Tracking number</td>
            <td style="padding:7px 0;vertical-align:top;">${trackingValue}</td>
          </tr>
        </table>
      </td></tr>
    </table>`;

  const inner = `
    ${heading("✓ Shipped", `${greetingName(order)}, your order is on its way.`, order.orderNumber)}
    <p style="color:${C.muted};font-size:15px;line-height:1.7;margin:0 0 22px;">
      Your order has been dispatched. Use the tracking details below to follow its progress.
    </p>
    ${itemsTable(order, null)}
    ${trackingBlock}
    ${trackingUrl ? button(trackingUrl, "Track your parcel →") : ""}
    <p style="color:${C.muted};font-size:13px;line-height:1.6;margin:0;">
      ${DELIVERY_LINE} You can also follow the order at
      <a href="${SITE_URL}/account" style="color:${C.accent};text-decoration:none;font-weight:600;">noraalliance.com/account</a>.
    </p>`;

  return {
    subject: `Your NeuroDrive order ${order.orderNumber} has shipped`,
    html: layout(inner, `Your order ${order.orderNumber} has shipped.`),
  };
}

export function orderPaymentConfirmedOps(order: Order, paymentNote?: string): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: monospace; color: #2E3A3C; max-width: 600px; margin: 0 auto; padding: 32px 24px;">
  <h2 style="font-size: 18px; margin-bottom: 24px; color: #1E9C78;">✓ [NORA] Payment confirmed — ${order.orderNumber}</h2>
  <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
    <tr><td style="padding: 6px 0; color: #666; width: 160px;">Order</td><td>${order.orderNumber}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Name</td><td>${order.name}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Email</td><td><a href="mailto:${order.email}">${order.email}</a></td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Product</td><td>${order.productSlug} × ${order.quantity}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Total paid</td><td style="font-weight: bold; color: #1E9C78;">$${(order.totalPrice / 100).toFixed(2)}</td></tr>
    ${paymentNote ? `<tr><td style="padding: 6px 0; color: #666;">Payment note</td><td style="color: #B45309;">${escapeHtml(paymentNote)}</td></tr>` : ""}
    <tr><td style="padding: 6px 0; color: #666;">Address</td><td>${order.address}, ${order.city}${order.stateRegion ? ", " + order.stateRegion : ""}, ${order.postalCode}, ${order.country}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Phone</td><td>${order.phone}</td></tr>
    ${order.note ? `<tr><td style="padding: 6px 0; color: #666;">Note</td><td>${order.note}</td></tr>` : ""}
  </table>
  <p style="margin-top: 24px; font-size: 12px; color: #999;">Action required: fulfil and ship this order.</p>
</body>
</html>`;
}

export function partnerLoginLink({
  loginUrl,
  expiresInMinutes,
}: {
  loginUrl: string;
  expiresInMinutes: number;
}): { subject: string; html: string } {
  return {
    subject: "Your NORA partner sign-in link",
    html: `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: 'Space Grotesk', Arial, sans-serif; color: #2E3A3C; max-width: 560px; margin: 0 auto; padding: 40px 24px;">
  <p style="font-family: monospace; font-size: 11px; color: #1E9C78; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 24px;">NORA Partners</p>
  <p style="color: #2E3A3C; margin-bottom: 24px;">Use the button below to sign in to your partner dashboard. The link works once and expires in ${expiresInMinutes} minutes.</p>
  <p style="margin-bottom: 24px;"><a href="${loginUrl}" style="display: inline-block; padding: 12px 20px; background: #1E9C78; color: #FFFFFF; text-decoration: none; border-radius: 2px; font-weight: 600;">Sign in</a></p>
  <p style="font-size: 13px; color: #999;">If you did not ask for this, you can ignore this email.</p>
</body>
</html>`,
  };
}

const ATTRIBUTION_LABELS: Record<string, string> = {
  link: "link (?ref cookie)",
  code: "code (typed at checkout)",
};

// ADR 0023 — ops-only: who referred the order and what it costs. Always rendered, so a missing
// row never has to be read as "no affiliate". Never put this in a customer email.
function affiliateBlock(order: NewOrder, affiliateName: string | null): string {
  const header = `<tr><td colspan="2" style="padding: 16px 0 6px; font-weight: bold; border-top: 1px solid #e5e5e0;">Affiliate</td></tr>`;
  if (!order.affiliateId) {
    return `${header}
    <tr><td style="padding: 4px 0; color: #666; width: 160px;">Affiliate</td><td style="color: #999;">— (no affiliate)</td></tr>`;
  }
  const who = escapeHtml(`${order.promoCode ?? order.affiliateId}${affiliateName ? ` (${affiliateName})` : ""}`);
  const source = order.attributionSource
    ? ATTRIBUTION_LABELS[order.attributionSource] ?? escapeHtml(order.attributionSource)
    : "—";
  const rate = order.commissionRateSnapshotBps != null ? ` at ${order.commissionRateSnapshotBps / 100}%` : "";
  return `${header}
    <tr><td style="padding: 4px 0; color: #666; width: 160px;">Affiliate</td><td style="font-weight: bold; color: #1E9C78;">${who}</td></tr>
    <tr><td style="padding: 4px 0; color: #666;">Attributed via</td><td>${source}</td></tr>
    <tr><td style="padding: 4px 0; color: #666;">Buyer discount</td><td>${(order.affiliateDiscountBps ?? 0) / 100}% (replaces crypto/referral discounts)</td></tr>
    <tr><td style="padding: 4px 0; color: #666;">Commission</td><td>${formatPrice(order.commissionAmountCents ?? 0)}${rate} — earned only once the order is paid</td></tr>`;
}

export function orderAlertOps(order: NewOrder, affiliateName: string | null = null): string {
  const trafficColor =
    order.trafficType === "paid" ? "#dc2626" :
    order.trafficType === "referral" ? "#1E9C78" :
    "#666";

  const trafficBlock = `
    <tr><td colspan="2" style="padding: 16px 0 6px; font-weight: bold; border-top: 1px solid #e5e5e0;">Traffic</td></tr>
    <tr><td style="padding: 4px 0; color: #666; width: 160px;">Type</td><td style="font-weight: bold; color: ${trafficColor};">${(order.trafficType ?? "direct").toUpperCase()}</td></tr>
    ${order.utmSource   ? `<tr><td style="padding: 4px 0; color: #666;">Source</td><td>${order.utmSource}</td></tr>` : ""}
    ${order.utmMedium   ? `<tr><td style="padding: 4px 0; color: #666;">Medium</td><td>${order.utmMedium}</td></tr>` : ""}
    ${order.utmCampaign ? `<tr><td style="padding: 4px 0; color: #666;">Campaign</td><td>${order.utmCampaign}</td></tr>` : ""}
    ${order.utmContent  ? `<tr><td style="padding: 4px 0; color: #666;">Ad set</td><td>${order.utmContent}</td></tr>` : ""}
    ${order.utmTerm     ? `<tr><td style="padding: 4px 0; color: #666;">Creative</td><td>${order.utmTerm}</td></tr>` : ""}
  `;

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: monospace; color: #2E3A3C; max-width: 600px; margin: 0 auto; padding: 32px 24px;">
  <h2 style="font-size: 18px; margin-bottom: 24px;">[NORA] New order — ${order.paymentMethod.toUpperCase()}</h2>
  <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
    <tr><td style="padding: 6px 0; color: #666; width: 160px;">Order number</td><td style="font-weight: bold;">${order.orderNumber}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Ref</td><td>${order.id}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Time</td><td>${new Date().toISOString()}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Name</td><td>${order.name}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Email</td><td><a href="mailto:${order.email}">${order.email}</a></td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Phone</td><td>${order.phone}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Address</td><td>${order.address}, ${order.city}${order.stateRegion ? ", " + order.stateRegion : ""}, ${order.postalCode}, ${order.country}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Product</td><td>${order.productSlug} × ${order.quantity}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Payment</td><td>${order.paymentMethod}${order.cryptoDiscountPct ? ` (${order.cryptoDiscountPct}% discount)` : ""}</td></tr>
    <tr><td style="padding: 6px 0; color: #666;">Total</td><td style="font-weight: bold;">${formatPrice(order.totalPrice)}</td></tr>
    ${order.promoCode ? `<tr><td style="padding: 6px 0; color: #666;">Promo code</td><td>${order.promoCode}</td></tr>` : ""}
    ${order.referralCodeUsed ? `<tr><td style="padding: 6px 0; color: #666;">Referral code</td><td style="color: #1E9C78;">${order.referralCodeUsed} (${order.referralDiscountPct}% off)</td></tr>` : ""}
    ${order.discountLedgerId ? `<tr><td style="padding: 6px 0; color: #666;">Reward used</td><td style="color: #1E9C78;">${order.discountLedgerId}</td></tr>` : ""}
    ${order.note ? `<tr><td style="padding: 6px 0; color: #666;">Note</td><td>${order.note}</td></tr>` : ""}
    ${affiliateBlock(order, affiliateName)}
    ${trafficBlock}
  </table>
</body>
</html>`;
}

// A NowPayments IPN where crypto arrived but the payment is not one the webhook may mark paid
// (wrong status, or an underpayment below tolerance). The funds may sit in NowPayments custody
// uncredited, so a human checks the dashboard and decides.
export function ipnDepositAlertOps(ipn: {
  orderNumber: string | null;
  status: string | null;
  paymentId: string | null;
  actuallyPaid: string | null;
  payAmount: string | null;
  payCurrency: string | null;
  priceAmountUsd: string | null;
  paidRatio: number;
  toleranceRatio: number;
}): { subject: string; html: string } {
  const v = (value: string | null) => escapeHtml(value ?? "?");
  const shortfall =
    ipn.status === "partially_paid"
      ? `<p>Received <strong>${(ipn.paidRatio * 100).toFixed(1)}%</strong> of the requested ${v(ipn.payAmount)} ${v(ipn.payCurrency)}, below the ${(ipn.toleranceRatio * 100).toFixed(0)}% auto-accept threshold. Decide: ask for a top-up, or refund.</p>`
      : "";
  return {
    subject: `⚠ [NORA] NowPayments ${ipn.status ?? "unknown status"} with funds — ${ipn.orderNumber ?? "unknown order"}`,
    html: `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: monospace; color: #2E3A3C; max-width: 600px; margin: 0 auto; padding: 32px 24px;">
  <h2 style="font-size: 18px; margin-bottom: 16px; color: #B91C1C;">⚠ NowPayments deposit on a payment that was NOT auto-confirmed</h2>
  <p>Order <strong>${v(ipn.orderNumber)}</strong> — status <strong>${v(ipn.status)}</strong></p>
  <p>payment_id: ${v(ipn.paymentId)} · actually_paid: ${v(ipn.actuallyPaid)} ${v(ipn.payCurrency)} · expected: $${v(ipn.priceAmountUsd)}</p>
  ${shortfall}
  <p>The order was left unpaid. Check the NowPayments dashboard; if the money is there, mark the order paid in /admin (or open a NowPayments support ticket).</p>
</body>
</html>`,
  };
}
