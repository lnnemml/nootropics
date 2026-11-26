// Wallet addresses printed in the manual-payment email. Anton chose the same wallets as
// isrib-next (2026-11-26); ported from isrib-next
// (src/lib/email/payment-details.ts). DO NOT ALTER by hand: funds sent to a mistyped
// address are unrecoverable. Manual-payment coordination only (ADR 0005: no card fields,
// no Pay-Now, no Stripe).

export const USDT_TRC20_ADDRESS = "TDRnCaDUQQDRsZEQbBtMPKxa7MgHzuW5re";

export const BTC_ADDRESS = "bc1q4ujd2mfp6t6lcu3p2vlj4dxzs6rxhzzlcrh07m";

export const LTC_ADDRESS = "ltc1q27awh06ddvgma7pafsdk3sg5kny8f099zmewk7";

// Inbox that customer replies (payment screenshots, other-method requests) go to. Anton's
// choice, 2026-11-26.
export const ORDERS_INBOX = "noraalliance@protonmail.com";
