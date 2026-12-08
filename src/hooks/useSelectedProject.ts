import { useCallback, useEffect, useState } from "react";
import { projects } from "../projects";
import type { Project } from "../types";

function readHash(): string {
  return decodeURIComponent(window.location.hash.slice(1));
}

/** Projeto selecionado, guardado no hash da URL (`#forecast`) para permitir links diretos. */
export function useSelectedProject(): {
  project: Project;
  select: (id: string) => void;
  step: (direction: 1 | -1) => void;
} {
  const [hash, setHash] = useState(readHash);

  useEffect(() => {
    const onChange = () => setHash(readHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const project = projects.find((p) => p.id === hash) ?? projects[0];

  const select = useCallback((id: string) => {
    window.location.hash = id;
  }, []);

  // Lê o hash no momento da chamada (e não do estado), para que teclas
  // pressionadas em sequência rápida não usem um valor desatualizado.
  const step = useCallback((direction: 1 | -1) => {
    const index = Math.max(
      0,
      projects.findIndex((p) => p.id === readHash()),
    );
    const next = (index + direction + projects.length) % projects.length;
    window.location.hash = projects[next].id;
  }, []);

  return { project, select, step };
}
