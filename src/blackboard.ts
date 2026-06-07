import type { SessionState } from "./types.js";

// In-memory shared blackboard — sub-agents write here on every turn;
// orchestrator reads here on re-entry.
class Blackboard {
  private store = new Map<string, SessionState>();

  write(state: SessionState): void {
    this.store.set(state.sessionId, { ...state });
  }

  read(sessionId: string): SessionState | undefined {
    const s = this.store.get(sessionId);
    return s ? { ...s } : undefined;
  }

  readLatest(): SessionState | undefined {
    if (this.store.size === 0) return undefined;
    const keys = [...this.store.keys()];
    return this.read(keys[keys.length - 1]);
  }

  delete(sessionId: string): void {
    this.store.delete(sessionId);
  }

  snapshot(): SessionState[] {
    return [...this.store.values()].map((s) => ({ ...s }));
  }
}

// Singleton exported for use by all agents
export const blackboard = new Blackboard();
