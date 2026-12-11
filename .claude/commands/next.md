Start the next task from PLAN.md using strict TDD.

1. Read only `PLAN.md`. Take the first unticked task (or `$ARGUMENTS` if given). Read only the sections of `docs/DOMAIN.md` that task names (use Grep, not a full read).
2. State the task, the behaviours to test (a short list), and any ambiguity. If something in DOMAIN.md is unclear or contradictory, ask before coding.
3. Delegate writing the failing tests to the `test-writer` subagent. Run them and confirm they fail for the right reason. Commit as `test: ...`.
4. Implement the least code to go green. Do not modify the tests. Run only the relevant test file while iterating.
5. Refactor with tests green.
6. Run `pnpm test && pnpm typecheck && pnpm lint`, trimming output to failures.
7. Delegate a review to the `reviewer` subagent. Fix real findings.
8. Tick the task in `PLAN.md` with one line of what was decided or learned. Commit as `feat: ...`.
9. Stop. Do not start the next task in the same context.
