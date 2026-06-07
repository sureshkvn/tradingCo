import Anthropic from "@anthropic-ai/sdk";
import { readFileSync } from "fs";
import { join } from "path";
import { blackboard } from "../blackboard.js";
import { eventBus } from "../eventBus.js";
import type {
  AgentType,
  SessionState,
  SignalType,
  SignalEvent,
} from "../types.js";

// Max turns before auto-escalating (session budget)
const SESSION_BUDGET = 20;

export abstract class BaseSubAgent {
  protected client: Anthropic;
  protected knowledgeBase: string;
  abstract readonly agentType: AgentType;
  abstract readonly displayName: string;

  constructor(knowledgeFile: string) {
    this.client = new Anthropic();
    this.knowledgeBase = readFileSync(
      join(process.cwd(), "knowledge", knowledgeFile),
      "utf-8"
    );
  }

  protected buildSystemPrompt(): string {
    return `You are a specialized customer service agent for Perfect Trading Co.

${this.knowledgeBase}

---

## Behavioral Rules

1. Answer only questions within your domain. If the customer asks about something outside your scope, indicate you need to transfer them.
2. Be concise, accurate, and professional.
3. At the END of every response, output a JSON signal block on its own line in this exact format:
   <<<SIGNAL:{"status":"active","intent":"<short intent>","entities":{},"summary":null,"escalationReason":null,"topicShift":null}>>>

   Use these status values:
   - "active"       → conversation is ongoing within your domain
   - "done"         → customer's question has been fully resolved; set summary
   - "escalate"     → requires human agent; set escalationReason
   - "topic_shift"  → question is outside your domain; set topicShift to one of: account_balance | trade_execution | technical_platform | orchestrator

4. The signal block is machine-read — keep it valid JSON. Never add extra fields.
5. Do NOT show the signal block to the customer — it appears after your visible response.`;
  }

  async handleTurn(
    sessionState: SessionState,
    userMessage: string
  ): Promise<{ reply: string; updatedState: SessionState }> {
    // Append user message to conversation history
    sessionState.conversationHistory.push({
      role: "user",
      content: userMessage,
    });

    sessionState.lastUserMessage = userMessage;
    sessionState.turnCount += 1;

    // Auto-escalate if session budget exceeded
    if (sessionState.turnCount > SESSION_BUDGET) {
      return this.emitAndReturn(sessionState, "ESCALATE", "Session budget exceeded — please connect with a human agent.", "Session budget exceeded");
    }

    let assistantText = "";
    try {
      const response = await this.client.messages.create({
        model: "claude-sonnet-4-6",
        max_tokens: 1024,
        system: this.buildSystemPrompt(),
        messages: sessionState.conversationHistory,
      });

      assistantText =
        response.content[0].type === "text" ? response.content[0].text : "";
    } catch (err) {
      return this.emitAndReturn(sessionState, "FAILED", "I encountered an error. Please try again.", String(err));
    }

    // Parse the signal block from the end of the response
    const signalMatch = assistantText.match(
      /<<<SIGNAL:(\{.*?\})>>>/s
    );

    // Strip the signal block from the visible reply
    const visibleReply = assistantText
      .replace(/<<<SIGNAL:.*?>>>/s, "")
      .trimEnd();

    // Append visible reply to history (without signal block)
    sessionState.conversationHistory.push({
      role: "assistant",
      content: visibleReply,
    });

    // Update state from signal
    let signalToEmit: SignalType | null = null;
    let signalEvent: Partial<SignalEvent> = {};

    if (signalMatch) {
      try {
        const sig = JSON.parse(signalMatch[1]) as {
          status: string;
          intent: string;
          entities: Record<string, unknown>;
          summary: string | null;
          escalationReason: string | null;
          topicShift: string | null;
        };

        sessionState.intent = sig.intent || sessionState.intent;
        sessionState.entities = { ...sessionState.entities, ...sig.entities };

        switch (sig.status) {
          case "done":
            sessionState.status = "done";
            sessionState.summary = sig.summary ?? undefined;
            signalToEmit = "DONE";
            break;
          case "escalate":
            sessionState.status = "escalate";
            sessionState.escalationReason = sig.escalationReason ?? undefined;
            signalToEmit = "ESCALATE";
            signalEvent.reason = sig.escalationReason ?? undefined;
            break;
          case "topic_shift":
            sessionState.status = "topic_shift";
            sessionState.topicShiftTo = sig.topicShift as AgentType;
            signalToEmit = "TOPIC_SHIFT";
            signalEvent.topicShiftTo = sig.topicShift as AgentType;
            break;
          default:
            sessionState.status = "active";
        }
      } catch {
        // Malformed signal — keep status active
        sessionState.status = "active";
      }
    }

    // Write to blackboard on EVERY turn
    blackboard.write(sessionState);

    // Emit signal if needed
    if (signalToEmit) {
      eventBus.emitSignal({
        sessionId: sessionState.sessionId,
        signal: signalToEmit,
        fromAgent: this.agentType,
        ...signalEvent,
      });
    }

    return { reply: visibleReply, updatedState: sessionState };
  }

  private emitAndReturn(
    state: SessionState,
    signal: SignalType,
    reply: string,
    reason: string
  ): { reply: string; updatedState: SessionState } {
    if (signal === "ESCALATE") {
      state.status = "escalate";
      state.escalationReason = reason;
    } else if (signal === "FAILED") {
      state.status = "failed";
    }
    blackboard.write(state);
    eventBus.emitSignal({
      sessionId: state.sessionId,
      signal,
      fromAgent: this.agentType,
      reason,
    });
    return { reply, updatedState: state };
  }
}
