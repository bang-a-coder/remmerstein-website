// Runs from the Mac. The code lives here, but everything heavy runs on clozet.
//
//   bun run dev              sync, start the server on clozet, re-sync on save
//   bun run sync             sync and make sure the server is up
//   bun run remote <cmd>     sync, then run <cmd> in the repo on clozet

import { spawnSync } from "node:child_process";
import { watch } from "node:fs";

const HOST = "nikitas@100.64.0.9";
const REMOTE_DIR = "remmerstein";
const BUN_DIR = "$HOME/remmerstein-dev/bun";
const PORT = 4410;
const LOG = "$HOME/remmerstein-dev/vite.log";

const EXCLUDES = ["node_modules", ".svelte-kit", "build", ".git", ".DS_Store", "static/media", "tests/output"];

function ssh(command: string) {
  return spawnSync("ssh", ["-o", "BatchMode=yes", HOST, `export PATH=${BUN_DIR}:$PATH; cd ~/${REMOTE_DIR} && ${command}`], {
    stdio: "inherit",
  }).status ?? 1;
}

function sync() {
  const args = ["-az", "--delete", ...EXCLUDES.flatMap((e) => ["--exclude", e]), "./", `${HOST}:${REMOTE_DIR}/`];
  const { status } = spawnSync("rsync", args, { stdio: "inherit" });
  if (status !== 0) throw new Error(`rsync failed with status ${status}`);
}

function startServer() {
  // The server outlives this script, so it can be left running on clozet.
  ssh(
    `(ss -tln | grep -q :${PORT} && echo "dev server already running") || ` +
      `(setsid nohup bun --bun node_modules/vite/bin/vite.js dev --host 100.64.0.9 --port ${PORT} --strictPort > ${LOG} 2>&1 < /dev/null & ` +
      `echo "dev server started")`,
  );
  console.log(`http://clozet.ts.convex.works:${PORT}`);
}

const [command, ...rest] = process.argv.slice(2);

sync();

if (command === "run") {
  process.exit(ssh(rest.join(" ")));
}

startServer();

if (command === "sync") process.exit(0);

let timer: ReturnType<typeof setTimeout> | undefined;
watch(".", { recursive: true }, (_event, file) => {
  if (!file || EXCLUDES.some((e) => file === e || file.startsWith(`${e}/`))) return;
  clearTimeout(timer);
  timer = setTimeout(sync, 80);
});
console.log("watching for changes");
