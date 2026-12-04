# Supplier Provider Integration

## Why a provider adapter is needed

Automatic supplier-price synchronization requires a supplier that explicitly offers an API or partner integration and authorizes this use. The public brand website or mobile app is not automatically an API.

## Required provider capabilities

Before claiming live synchronization, verify that the provider contract supports:

- outlet and product identifiers;
- variant and add-on pricing;
- voucher eligibility and actual discount;
- voucher acquisition or redemption fees;
- availability/stock;
- quote expiry or price refresh;
- order creation and order status;
- cancellation/refund rules;
- authentication, rate limits, and webhook signatures.

## Secure architecture

```text
Customer Web App
      |
      v
JasDor Backend API  ---- Database (outlets, catalog, price snapshots, orders)
      |
      v
Provider Adapter
      |
      v
Authorized Supplier API
```

API keys and provider credentials must remain on the server. Never put secrets in Vite variables prefixed with `VITE_`, browser JavaScript, or GitHub.

## Safe fallback

If no authorized provider API exists, use an admin-managed price book or controlled CSV import. Mark prices with their source and last-updated time. Expired or uncertain prices must be labelled as estimates and require admin confirmation before payment.

## Current status

No provider credentials or official API specification have been supplied for this repository. Therefore no live synchronization is claimed or simulated. The TypeScript provider contract is defined in `src/domain/pricing-provider.ts` for a future authorized integration.
