import * as readline from "readline";
import { Orchestrator } from "./orchestrator.js";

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

async function main(): Promise<void> {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error(
      "Error: ANTHROPIC_API_KEY environment variable is not set.\n" +
      "  export ANTHROPIC_API_KEY=sk-ant-...\n"
    );
    process.exit(1);
  }

  console.log(BANNER);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true,
  });

  // Output callback — orchestrator uses this to write to stdout
  const output = (line: string): void => {
    process.stdout.write("\nAssistant: " + line + "\n");
    prompt();
  };

  let orchestrator = new Orchestrator(output);

  const prompt = (): void => {
    rl.question("\nYou: ", handleInput);
  };

  const handleInput = async (input: string): Promise<void> => {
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
      orchestrator = new Orchestrator(output);
      console.log("\n[Session reset — new orchestrator initialized]\n");
      prompt();
      return;
    }

    // Forward all other input to the orchestrator
    try {
      await orchestrator.handleUserMessage(trimmed);
    } catch (err) {
      console.error("\n[Error]", err);
      prompt();
    }
  };

  // Start the prompt loop
  prompt();
}

main();
