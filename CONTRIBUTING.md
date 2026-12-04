# Contributing to JasDor

Thanks for considering a contribution!

## Before opening an issue

- Search existing issues to avoid duplicates.
- Include a clear problem statement and steps to reproduce.
- For UI issues, include device/browser details and screenshots.

## Pull request guidelines

1. Keep changes focused and explain why they are needed.
2. Do not commit credentials, API keys, private phone numbers, or customer data.
3. Do not add unverified outlet addresses, coordinates, prices, or operating hours as confirmed facts.
4. Preserve the distinction between demo data and live/verified data.
5. Include screenshots for visual changes when possible.
6. Run the checks below and report the actual results.

## Local checks

```bash
npm install
npm run build
```

If a check cannot be run, state that clearly in the pull request. Do not claim tests passed without running them.

## Provider integrations

Only use documented and authorized APIs. Keep provider credentials on the server. Never reverse-engineer private mobile-app endpoints or expose secrets in browser code.

## License

By submitting a contribution, you agree that your contribution is provided under the repository's MIT License.
