# src/server

Data access, auth, DTOs. Loaded only when working here.

- Repos take `shopId` as a required first argument and apply it to every query. A repo method without it does not exist.
- Server Actions and route handlers: Zod parse, `requireRole()`, repo or domain call, DTO map. Nothing else.
- Employee DTO mappers are allow-lists (pick fields), never deny-lists (omit fields).
- Ledger, audit and movement tables are insert-only. No `update` or `delete` in their repos.
- Wrap multi-row changes (sale plus movements, receipt approval) in one transaction.
- Integration tests use the real test DB helper and must cover tenancy and role checks.
