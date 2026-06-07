import { EventEmitter } from "events";
import type { SignalEvent, SignalType } from "./types.js";

// Typed event bus — sub-agents emit signals; orchestrator subscribes.
class AgentEventBus extends EventEmitter {
  emitSignal(payload: SignalEvent): void {
    this.emit("signal", payload);
  }

  onSignal(listener: (payload: SignalEvent) => void): this {
    return this.on("signal", listener as (...args: unknown[]) => void);
  }
}

export const eventBus = new AgentEventBus();

export function describeSignal(signal: SignalType): string {
  const map: Record<SignalType, string> = {
    DONE: "session completed",
    ESCALATE: "escalation requested",
    TOPIC_SHIFT: "topic changed — re-routing",
    FAILED: "sub-agent failed",
  };
  return map[signal];
}
