# PLAN

> Read this first every session. Update it at the end of every task. Keep it short.

## Current state
- **Phase:** 0 — Foundation
- **Next task:** 0.1
- **Last session:** (none yet)
- **Open questions:** see bottom

## Rules for this file
- One task = one TDD slice small enough to finish in one focused session.
- Task format: `[ ] id — outcome (test that proves it)`.
- When done, tick the box and write one line of what was decided or learned. Do not narrate.

## Phase 0 — Foundation
- [ ] 0.1 — Create Next.js app (TS strict, Tailwind, pnpm), Vitest + Testing Library + Playwright configured, one passing smoke test, CI script running test/typecheck/lint
- [ ] 0.2 — Postgres via docker-compose, Drizzle configured, `db:migrate` and `db:reset-test` working, integration test helper that gives each test a clean DB
- [ ] 0.3 — Auth + sessions (owner/employee), `requireRole()` helper, shop-scoped session. Tests: unauthenticated rejected, employee rejected from owner actions
- [ ] 0.4 — Seed script: one shop, one owner, two employees

## Phase 1 — Stock and sales (usable in the shop)
- [ ] 1.1 — Unit conversion in `domain/units`: crates+bottles ⇄ base units, formatting, pack-size validation
- [ ] 1.2 — Products CRUD (owner): name, pack size, cost, wholesale, retail, low-stock level. Employee DTO hides cost
- [ ] 1.3 — Stock movement ledger + `currentStock()`; types: opening, purchase, sale, adjustment, void
- [ ] 1.4 — Opening stock: CSV import (validation errors per row) and guided stocktake entry
- [ ] 1.5 — Record sale: multi-line cart, crates/bottles, payment method (cash/momo/credit), cost snapshot per line, blocks selling more than in stock (owner override logged)
- [ ] 1.6 — Price rule: employees choose wholesale/retail only; custom price needs owner or is flagged
- [ ] 1.7 — Availability screen: fast search, quantity, In stock / Low / Out (employee view)
- [ ] 1.8 — Adjustments with required reason; audit log entries for sale/adjust/void/edit
- [ ] 1.9 — Void/edit sale (owner only) creating reversing movements, never deleting
- [ ] 1.10 — Stocktake + variance report (expected vs counted, per product, per counter)
- [ ] 1.11 — End-of-day summary: expected cash vs momo, entered counted amounts, difference
- [ ] 1.12 — Owner dashboard: stock value (qty × weighted avg cost), in/out week+month, low-stock list
- [ ] 1.13 — e2e: employee sells → owner sees stock drop and day summary
- [ ] **Gate:** run in parallel with the notebook for 2 weeks. Fix mismatches before Phase 2.

## Phase 2 — Credit and purchasing
- [ ] 2.1 — Customers + customer ledger (credit sale creates balance, payments reduce it, partial payments)
- [ ] 2.2 — "Who owes me" list with age of debt
- [ ] 2.3 — Suppliers + supplier ledger (what she owes, payments made)
- [ ] 2.4 — Purchase order: pending → received (actual quantities) → discrepancy vs ordered → owner approves → stock movements created
- [ ] 2.5 — Weighted average cost updated on approved receipt
- [ ] 2.6 — Opening balances for customers and suppliers

## Phase 3 — Insight
- [ ] 3.1 — Revenue and gross profit by month/year
- [ ] 3.2 — Top sellers, slow movers
- [ ] 3.3 — Restock suggestions from sales velocity
- [ ] 3.4 — Expense log + true profit
- [ ] 3.5 — Excel export

## Out of scope (do not build)
Multi-shop/super-admin UI, empties/deposits, barcode, invoicing/receipts, expiry dates, offline mode, integrations.

## Open questions
- Auth library choice (Auth.js vs Better Auth vs simple session) — decide in 0.3, ask owner of project
- Hosting target (Vercel + managed Postgres vs VPS) — decide before first real deploy
- Are MoMo payments confirmed manually (enter reference) or ignored in v1? Default: manual reference field
- Currency/locale display: GH₵, English. Confirm with both employees
