# Contributing to JasDor

Thanks for considering a contribution!

## Issues
- Search existing issues before opening a new one.
- Include the problem, reproduction steps, and expected behavior.
- For UI issues, include browser/device details and screenshots.

## Pull requests
1. Keep changes focused and explain the reason.
2. Never commit credentials, API keys, private phone numbers, or customer data.
3. Do not add unverified outlet addresses, coordinates, prices, or hours as confirmed facts.
4. Preserve the distinction between demo data and live/verified data.
5. Include screenshots for visual changes when possible.
6. Report actual test results; do not claim checks passed unless run.

## Local checks
```bash
npm install
npm run build
```
If a check cannot be run, state that clearly.

## Provider integrations
Use documented and authorized APIs only. Keep credentials on the server. Never reverse-engineer private mobile-app endpoints or expose secrets in browser code.

By submitting a contribution, you agree that your contribution is provided under the repository's MIT License.
