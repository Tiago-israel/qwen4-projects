// Gera o build completo do hub: o próprio hub em `dist/` e cada subprojeto em
// `dist/apps/<id>/`, de modo que tudo possa ser publicado como um site estático.
//
// Os subprojetos são compilados com `--base=./` (caminhos relativos), então
// funcionam em qualquer subpasta.

import { cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { projectDir, projects, root, run } from "./lib/shared.mjs";

const dist = join(root, "dist");

function fail(message) {
  console.error(`\n✖ ${message}`);
  process.exit(1);
}

// O build do hub esvazia `dist/`, por isso vem primeiro.
console.log("\n▶ hub: npm run build:hub");
if (!run("npm run build:hub", root)) fail("Falha ao compilar o hub.");

for (const project of projects) {
  const cwd = projectDir(project);

  // Em ambientes limpos (CI, Vercel) só as dependências da raiz foram instaladas.
  if (!existsSync(join(cwd, "node_modules"))) {
    const install = existsSync(join(cwd, "package-lock.json")) ? "npm ci" : "npm install";
    console.log(`\n▶ ${project.id}: ${install} (dependências não instaladas)`);
    if (!run(install, cwd)) fail(`Falha ao instalar as dependências de ${project.id}.`);
  }

  console.log(`\n▶ ${project.id}: npm run build -- --base=./`);
  if (!run("npm run build -- --base=./", cwd)) fail(`Falha ao compilar ${project.id}.`);

  const target = join(dist, "apps", project.id);
  rmSync(target, { recursive: true, force: true });
  cpSync(join(cwd, "dist"), target, { recursive: true });
}

console.log(`\n✔ Build completo em ${dist}`);
console.log("  Para ver o resultado: npm run preview");
