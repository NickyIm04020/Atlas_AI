import type { AgentKind } from "@/types/trip";
import { useAppStore } from "@/store/use-app-store";

/**
 * Runs one agent's async task while animating its progress bar independently
 * of the task's real completion time, then snaps to 100% and logs a summary
 * once the task resolves. Keeps the research dashboard feeling "live" even
 * though the underlying services are mocked.
 */
export async function runAgent<T>(
  id: AgentKind,
  startLog: string,
  task: () => Promise<T>,
  summarize: (result: T) => string,
): Promise<T> {
  const { setAgent, appendAgentLog } = useAppStore.getState();

  setAgent(id, { status: "running", progress: 4, logs: [] });
  appendAgentLog(id, startLog);

  const ticker = setInterval(
    () => {
      const current = useAppStore.getState().agents.find((a) => a.id === id);
      if (!current || current.progress >= 92) return;
      setAgent(id, { progress: current.progress + 4 + Math.random() * 8 });
    },
    220 + Math.random() * 120,
  );

  try {
    const result = await task();
    clearInterval(ticker);
    const summary = summarize(result);
    setAgent(id, { status: "done", progress: 100, summary });
    appendAgentLog(id, summary);
    return result;
  } catch (err) {
    clearInterval(ticker);
    setAgent(id, { status: "error", progress: 100 });
    appendAgentLog(
      id,
      `Failed: ${err instanceof Error ? err.message : "unknown error"}`,
    );
    throw err;
  }
}
