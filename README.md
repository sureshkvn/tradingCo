# Perfect Trading Co. — Multi-Agent CLI

Orchestrator + Blackboard pattern implemented in TypeScript with Claude Sonnet 4.6.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  CLI (readline loop)                                         │
│    ↕ user messages                                           │
│  Orchestrator                                               │
│    • Handles general info directly (company hours, contact) │
│    • Routes specialized questions to sub-agents             │
│    • Re-reads blackboard on signal re-entry                 │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  In-Memory Blackboard (SessionState per session)     │  │
│  │  Sub-agents write every turn ↑  Orchestrator reads ↑ │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  EventBus (Node.js EventEmitter)                            │
│    Sub-agents emit: DONE | ESCALATE | TOPIC_SHIFT | FAILED  │
│    Orchestrator wakes on signal, reads blackboard, acts     │
│                                                             │
│  Sub-Agents (each owns its domain knowledge base):          │
│    • Account Balance Agent   — balances, holdings, P&L      │
│    • Trade Execution Agent   — orders, fills, history        │
│    • Technical Platform Agent — app issues, 2FA, browsers   │
└─────────────────────────────────────────────────────────────┘
```

### Key pattern properties

| Property | Implementation |
|---|---|
| Sub-agent writes blackboard every turn | `blackboard.write(state)` in `BaseSubAgent.handleTurn()` |
| Orchestrator reads blackboard on re-entry | `blackboard.read(event.sessionId)` in `Orchestrator.processPendingSignal()` |
| Signal events wake orchestrator | `eventBus.emitSignal()` → `eventBus.onSignal()` listener |
| Session budget | 20 turns max; auto-emits `ESCALATE` on overflow |
| No external dependencies | Pure in-memory `Map` for blackboard, Node.js `EventEmitter` for signals |

## Setup

```bash
npm install
npm run build
```

## Run

```bash
export ANTHROPIC_API_KEY=sk-ant-...
npm start
```

## CLI commands

| Command | Action |
|---|---|
| `/blackboard` | Dump current blackboard state for all sessions |
| `/reset` | Clear session and start fresh |
| `/quit` | Exit |

## Example conversation flow

```
You: What are your weekend customer service hours?
  → Orchestrator handles directly (general info)

You: What's my NVDA position worth?
  → Orchestrator routes to Account Balance Agent
  → Agent handles multi-turn; writes blackboard each turn
  → Agent emits DONE; orchestrator wakes, reads blackboard summary

You: And do I have any open orders?
  → Orchestrator routes to Trade Execution Agent

You: I can't log in to the mobile app
  → Orchestrator routes to Technical Platform Agent
  → Agent detects topic shift → Account Balance; emits TOPIC_SHIFT
  → Orchestrator re-reads blackboard, re-routes automatically
```

## File structure

```
src/
  index.ts          — CLI entry point (readline loop)
  types.ts          — Shared TypeScript interfaces
  blackboard.ts     — In-memory blackboard singleton
  eventBus.ts       — Typed EventEmitter for agent signals
  orchestrator.ts   — Orchestrator: routing, delegation, signal handling
  agents/
    baseAgent.ts        — BaseSubAgent (shared turn loop + blackboard write)
    accountBalance.ts   — Account Balance sub-agent
    tradeExecution.ts   — Trade Execution sub-agent
    technicalPlatform.ts — Technical Platform sub-agent
knowledge/
  orchestrator.md         — Perfect Trading Co. general knowledge base
  account_balance.md      — Account balance agent knowledge
  trade_execution.md      — Trade execution agent knowledge
  technical_platform.md   — Technical platform agent knowledge
```
