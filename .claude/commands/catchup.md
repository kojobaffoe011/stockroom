Rebuild context after a /clear, cheaply.

1. Read `PLAN.md` only.
2. Run `git status --short` and `git log --oneline -10`.
3. Run `git diff --stat` for uncommitted work. Read only the files that the next task touches.
4. Reply in at most five lines: where we are, what is uncommitted, the next task. Then wait.
