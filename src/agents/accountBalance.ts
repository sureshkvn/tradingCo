import { BaseSubAgent } from "./baseAgent.js";

export class AccountBalanceAgent extends BaseSubAgent {
  readonly agentType = "account_balance" as const;
  readonly displayName = "Account Balance Agent";

  constructor() {
    super("account_balance.md");
  }
}
