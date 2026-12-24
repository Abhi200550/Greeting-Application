# Greeting-Application

## How it works

The clock hook owns the timer. The greeting rule maps local hours to labels. React selects the icon.

Start with [src/domain/greeting.ts](src/domain/greeting.ts).

## Build and verify

Use Node 24. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run build
```

The web output is in `dist/`. Check the 05:00, 12:00, 17:00 and 21:00 transitions.

The root amplify.yml builds the web client only. It does not create a backend, a database or a proxy. Keep local .env files out of Git.
