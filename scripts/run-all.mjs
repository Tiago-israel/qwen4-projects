// Executa um comando npm em cada subprojeto, em sequência.
//
// Uso:
//   node scripts/run-all.mjs install
//   node scripts/run-all.mjs run typecheck --if-present
//
// Cada subprojeto continua independente (próprio package.json e lockfile),
// pois eles usam versões diferentes de React/Vite.

import { existsSync } from "node:fs";
import { join } from "node:path";
import { projectDir, projects, run } from "./lib/shared.mjs";

const npmArgs = process.argv.slice(2);
if (npmArgs.length === 0) {
  console.error("Uso: node scripts/run-all.mjs <comando npm> [args...]");
  process.exit(1);
}

const failed = [];

for (const project of projects) {
  const cwd = projectDir(project);
  if (!existsSync(join(cwd, "package.json"))) {
    console.warn(`\n⚠ ${project.id}: package.json não encontrado, ignorando.`);
    continue;
  }

  console.log(`\n▶ ${project.id}: npm ${npmArgs.join(" ")}`);
  if (!run(`npm ${npmArgs.join(" ")}`, cwd)) failed.push(project.id);
}

if (failed.length > 0) {
  console.error(`\n✖ Falhou em: ${failed.join(", ")}`);
  process.exit(1);
}

console.log("\n✔ Concluído em todos os subprojetos.");
