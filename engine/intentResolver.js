import { PHRASES } from "../commands/phrases.js";

export function resolveIntent(input) {
  const normalized = input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim();

  for (const intent in PHRASES) {
    for (const phrase of PHRASES[intent]) {
      if (normalized === phrase) {
        return intent;
      }
    }
  }

  return null;
}

export function suggestIntents(input, phrasesMap) {
  const normalized = input.toLowerCase();

  const suggestions = [];

  for (const intent in phrasesMap) {
    for (const phrase of phrasesMap[intent]) {
      if (
        phrase.includes(normalized) ||
        normalized.includes(phrase)
      ) {
        suggestions.push(intent);
        break;
      }
    }
  }

  return suggestions.slice(0, 3);
}
