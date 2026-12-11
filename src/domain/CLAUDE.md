# src/domain

Pure business logic. Loaded only when working here.

- No imports from `server`, `app`, `next/*`, the DB, `Date.now()` or `Math.random()`. Take time and ids as parameters.
- Functions take plain data and return plain data. No classes, no side effects.
- Money: integer pesewas. Quantity: integer base units. Round only in `money/`.
- Test with Vitest, no mocks. Name tests after the rule in `docs/DOMAIN.md`.
- Invalid input returns a typed error result or throws a domain error. Never return `NaN` or silently clamp.
