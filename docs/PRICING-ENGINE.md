# JasDor Pricing Engine

## Purpose

JasDor separates the supplier cost, voucher adjustment, service fee, selling price, and profit. The customer-facing catalog must never pretend a demo price is a live supplier price.

## Price components

| Field | Meaning |
|---|---|
| `costPrice` | Supplier's base cost for the selected outlet and product |
| `voucherDiscount` | Discount actually applied by the supplier |
| `voucherFee` | Fee charged to obtain/use the voucher |
| `serviceFee` | Other supplier-side cost |
| `netCost` | `costPrice - voucherDiscount + voucherFee + serviceFee` |
| `sellingPrice` | Price charged to the customer |
| `profit` | `sellingPrice - netCost` |

All values are integer rupiah. Do not calculate profit if cost is unknown.

## Selling-price strategies

- Fixed margin: `sellingPrice = netCost + marginValue`
- Percentage margin: `sellingPrice = netCost + (netCost * marginValue / 100)`
- Fixed selling price: explicitly set `sellingPrice`; profit is calculated from net cost.

## Price source and trust

- `manual`: entered by an authorized admin; requires confirmation.
- `imported`: imported from a controlled file; requires confirmation.
- `estimate`: indicative only; must not be presented as final.
- `provider`: returned by an authorized supplier API; still expires and must be revalidated at order submission.

A customer browser is not a trusted source for cost, discount, margin, availability, or final totals. The backend must recalculate the quote and store a price snapshot on each order.

## Outlet-specific pricing

A price is keyed by `outletId + productId + variantIds`. Do not assume the same product has the same cost at every outlet. Variants and add-ons must be priced separately when the supplier charges for them.

## Checkout safeguards

1. Fetch or load the latest permitted price for the selected outlet.
2. Check quote expiry and product availability.
3. Recalculate net cost and selling price on the server.
4. Apply the configured margin policy.
5. Show the customer the confirmed selling total.
6. Store a snapshot of cost, voucher, fees, selling price, and provider reference.
7. If the quote is missing, stale, or unavailable, pause the order for admin confirmation. Never silently fall back to an old live price.

## Current repository status

The current Vite app is a frontend prototype with static catalog data and WhatsApp handoff. The pricing domain in `src/domain/pricing.ts` defines the calculation rules, but it is not a secure production pricing backend or a supplier integration. A server API, database, admin authentication, audit log, and provider credentials are still required for live synchronization.
