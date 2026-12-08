import { useEffect } from "react";
import { ProjectNav } from "./components/ProjectNav";
import { Stage } from "./components/Stage";
import { useSelectedProject } from "./hooks/useSelectedProject";
import { useServerStatus } from "./hooks/useServerStatus";
import { repositoryUrl } from "./projects";

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

export default function App() {
  const { project, step } = useSelectedProject();
  const status = useServerStatus();

  // ↑ e ↓ alternam entre os apps.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (isTypingTarget(event.target)) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        step(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [step]);

  // Evita que o hub carregue a si mesmo em cadeia caso uma prévia aponte para ele.
  if (window.self !== window.top) {
    return (
      <p className="embedded">
        Este é o hub. Abra-o em uma aba própria para ver os apps.
      </p>
    );
  }

  return (
    <div className="hub">
      <aside className="side">
        <div className="side-top">
          <div className="brand">
            <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" width={28} height={28} />
            <span>Qwen4 Hub</span>
          </div>
          <h1 className="title">Apps do benchmark</h1>
          <p className="intro">
            Quatro apps web criados no benchmark do Qwen4. Cada um roda ao vivo ao lado, na largura
            de tela que você escolher.
          </p>
        </div>

        <ProjectNav selectedId={project.id} status={status} />

        <div className="side-bottom">
          <p className="hint">
            Use <kbd>↑</kbd> e <kbd>↓</kbd> para trocar de app.
          </p>
          <a className="source" href={repositoryUrl} target="_blank" rel="noopener noreferrer">
            Código no GitHub
          </a>
        </div>
      </aside>

      <main className="main">
        <Stage project={project} status={status[project.id]} />
      </main>
    </div>
  );
}
