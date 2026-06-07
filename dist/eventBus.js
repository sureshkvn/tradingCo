"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventBus = void 0;
exports.describeSignal = describeSignal;
const events_1 = require("events");
// Typed event bus — sub-agents emit signals; orchestrator subscribes.
class AgentEventBus extends events_1.EventEmitter {
    emitSignal(payload) {
        this.emit("signal", payload);
    }
    onSignal(listener) {
        return this.on("signal", listener);
    }
}
exports.eventBus = new AgentEventBus();
function describeSignal(signal) {
    const map = {
        DONE: "session completed",
        ESCALATE: "escalation requested",
        TOPIC_SHIFT: "topic changed — re-routing",
        FAILED: "sub-agent failed",
    };
    return map[signal];
}
