import { useEffect, useState } from "react";
import { appUrl, projects } from "../projects";
import type { ServerStatus } from "../types";

const PROBE_INTERVAL_MS = 3000;
const PROBE_TIMEOUT_MS = 1500;

type StatusMap = Record<string, ServerStatus>;

function initialStatus(): StatusMap {
  // No build os apps estão sempre ao lado do hub; só em desenvolvimento
  // eles dependem de servidores que podem estar desligados.
  const value: ServerStatus = import.meta.env.DEV ? "checking" : "online";
  return Object.fromEntries(projects.map((p) => [p.id, value]));
}

async function probe(url: string): Promise<ServerStatus> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);
  try {
    // `no-cors`: não lemos a resposta, só queremos saber se o servidor atende.
    await fetch(url, { mode: "no-cors", cache: "no-store", signal: controller.signal });
    return "online";
  } catch {
    return "offline";
  } finally {
    clearTimeout(timer);
  }
}

function sameStatus(a: StatusMap, b: StatusMap): boolean {
  return projects.every((p) => a[p.id] === b[p.id]);
}

/** Verifica periodicamente (só em desenvolvimento) quais servidores estão no ar. */
export function useServerStatus(): StatusMap {
  const [status, setStatus] = useState<StatusMap>(initialStatus);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    let cancelled = false;

    async function check() {
      const entries = await Promise.all(
        projects.map(async (p) => [p.id, await probe(appUrl(p))] as const),
      );
      if (cancelled) return;
      const next: StatusMap = Object.fromEntries(entries);
      setStatus((prev) => (sameStatus(prev, next) ? prev : next));
    }

    check();
    const timer = setInterval(check, PROBE_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  return status;
}
