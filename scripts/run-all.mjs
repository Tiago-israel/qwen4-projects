// Executa um comando npm em cada subprojeto, em sequência.
//
// Uso:
//   node scripts/run-all.mjs install
//   node scripts/run-all.mjs run build
//   node scripts/run-all.mjs run lint --if-present
//
// Cada subprojeto continua independente (próprio package.json e lockfile),
// pois eles usam versões diferentes de React/Vite.

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const projects = ["forecast", "pokeatlas", "restaurant-menu", "task-app"];

const npmArgs = process.argv.slice(2);
if (npmArgs.length === 0) {
  console.error("Uso: node scripts/run-all.mjs <comando npm> [args...]");
  process.exit(1);
}

const failed = [];

for (const project of projects) {
  const cwd = join(root, project);
  if (!existsSync(join(cwd, "package.json"))) {
    console.warn(`\n⚠ ${project}: package.json não encontrado, ignorando.`);
    continue;
  }

  console.log(`\n▶ ${project}: npm ${npmArgs.join(" ")}`);
  // Comando único com shell: necessário no Windows (npm.cmd) e evita o aviso
  // DEP0190 do Node, que ocorre ao passar array de args junto com `shell`.
  const result = spawnSync(`npm ${npmArgs.join(" ")}`, {
    cwd,
    stdio: "inherit",
    shell: true,
  });

  if (result.status !== 0) failed.push(project);
}

if (failed.length > 0) {
  console.error(`\n✖ Falhou em: ${failed.join(", ")}`);
  process.exit(1);
}

console.log("\n✔ Concluído em todos os subprojetos.");
