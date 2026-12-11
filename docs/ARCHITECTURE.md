# Architecture

## Layout
```
src/
  app/                 Next.js routes, layouts, server actions (thin)
    (owner)/           owner-only pages
    (staff)/           sales + availability screens (mobile-first)
  domain/              PURE business logic, no IO. Most unit tests live here
    units/ money/ stock/ sales/ credit/ purchasing/ stocktake/
  server/
    db/                Drizzle schema, migrations, client
    repos/             data access, always shop-scoped
    auth/              session, requireRole()
    dto/               role-specific mappers (employee DTOs omit cost/profit)
  components/          UI components
  lib/                 small shared helpers (format, zod schemas)
tests/
  integration/         real Postgres, per-test clean DB
  e2e/                 Playwright, few and slow
docs/
.claude/
```

## Layer rules
`app` → `server` → `domain`. `domain` imports nothing from `server`, `app`, or `next/*`.
Server Action shape: parse input (Zod) → `requireRole()` → repo/domain call → map to DTO.

## Test strategy (cheapest first)
| Layer | Tool | Share |
|---|---|---|
| domain (units, money, stock math, credit, cost) | Vitest, no DB | ~60% |
| server (repos, actions, tenancy, role DTOs) | Vitest + real Postgres | ~25% |
| components (behaviour) | Testing Library | ~10% |
| e2e critical paths | Playwright | ~5% |

Each integration test must include a tenancy check where relevant: data from another `shop_id` is never returned.

## UI notes
Mobile-first, big tap targets, sale screen reachable in 2 taps, favourites/recent products at top, search is instant and client-filtered after first load. PWA manifest for home-screen install. Online-only (shop has reliable power/internet).

## Environments
`.env.local` for dev (never committed), `.env.test` for tests. Postgres via docker-compose locally.
