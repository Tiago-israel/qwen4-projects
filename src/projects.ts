import config from "../hub.config.json";
import type { Project } from "./types";

export const projects: Project[] = config.projects;

export const repositoryUrl: string = config.repository;

/**
 * Endereço de cada app.
 * - Em desenvolvimento, cada app roda no próprio servidor (`npm run dev:all`).
 * - No build, os apps ficam em `apps/<id>/`, ao lado do hub.
 */
export function appUrl(project: Project): string {
  if (import.meta.env.DEV) {
    return `${window.location.protocol}//${window.location.hostname}:${project.port}/`;
  }
  return `${import.meta.env.BASE_URL}apps/${project.id}/`;
}

/** Versão curta do endereço, para exibir na barra de ferramentas. */
export function displayAddress(url: string): string {
  const { host, pathname } = new URL(url, window.location.href);
  return import.meta.env.DEV ? host : pathname;
}

export function sourceUrl(project: Project): string {
  return `${repositoryUrl}/tree/main/${project.id}`;
}
