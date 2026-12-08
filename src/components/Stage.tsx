import { useState, type CSSProperties } from "react";
import { ExternalLink, Monitor, RefreshCw, Smartphone, Tablet } from "lucide-react";
import { appUrl, displayAddress, sourceUrl } from "../projects";
import type { Project, ServerStatus, ViewportKey } from "../types";

const VIEWPORTS: { key: ViewportKey; label: string; width: string; Icon: typeof Monitor }[] = [
  { key: "desktop", label: "Computador", width: "100%", Icon: Monitor },
  { key: "tablet", label: "Tablet (768 px)", width: "768px", Icon: Tablet },
  { key: "phone", label: "Celular (390 px)", width: "390px", Icon: Smartphone },
];

interface Props {
  project: Project;
  status: ServerStatus;
}

export function Stage({ project, status }: Props) {
  const [viewport, setViewport] = useState<ViewportKey>("desktop");
  const [reloads, setReloads] = useState(0);

  const url = appUrl(project);
  const width = VIEWPORTS.find((v) => v.key === viewport)!.width;

  return (
    <section className="stage" aria-labelledby="stage-title">
      <header className="toolbar">
        <div className="toolbar-title">
          <h2 id="stage-title">{project.name}</h2>
          <span className="address">{displayAddress(url)}</span>
        </div>

        <div className="segmented" role="group" aria-label="Largura da tela">
          {VIEWPORTS.map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              className="segmented-button"
              aria-pressed={viewport === key}
              aria-label={label}
              title={label}
              onClick={() => setViewport(key)}
            >
              <Icon size={18} aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="toolbar-actions">
          <button type="button" className="btn" onClick={() => setReloads((n) => n + 1)}>
            <RefreshCw size={16} aria-hidden="true" />
            Recarregar
          </button>
          <a className="btn btn-primary" href={url} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={16} aria-hidden="true" />
            Abrir em nova aba
          </a>
        </div>
      </header>

      <div className="viewport">
        {status === "offline" && <OfflineNote project={project} />}
        {status === "online" && (
          <div
            className="device"
            data-viewport={viewport}
            style={{ "--device-width": width } as CSSProperties}
          >
            <AppFrame key={`${project.id}:${reloads}`} project={project} url={url} />
          </div>
        )}
      </div>

      <footer className="details">
        <p className="description">{project.description}</p>
        <div className="details-side">
          <ul className="stack" aria-label="Tecnologias">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a className="source" href={sourceUrl(project)} target="_blank" rel="noopener noreferrer">
            Ver código-fonte
          </a>
        </div>
      </footer>
    </section>
  );
}

function AppFrame({ project, url }: { project: Project; url: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <iframe
      className={loaded ? "frame is-loaded" : "frame"}
      src={url}
      title={`${project.name}, ao vivo`}
      allow="geolocation"
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
      onLoad={() => setLoaded(true)}
    />
  );
}

function OfflineNote({ project }: { project: Project }) {
  return (
    <div className="offline" role="status">
      <h3>O servidor de {project.name} está desligado</h3>
      <p>
        Inicie todos os apps com <code>npm run dev:all</code> ou só este com{" "}
        <code>npm run dev:{project.id}</code>. A prévia aparece sozinha quando o servidor subir.
      </p>
    </div>
  );
}
