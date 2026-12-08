export interface Project {
  /** Nome da pasta do subprojeto. */
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  /** Porta do servidor de desenvolvimento. */
  port: number;
  /** Cor usada no marcador do projeto. */
  color: string;
}

/** Estado do servidor de desenvolvimento de um app. */
export type ServerStatus = "checking" | "online" | "offline";

export type ViewportKey = "desktop" | "tablet" | "phone";
