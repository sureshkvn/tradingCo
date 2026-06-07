"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountBalanceAgent = void 0;
const baseAgent_js_1 = require("./baseAgent.js");
class AccountBalanceAgent extends baseAgent_js_1.BaseSubAgent {
    constructor() {
        super("account_balance.md");
        this.agentType = "account_balance";
        this.displayName = "Account Balance Agent";
    }
}
exports.AccountBalanceAgent = AccountBalanceAgent;
