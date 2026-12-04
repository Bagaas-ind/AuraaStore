# Security Policy

## Supported versions

Security fixes are applied to the latest code on the default branch. This repository is an open-source frontend starter, not a hosted order-processing service.

## Reporting a vulnerability

Please do not publish exploitable details in a public issue. Use GitHub's private vulnerability reporting for this repository when available. Include the affected file/version, impact, and reproducible steps. If private reporting is unavailable, contact the repository maintainer privately through the contact method listed on the GitHub profile.

## Important deployment guidance

- Never commit API keys, provider credentials, payment secrets, private phone numbers, or production customer data.
- Browser-side values are public. Do not put secrets in Vite variables prefixed with `VITE_`.
- WhatsApp checkout is a customer message handoff, not a secure payment or order API.
- Recalculate prices, validate stock, authenticate admins, and verify payment webhooks on a trusted backend before production use.
- Treat all customer input as untrusted and apply server-side validation in any backend integration.
