"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.blackboard = void 0;
// In-memory shared blackboard — sub-agents write here on every turn;
// orchestrator reads here on re-entry.
class Blackboard {
    constructor() {
        this.store = new Map();
    }
    write(state) {
        this.store.set(state.sessionId, { ...state });
    }
    read(sessionId) {
        const s = this.store.get(sessionId);
        return s ? { ...s } : undefined;
    }
    readLatest() {
        if (this.store.size === 0)
            return undefined;
        const keys = [...this.store.keys()];
        return this.read(keys[keys.length - 1]);
    }
    delete(sessionId) {
        this.store.delete(sessionId);
    }
    snapshot() {
        return [...this.store.values()].map((s) => ({ ...s }));
    }
}
// Singleton exported for use by all agents
exports.blackboard = new Blackboard();
