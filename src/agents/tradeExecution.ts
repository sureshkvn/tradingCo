import { BaseSubAgent } from "./baseAgent.js";

export class TradeExecutionAgent extends BaseSubAgent {
  readonly agentType = "trade_execution" as const;
  readonly displayName = "Trade Execution Agent";

  constructor() {
    super("trade_execution.md");
  }
}
