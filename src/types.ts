import type Anthropic from "@anthropic-ai/sdk";

export type AgentType =
  | "orchestrator"
  | "account_balance"
  | "trade_execution"
  | "technical_platform";

export type SessionStatus =
  | "active"
  | "done"
  | "escalate"
  | "failed"
  | "topic_shift";

export type SignalType = "DONE" | "ESCALATE" | "TOPIC_SHIFT" | "FAILED";

export interface SessionState {
  sessionId: string;
  status: SessionStatus;
  activeAgent: AgentType;
  intent: string;
  entities: Record<string, unknown>;
  turnCount: number;
  lastUserMessage: string;
  conversationHistory: Anthropic.MessageParam[];
  summary?: string;
  escalationReason?: string;
  topicShiftTo?: AgentType;
}

export interface SignalEvent {
  sessionId: string;
  signal: SignalType;
  fromAgent: AgentType;
  reason?: string;
  topicShiftTo?: AgentType;
}

export interface RoutingDecision {
  route: AgentType | "self";
  intent: string;
  reason: string;
}
