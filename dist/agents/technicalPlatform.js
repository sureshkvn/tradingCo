"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TechnicalPlatformAgent = void 0;
const baseAgent_js_1 = require("./baseAgent.js");
class TechnicalPlatformAgent extends baseAgent_js_1.BaseSubAgent {
    constructor() {
        super("technical_platform.md");
        this.agentType = "technical_platform";
        this.displayName = "Technical Platform Agent";
    }
}
exports.TechnicalPlatformAgent = TechnicalPlatformAgent;
