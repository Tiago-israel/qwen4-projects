// Sobe servidores de desenvolvimento, cada um na porta definida em hub.config.json.
//
// Uso:
//   node scripts/dev-all.mjs              # hub + todos os subprojetos
//   node scripts/dev-all.mjs forecast     # só o subprojeto indicado
//   node scripts/dev-all.mjs hub task-app # o hub e um subprojeto
//
// Ctrl+C encerra todos.

import { spawn, spawnSync } from "node:child_process";
import { config, projectDir, projects, root } from "./lib/shared.mjs";

const requested = process.argv.slice(2);

const all = [
  { id: "hub", cwd: root, port: config.hub.port },
  ...projects.map((p) => ({ id: p.id, cwd: projectDir(p), port: p.port })),
];

const unknown = requested.filter((id) => !all.some((t) => t.id === id));
if (unknown.length > 0) {
  console.error(`Projeto desconhecido: ${unknown.join(", ")}`);
  console.error(`Disponíveis: ${all.map((t) => t.id).join(", ")}`);
  process.exit(1);
}

const targets = requested.length === 0 ? all : all.filter((t) => requested.includes(t.id));
const width = Math.max(...targets.map((t) => t.id.length));

function pipeLines(stream, id, write) {
  let pending = "";
  stream.setEncoding("utf8");
  stream.on("data", (chunk) => {
    const lines = (pending + chunk).split(/\r?\n/);
    pending = lines.pop() ?? "";
    for (const line of lines) if (line.trim()) write(`[${id.padEnd(width)}] ${line}\n`);
  });
  stream.on("end", () => {
    if (pending.trim()) write(`[${id.padEnd(width)}] ${pending}\n`);
  });
}

const children = [];
let running = targets.length;

for (const target of targets) {
  const child = spawn(`npm run dev -- --port ${target.port} --strictPort`, {
    cwd: target.cwd,
    shell: true,
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NO_COLOR: "1", FORCE_COLOR: "0" },
  });
  children.push(child);

  pipeLines(child.stdout, target.id, (text) => process.stdout.write(text));
  pipeLines(child.stderr, target.id, (text) => process.stderr.write(text));

  child.on("exit", (code) => {
    if (code) console.error(`[${target.id.padEnd(width)}] encerrou com código ${code}`);
    if (--running === 0) process.exit(code ? 1 : 0);
  });
}

console.log("Servidores de desenvolvimento:");
for (const t of targets) console.log(`  ${t.id.padEnd(width)}  http://localhost:${t.port}/`);
console.log("Pressione Ctrl+C para encerrar.\n");

function shutdown() {
  for (const child of children) {
    if (child.exitCode !== null) continue;
    if (process.platform === "win32") {
      // `shell: true` cria uma árvore de processos; /T encerra todos.
      spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      child.kill("SIGTERM");
    }
  }
}

process.on("SIGINT", () => {
  shutdown();
  process.exit(0);
});
process.on("SIGTERM", () => {
  shutdown();
  process.exit(0);
});
