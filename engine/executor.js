import { INTENTS } from "../commands/intents.js";

export function executeIntent(intent) {
  if (!INTENTS[intent]) {
    return "Command not recognized.";
  }

  const result = INTENTS[intent].action();

  if (typeof result === "string") {
    return result;
  }

  return "Action executed.";
}
