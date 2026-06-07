"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const orchestrator_js_1 = require("./orchestrator.js");
const BANNER = `
╔══════════════════════════════════════════════════════╗
║       Perfect Trading Co. — Customer Service          ║
║       Multi-Agent CLI  (Orchestrator + Blackboard)    ║
╠══════════════════════════════════════════════════════╣
║  Commands:                                            ║
║    /blackboard  — dump blackboard state               ║
║    /reset       — clear session and start fresh       ║
║    /quit        — exit                                ║
╚══════════════════════════════════════════════════════╝
`;
async function main() {
    if (!process.env.ANTHROPIC_API_KEY) {
        console.error("Error: ANTHROPIC_API_KEY environment variable is not set.\n" +
            "  export ANTHROPIC_API_KEY=sk-ant-...\n");
        process.exit(1);
    }
    console.log(BANNER);
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        terminal: true,
    });
    // Output callback — orchestrator uses this to write to stdout
    const output = (line) => {
        process.stdout.write("\nAssistant: " + line + "\n");
        prompt();
    };
    let orchestrator = new orchestrator_js_1.Orchestrator(output);
    const prompt = () => {
        rl.question("\nYou: ", handleInput);
    };
    const handleInput = async (input) => {
        const trimmed = input.trim();
        if (!trimmed) {
            prompt();
            return;
        }
        // Built-in CLI commands
        if (trimmed === "/quit" || trimmed === "/exit") {
            console.log("\nGoodbye!\n");
            rl.close();
            process.exit(0);
        }
        if (trimmed === "/blackboard") {
            console.log("\n--- Blackboard State ---");
            console.log(orchestrator.getBlackboardSnapshot());
            console.log("------------------------\n");
            prompt();
            return;
        }
        if (trimmed === "/reset") {
            orchestrator = new orchestrator_js_1.Orchestrator(output);
            console.log("\n[Session reset — new orchestrator initialized]\n");
            prompt();
            return;
        }
        // Forward all other input to the orchestrator
        try {
            await orchestrator.handleUserMessage(trimmed);
        }
        catch (err) {
            console.error("\n[Error]", err);
            prompt();
        }
    };
    // Start the prompt loop
    prompt();
}
main();
