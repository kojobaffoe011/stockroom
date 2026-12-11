// PreToolUse guard. Exit 2 blocks the action and shows stderr to Claude.
// Hooks enforce rules deterministically; CLAUDE.md rules are only followed most of the time.
import { readFileSync } from "node:fs";

let input;
try {
  input = JSON.parse(readFileSync(0, "utf8"));
} catch {
  process.exit(0);
}

const tool = input.tool_name;
const args = input.tool_input ?? {};

const block = (reason) => {
  console.error(`Blocked: ${reason}`);
  process.exit(2);
};

if (tool === "Bash") {
  const cmd = String(args.command ?? "");
  if (/\brm\s+-[a-z]*(rf|fr)[a-z]*\b/i.test(cmd)) block("recursive force delete. Delete specific files instead.");
  if (/git\s+push\b.*(--force|\s-f\b)/.test(cmd)) block("force push.");
  if (/git\s+push\b.*\b(main|master)\b/.test(cmd)) block("direct push to main. Use a branch and PR.");
  if (/--no-verify/.test(cmd)) block("skipping hooks. Fix the failing check instead.");
  if (/\bdrop\s+(table|database|schema)\b/i.test(cmd)) block("destructive SQL. Write a reviewed migration and ask the owner.");
  if (/\b(cat|less|head|tail|grep)\b[^|;&]*\.env(\.local|\.test|\.production)?\b/.test(cmd)) block("reading .env files.");
}

if (tool === "Edit" || tool === "Write") {
  const p = String(args.file_path ?? "");
  const isEnv = /(^|\/)\.env(\.[\w-]+)?$/.test(p) && !p.endsWith(".env.example");
  if (isEnv) block("editing .env files. Update .env.example and tell the owner what to set.");
}

process.exit(0);
