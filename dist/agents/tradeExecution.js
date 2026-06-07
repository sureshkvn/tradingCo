"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradeExecutionAgent = void 0;
const baseAgent_js_1 = require("./baseAgent.js");
class TradeExecutionAgent extends baseAgent_js_1.BaseSubAgent {
    constructor() {
        super("trade_execution.md");
        this.agentType = "trade_execution";
        this.displayName = "Trade Execution Agent";
    }
}
exports.TradeExecutionAgent = TradeExecutionAgent;
