// Starts the production server the same way deployment does: the standalone output.
// Copies static assets next to it first, as the Next.js docs require for `output: "standalone"`.
import { cpSync, existsSync } from "node:fs";
import { spawn } from "node:child_process";

const dist = process.env.NEXT_DIST_DIR || ".next";
const standalone = `${dist}/standalone`;
if (!existsSync(`${standalone}/server.js`)) {
  console.error("No standalone build found. Run `npm run build` (or `npm run build:lh`) first.");
  process.exit(1);
}
cpSync(`${dist}/static`, `${standalone}/${dist}/static`, { recursive: true });
if (existsSync("public")) cpSync("public", `${standalone}/public`, { recursive: true });
const child = spawn("node", [`${standalone}/server.js`], { stdio: "inherit", env: process.env });
child.on("exit", (code) => process.exit(code ?? 0));
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));
