# Photo Companion

This workspace contains the SolidJS app for planning outdoor and cityscape photography. Its filterable timeline combines Sun and Moon events, city lighting, and St. Petersburg drawbridge schedules. The app also predicts eclipses and estimates an object's height from its shadow.

[Workspace setup and contributing](../../README.md)

## App code

Pages live in `src/pages`, feature code in `src/features`, and shared UI in `src/shared/ui`.

## Deployment and offline use

GitHub Actions deploys the app to Vercel. The service worker caches the production build so the app can open offline. [Deployment workflow](../../.github/workflows/deploy-vercel-production.yaml) · [Service worker guide](src/features/service-worker/README.md)
