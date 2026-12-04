# Release Checklist

Use this checklist before tagging a public release or deploying a customized business instance.

## Repository quality
- [ ] CI passes on Node.js 20 and 22.
- [ ] Production build succeeds from a clean `npm ci`.
- [ ] README setup and deployment commands are current.
- [ ] License, contribution guide, and security policy are present.
- [ ] No secrets, personal customer data, or unauthorized brand assets are committed.

## Starter customization
- [ ] Business name and WhatsApp destination are configured.
- [ ] Unused demo brands, cinema flow, and demo copy are removed or replaced.
- [ ] Every outlet address, region, coordinate, map query, and operating hour is verified.
- [ ] Every product name, variant, image, price, and source is reviewed.
- [ ] Images have permission to be used and meaningful alt text.
- [ ] Mobile and desktop layouts are manually checked.

## Order workflow
- [ ] Test outlet selection, search, region filtering, and manual location.
- [ ] Test GPS permission allowed, denied, and unsupported.
- [ ] Test product options, cart persistence, quantity changes, and empty cart.
- [ ] Test pickup and delivery validation.
- [ ] Test WhatsApp message content and destination on a real device.
- [ ] Admin process for price, stock, accepted payment methods, cancellation, and fulfillment is documented. Payment instructions are sent manually after order confirmation; no gateway is expected.

## Production boundary
- [ ] Do not advertise real-time outlet data, live stock, automated online payment, admin dashboard, or automated fulfillment unless implemented and tested.
- [ ] Add a trusted backend before storing customer accounts, orders, payment state, or provider credentials.
- [ ] Add privacy policy, terms, retention policy, and refund policy for the business.
- [ ] Confirm brand names, logos, photos, and outlet data may legally be used.
