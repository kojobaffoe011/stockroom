// PostToolUse: format the edited file with the project's Prettier. Non-blocking, silent on failure.
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

try {
  const input = JSON.parse(readFileSync(0, "utf8"));
  const file = String(input.tool_input?.file_path ?? "");
  const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
  const prettier = join(root, "node_modules", ".bin", "prettier");
  if (/\.(tsx?|mjs|js|json|css|md)$/.test(file) && existsSync(file) && existsSync(prettier)) {
    execFileSync(prettier, ["--write", "--log-level", "silent", file], { stdio: "ignore" });
  }
} catch {
  // never block on formatting problems
}
process.exit(0);
