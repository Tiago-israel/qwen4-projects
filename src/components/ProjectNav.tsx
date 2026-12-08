import { useEffect, useRef, type CSSProperties } from "react";
import { projects } from "../projects";
import type { ServerStatus } from "../types";

interface Props {
  selectedId: string;
  status: Record<string, ServerStatus>;
}

export function ProjectNav({ selectedId, status }: Props) {
  const selectedRef = useRef<HTMLAnchorElement>(null);

  // Na lista horizontal (telas pequenas), mantém o app selecionado visível.
  useEffect(() => {
    const reveal = () =>
      selectedRef.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
    reveal();
    // As fontes carregam depois da primeira renderização e alargam os itens.
    document.fonts?.ready.then(reveal);
  }, [selectedId]);

  return (
    <nav className="nav" aria-label="Projetos">
      <ul className="nav-list">
        {projects.map((project) => {
          const selected = project.id === selectedId;
          const offline = status[project.id] === "offline";
          return (
            <li key={project.id}>
              <a
                ref={selected ? selectedRef : undefined}
                className="nav-item"
                href={`#${project.id}`}
                aria-current={selected ? "page" : undefined}
                style={{ "--dot": project.color } as CSSProperties}
              >
                <span className={offline ? "dot is-offline" : "dot"} aria-hidden="true" />
                <span className="nav-text">
                  <span className="nav-name">{project.name}</span>
                  <span className="nav-tagline">{project.tagline}</span>
                </span>
                {offline && <span className="nav-state">Desligado</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
