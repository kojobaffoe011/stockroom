# Stockroom

Inventory, sales, credit and purchasing app for a drinks wholesale shop in Accra (Darkuman). Owner + employees. Single shop now, multi-shop later (`shop_id` on every table).

Read on demand, not upfront: `PLAN.md` (current state + next task), `docs/DOMAIN.md` (business rules), `docs/ARCHITECTURE.md` (structure).

## Stack
Next.js (App Router) + TypeScript strict, one codebase for UI and backend. Postgres + Drizzle. Zod for all input. Vitest (unit + integration), Playwright (a few e2e). Tailwind. pnpm.

## Commands
- `pnpm test` — unit + integration (run this constantly)
- `pnpm test <path>` — one file; prefer this inside the TDD loop
- `pnpm test:e2e` — Playwright, only at phase end
- `pnpm typecheck` · `pnpm lint` · `pnpm db:migrate` · `pnpm db:reset-test`

## TDD loop (mandatory for all domain and server code)
1. Write ONE failing test for the next behaviour. Run it. Confirm it fails for the right reason.
2. Write the least code to pass. Run only that test file.
3. Refactor with tests green.
4. Run `pnpm test && pnpm typecheck && pnpm lint` before declaring a task done, then update `PLAN.md`.
Never write production code without a failing test first. Never edit a test to make it pass unless the requirement changed.
UI: test behaviour with Testing Library (what the user sees/does), not markup. No snapshot tests.

## Architecture rules
- Business logic lives in `src/domain/**` as pure functions (no DB, no Next imports). This is where most tests go.
- Data access in `src/server/**` (repositories). Server Actions / route handlers are thin: validate (Zod) → authorize → call domain/server → return.
- Every query is scoped by `shop_id` from the session, never from client input.
- Authorization is checked server-side per action via one `requireRole()` helper. Hiding a button is not security.
- Employees must never receive cost prices, profit, supplier data or audit logs in any response. Use separate DTO mappers; test them.

## Domain invariants (do not break; details in docs/DOMAIN.md)
- Money = integer pesewas (GH₵ × 100). Quantity = integer base units (bottles). Never floats.
- Stock is derived from an append-only `stock_movements` ledger. Never update a quantity column directly. Corrections are new movements.
- Each sale line stores the cost at time of sale, so past profit never changes.
- Voids and edits are owner-only and write to the audit log.

## Code style
- Small files, named exports, no `any`, no default exports except Next pages/layouts.
- Parse at the boundary (Zod), trust types inside.
- No new dependency without asking. Prefer the platform and what is already installed.
- No comments that restate code. Comment the *why* of business rules only.

## Working with tokens (important)
- Start every session by reading only `PLAN.md`. Do not scan the repo.
- Use Grep/Glob to find things; read files with offset/limit. Do not read whole files you only need a part of.
- Work one PLAN.md task per session or per focused chunk. Run `/clear` between unrelated tasks; `/compact` at ~60% context.
- Send test output through `| tail -40`-style trimming when it is long; read only failures.
- Delegate wide searches or reviews to subagents so the main context stays small.
- Do not paste large files, lockfiles or generated output into the conversation.
- Keep this file under ~100 lines. Move detail into `docs/` and reference it.

## Workflow tools (`.claude/`)
- `/next` runs one PLAN.md task end to end (tests first, implement, review, tick). `/catchup` rebuilds context after `/clear`. `/handoff` saves state before `/clear`.
- Subagents: `test-writer` (failing tests only), `reviewer` (read-only diff review). Hooks block `rm -rf`, force/main pushes, `.env` edits, and auto-format on save.
- Folder-level rules load on demand: `src/domain/`, `src/server/`, `src/components/` each have a short `CLAUDE.md`.

## Git
Small commits, one per green TDD cycle or task. Conventional commit messages (`feat:`, `test:`, `fix:`, `refactor:`). Never commit `.env*`.

## Ask first before
Changing the schema design in `docs/DOMAIN.md`, adding a dependency, changing auth, or deleting data/migrations.
