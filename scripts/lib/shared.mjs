// Código compartilhado pelos scripts: lê o registro de projetos (hub.config.json)
// e executa comandos.

import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

export const config = JSON.parse(readFileSync(join(root, "hub.config.json"), "utf8"));

/** Subprojetos registrados em hub.config.json. */
export const projects = config.projects;

export function projectDir(project) {
  return join(root, project.id);
}

/**
 * Executa um comando no shell, herdando a saída. Passar o comando como string
 * única evita o aviso DEP0190 do Node e funciona no Windows (npm.cmd).
 * Retorna true se terminou com sucesso.
 */
export function run(command, cwd) {
  const result = spawnSync(command, { cwd, stdio: "inherit", shell: true });
  return result.status === 0;
}
