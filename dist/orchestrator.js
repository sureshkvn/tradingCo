"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Orchestrator = void 0;
const sdk_1 = __importDefault(require("@anthropic-ai/sdk"));
const fs_1 = require("fs");
const path_1 = require("path");
const crypto_1 = require("crypto");
const blackboard_js_1 = require("./blackboard.js");
const eventBus_js_1 = require("./eventBus.js");
const accountBalance_js_1 = require("./agents/accountBalance.js");
const tradeExecution_js_1 = require("./agents/tradeExecution.js");
const technicalPlatform_js_1 = require("./agents/technicalPlatform.js");
class Orchestrator {
    constructor(output) {
        this.orcHistory = [];
        // Sub-agents (stateless workers — session state lives on the blackboard)
        this.subAgents = {
            account_balance: new accountBalance_js_1.AccountBalanceAgent(),
            trade_execution: new tradeExecution_js_1.TradeExecutionAgent(),
            technical_platform: new technicalPlatform_js_1.TechnicalPlatformAgent(),
        };
        // The currently active session (null when orchestrator is handling directly)
        this.activeSession = null;
        // Queue for signals that arrive while a turn is still being processed
        this.pendingSignal = null;
        this.output = output;
        this.client = new sdk_1.default();
        this.knowledgeBase = (0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), "knowledge", "orchestrator.md"), "utf-8");
        // Subscribe to all signals from sub-agents
        eventBus_js_1.eventBus.onSignal((event) => this.onSignal(event));
    }
    // ------------------------------------------------------------------ //
    // Public entry point — called by CLI on every user message
    // ------------------------------------------------------------------ //
    async handleUserMessage(userMessage) {
        if (this.activeSession) {
            // A sub-agent owns the conversation — forward the message to it
            await this.forwardToSubAgent(userMessage);
        }
        else {
            // Orchestrator is in direct control
            await this.orchestratorTurn(userMessage);
        }
    }
    // ------------------------------------------------------------------ //
    // Orchestrator handles the message directly
    // ------------------------------------------------------------------ //
    async orchestratorTurn(userMessage) {
        // First decide whether to handle in-house or delegate
        const routing = await this.decideRouting(userMessage);
        if (routing.route === "self") {
            // Answer directly using the knowledge base
            this.orcHistory.push({ role: "user", content: userMessage });
            const reply = await this.callClaude(this.orcHistory);
            this.orcHistory.push({ role: "assistant", content: reply });
            this.output(reply);
        }
        else {
            // Delegate to a sub-agent
            await this.delegateTo(routing.route, routing.intent, userMessage);
        }
    }
    // ------------------------------------------------------------------ //
    // Routing decision — Claude decides intent + destination
    // ------------------------------------------------------------------ //
    async decideRouting(userMessage) {
        const routingPrompt = `You are a routing classifier for Perfect Trading Co. customer service.

Classify the following customer message into ONE of these routes:
- "self"              → General information, company info, hours, contact details
- "account_balance"   → Account balances, holdings, portfolio, transactions, deposits
- "trade_execution"   → Order status, trade history, order types, fills, cancellations
- "technical_platform" → App issues, login problems, 2FA, browser support, platform bugs

Respond ONLY with a JSON object — no prose:
{"route":"<route>","intent":"<one-line intent>","reason":"<one-line reason>"}

Customer message: "${userMessage.replace(/"/g, '\\"')}"`;
        try {
            const response = await this.client.messages.create({
                model: "claude-sonnet-4-6",
                max_tokens: 256,
                messages: [{ role: "user", content: routingPrompt }],
            });
            const text = response.content[0].type === "text" ? response.content[0].text : "{}";
            const match = text.match(/\{.*\}/s);
            if (match) {
                return JSON.parse(match[0]);
            }
        }
        catch {
            // Fall through to self-handling on parse error
        }
        return { route: "self", intent: "general inquiry", reason: "routing failed — defaulting to self" };
    }
    // ------------------------------------------------------------------ //
    // Delegate to a sub-agent: create session on blackboard, start turn
    // ------------------------------------------------------------------ //
    async delegateTo(agentType, intent, firstMessage) {
        const sessionId = (0, crypto_1.randomUUID)();
        const agent = this.subAgents[agentType];
        const agentNames = {
            orchestrator: "Orchestrator",
            account_balance: "Account Balance Agent",
            trade_execution: "Trade Execution Agent",
            technical_platform: "Technical Platform Agent",
        };
        this.output(`\n[Orchestrator → delegating to ${agentNames[agentType]}]\n`);
        const session = {
            sessionId,
            status: "active",
            activeAgent: agentType,
            intent,
            entities: {},
            turnCount: 0,
            lastUserMessage: firstMessage,
            conversationHistory: [],
        };
        // Register on blackboard before first turn
        blackboard_js_1.blackboard.write(session);
        this.activeSession = session;
        const { reply, updatedState } = await agent.handleTurn(session, firstMessage);
        this.activeSession = updatedState;
        this.output(reply);
        // If a signal arrived synchronously (e.g. "done" on first turn), process it
        if (this.pendingSignal) {
            await this.processPendingSignal();
        }
    }
    // ------------------------------------------------------------------ //
    // Forward subsequent user messages to the active sub-agent
    // ------------------------------------------------------------------ //
    async forwardToSubAgent(userMessage) {
        if (!this.activeSession)
            return;
        const agent = this.subAgents[this.activeSession.activeAgent];
        const { reply, updatedState } = await agent.handleTurn(this.activeSession, userMessage);
        this.activeSession = updatedState;
        this.output(reply);
        if (this.pendingSignal) {
            await this.processPendingSignal();
        }
    }
    // ------------------------------------------------------------------ //
    // Signal handler — wakes orchestrator on events from sub-agents
    // ------------------------------------------------------------------ //
    onSignal(event) {
        // Store signal; processed after current turn completes
        this.pendingSignal = event;
    }
    async processPendingSignal() {
        const event = this.pendingSignal;
        this.pendingSignal = null;
        if (!event)
            return;
        // Read authoritative session state from blackboard (not from memory)
        const state = blackboard_js_1.blackboard.read(event.sessionId);
        this.output(`\n[Orchestrator re-entry ← ${event.fromAgent} signal: ${event.signal} — ${(0, eventBus_js_1.describeSignal)(event.signal)}]`);
        switch (event.signal) {
            case "DONE": {
                const summary = state?.summary ?? "Session completed.";
                this.output(`[Blackboard summary: "${summary}"]\n`);
                this.activeSession = null;
                // Offer follow-up
                const followUp = await this.callClaude([
                    ...this.orcHistory,
                    {
                        role: "user",
                        content: `The customer's ${event.fromAgent.replace(/_/g, " ")} session just completed. Summary: "${summary}". Briefly acknowledge and offer further assistance in one sentence.`,
                    },
                ]);
                this.output(followUp);
                break;
            }
            case "ESCALATE": {
                const reason = event.reason ?? state?.escalationReason ?? "unspecified";
                this.output(`[Blackboard escalation reason: "${reason}"]\n`);
                this.activeSession = null;
                this.output("I need to connect you with one of our human agents who can better assist you with this. Please hold while I transfer your session.\n\n" +
                    "Alternatively, you can reach us directly:\n" +
                    "  • Phone: 1-800-555-0150\n" +
                    "  • Email: customerservice@perfecttradingco.com\n");
                break;
            }
            case "TOPIC_SHIFT": {
                const newTarget = event.topicShiftTo ?? state?.topicShiftTo;
                this.output(`[Blackboard topic shift → ${newTarget}]\n`);
                this.activeSession = null;
                if (newTarget && newTarget !== "orchestrator" && this.subAgents[newTarget]) {
                    const lastMessage = state?.lastUserMessage ?? "";
                    const intent = state?.intent ?? "follow-up question";
                    this.output(`[Orchestrator → re-routing to ${newTarget.replace(/_/g, " ")}]\n`);
                    await this.delegateTo(newTarget, intent, lastMessage);
                }
                else {
                    // Route back to orchestrator self-handling
                    const lastMessage = state?.lastUserMessage ?? "";
                    await this.orchestratorTurn(lastMessage);
                }
                break;
            }
            case "FAILED": {
                this.output(`[Blackboard: sub-agent failure detected]\n`);
                this.activeSession = null;
                this.output("I'm sorry, I encountered a technical issue. Please try again or contact our support team at 1-800-555-0150.\n");
                break;
            }
        }
    }
    // ------------------------------------------------------------------ //
    // Direct Claude call for orchestrator self-responses
    // ------------------------------------------------------------------ //
    async callClaude(messages) {
        const response = await this.client.messages.create({
            model: "claude-sonnet-4-6",
            max_tokens: 1024,
            system: `You are the supervisory customer service agent for Perfect Trading Co. Use the knowledge base below to answer general questions about the company, hours, contact details, and services. For specialized questions, indicate you are transferring the customer.\n\n${this.knowledgeBase}`,
            messages,
        });
        return response.content[0].type === "text" ? response.content[0].text : "";
    }
    // ------------------------------------------------------------------ //
    // Blackboard diagnostics (accessible via /blackboard CLI command)
    // ------------------------------------------------------------------ //
    getBlackboardSnapshot() {
        const sessions = blackboard_js_1.blackboard.snapshot();
        if (sessions.length === 0)
            return "(blackboard is empty)";
        return sessions
            .map((s) => {
            const lines = [
                `Session: ${s.sessionId}`,
                `  Agent:   ${s.activeAgent}`,
                `  Status:  ${s.status}`,
                `  Intent:  ${s.intent}`,
                `  Turns:   ${s.turnCount}`,
                `  Last msg: "${s.lastUserMessage}"`,
            ];
            if (s.summary)
                lines.push(`  Summary: "${s.summary}"`);
            if (s.escalationReason)
                lines.push(`  Escalation: "${s.escalationReason}"`);
            return lines.join("\n");
        })
            .join("\n\n");
    }
}
exports.Orchestrator = Orchestrator;
