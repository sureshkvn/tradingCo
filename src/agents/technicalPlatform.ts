import { BaseSubAgent } from "./baseAgent.js";

export class TechnicalPlatformAgent extends BaseSubAgent {
  readonly agentType = "technical_platform" as const;
  readonly displayName = "Technical Platform Agent";

  constructor() {
    super("technical_platform.md");
  }
}
