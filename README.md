# Wholesale Platform Frontend

Vue 3 + TypeScript + Quasar frontend for the Wholesale Purchasing Platform API.

## Run

```powershell
npm install
npm run dev
```

The app uses hash routing:

```text
http://127.0.0.1:5173/#/login
http://127.0.0.1:5173/#/
```

Set the backend URL with:

```powershell
Copy-Item .env.example .env.local
```

```env
VITE_API_BASE_URL=http://localhost:5000
```

## Architecture

```text
src/
  domain/          Business entities, policies, and stable domain types.
  application/     Use cases and ports. No Vue, no fetch, no browser APIs.
  infrastructure/  HTTP, JWT decoding, token storage, runtime config.
  presentation/    Vue components, view-model composables, formatting.
  pages/           Route-level login and workspace pages.
  router/          Vue Router configuration.
  app/             Composition root and dependency injection keys.
```

Dependency direction is inward:

```text
presentation -> application -> domain
infrastructure -> application -> domain
app -> all layers for composition only
```

The application layer depends on abstractions such as `ProductRepository`,
`OrderRepository`, `AuthGateway`, and `TokenStorage`. Infrastructure implements
those abstractions with `fetch`, `localStorage`, and JWT decoding.
