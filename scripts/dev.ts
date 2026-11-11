// Runs from the Mac. The code lives here, but everything heavy runs on clozet.
//
//   bun run preview          sync and build. The site is at http://100.64.0.9:4410
//   bun run dev              sync, start Vite on port 4411, re-sync on save
//   bun run sync             sync only
//   bun run pull             copy clozet's build/ here, to deploy from this machine
//   bun run remote <cmd>     sync, then run <cmd> in the repo on clozet

import { spawnSync } from "node:child_process";
import { watch } from "node:fs";

const HOST = "nikitas@100.64.0.9";
const IP = "100.64.0.9";
const REMOTE_DIR = "remmerstein";
const BUN_DIR = "$HOME/remmerstein-dev/bun";
const PREVIEW_PORT = 4410;
const DEV_PORT = 4411;
const LOGS = "$HOME/remmerstein-dev";

const EXCLUDES = ["node_modules", ".svelte-kit", ".wrangler", "build", ".git", ".DS_Store", "static/media", "tests/output"];

function ssh(command: string) {
  return (
    spawnSync("ssh", ["-o", "BatchMode=yes", HOST, `export PATH=${BUN_DIR}:$PATH; cd ~/${REMOTE_DIR} && ${command}`], {
      stdio: "inherit",
    }).status ?? 1
  );
}

function rsync(...args: string[]) {
  const { status } = spawnSync("rsync", ["-az", "--delete", ...args], { stdio: "inherit" });
  if (status !== 0) throw new Error(`rsync failed with status ${status}`);
}

function sync() {
  rsync(...EXCLUDES.flatMap((e) => ["--exclude", e]), "./", `${HOST}:${REMOTE_DIR}/`);
}

// Both servers outlive this script, so they keep running on clozet.
function startInBackground(port: number, command: string, log: string) {
  ssh(`ss -tln | grep -q :${port} || (setsid nohup ${command} > ${LOGS}/${log} 2>&1 < /dev/null &)`);
  console.log(`http://${IP}:${port}`);
}

const [command, ...rest] = process.argv.slice(2);

if (command === "pull") {
  rsync(`${HOST}:${REMOTE_DIR}/build/`, "build/");
  process.exit(0);
}

sync();

if (command === "sync") process.exit(0);
if (command === "run") process.exit(ssh(rest.join(" ")));

if (command === "preview") {
  const status = ssh(`bun --bun run build > ${LOGS}/build.log 2>&1 || (tail -20 ${LOGS}/build.log; exit 1)`);
  if (status !== 0) {
    console.error("build failed, the preview still shows the previous build");
    process.exit(status);
  }
  startInBackground(PREVIEW_PORT, "bun scripts/serve.ts", "serve.log");
  process.exit(0);
}

startInBackground(
  DEV_PORT,
  `bun --bun node_modules/vite/bin/vite.js dev --host ${IP} --port ${DEV_PORT} --strictPort`,
  "vite.log",
);

let timer: ReturnType<typeof setTimeout> | undefined;
watch(".", { recursive: true }, (_event, file) => {
  if (!file || EXCLUDES.some((e) => file === e || file.startsWith(`${e}/`))) return;
  clearTimeout(timer);
  timer = setTimeout(sync, 80);
});
console.log("watching for changes");
