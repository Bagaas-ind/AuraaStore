# Release Checklist

Use this checklist before tagging a public release or deploying a customized business instance.

## Repository quality
- [x] CI passes on Node.js 20 and 22 (latest successful run: commit `793b7cc`).
- [x] Production build succeeds from a clean `npm ci`.
- [ ] README setup and deployment commands are current.
- [ ] License, contribution guide, and security policy are present.
- [ ] No secrets, personal customer data, or unauthorized brand assets are committed.

## Starter customization
- [ ] Business name and WhatsApp destination are configured.
- [ ] Unused demo brands, cinema flow, and demo copy are removed or replaced.
- [ ] Every outlet address, region, coordinate, map query, and operating hour is verified.
- [ ] Every product name, variant, image, price, and source is reviewed.
- [ ] Images have permission to be used and meaningful alt text.
- [x] Mobile light/dark and desktop browser screenshots are generated and visually reviewed; repeat after business-specific styling changes.

## Order workflow
- [x] Browser smoke test covers outlet selection and empty-search fallback. Manual region/GPS permission testing remains required.
- [ ] Test GPS permission allowed, denied, and unsupported.
- [x] Browser smoke test covers product customization, quantity increase/decrease, empty-cart state, and cart persistence after reload. Recheck on a real device after customization.
- [x] Browser smoke test covers delivery address validation.
- [ ] Test WhatsApp message content and destination on a real device after configuring the business number.
- [x] Admin process for price, stock, accepted payment methods, cancellation, and fulfillment is documented. Payment instructions are sent manually after order confirmation; no gateway is expected. Payment instructions are sent manually after order confirmation; no gateway is expected.

## Production boundary
- [ ] Do not advertise real-time outlet data, live stock, automated online payment, admin dashboard, or automated fulfillment unless implemented and tested.
- [ ] Add a trusted backend before storing customer accounts, orders, payment state, or provider credentials.
- [ ] Add privacy policy, terms, retention policy, and refund policy for the business.
- [ ] Confirm brand names, logos, photos, and outlet data may legally be used.
