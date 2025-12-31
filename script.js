/************************************************************
 * EDEMA :: FRONTEND COMMAND CONTROLLER
 * Offline command engine (NO AI)
 ************************************************************/

/* =======================
   CONFIG
======================= */
const WAKE_WORD = "edema";

/* =======================
   IMPORT ENGINE MODULES
======================= */
import { resolveIntent, suggestIntents } from "./engine/intentResolver.js";
import { executeIntent } from "./engine/executor.js";
import { PHRASES } from "./commands/phrases.js";

/* =======================
   DOM REFERENCES
======================= */
const inputBox = document.getElementById("textInput");
const responseBox = document.getElementById("responseBox");
const executeBtn = document.getElementById("executeBtn");
const micBtn = document.getElementById("micBtn");

/* =======================
   TEXT → SPEECH (TTS)
======================= */
function speak(text) {
  if (!("speechSynthesis" in window)) return;

  const voices = speechSynthesis.getVoices();

  const selectedVoice =
    voices.find(v => v.name.includes("Google") && v.lang === "en-US") ||
    voices.find(v => v.name.includes("Microsoft") && v.lang.startsWith("en")) ||
    voices[0];

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = selectedVoice;
  utterance.rate = 1.0;
  utterance.pitch = 0.9;
  utterance.volume = 1.0;
  utterance.lang = "en-US";

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

/* =======================
   SYSTEM STATE HANDLER
======================= */
function setState(state, message) {
  responseBox.textContent = `[${state}] ${message}`;

  const speakStates = ["RESULT", "INFO", "STATUS", "GREETING", "SUGGESTION"];
  if (speakStates.includes(state)) {
    speak(message);
  }
}

/* =======================
   DYNAMIC COMMANDS
======================= */
function handleDynamicCommands(command) {
  // OPEN WEBSITE
  if (command.startsWith("open ")) {
    const site = command.replace("open ", "").trim();
    if (site.includes(".")) {
      window.open(`https://${site}`);
      return `Opening ${site}`;
    }
  }

  // GOOGLE SEARCH
  if (command.startsWith("search ")) {
    const query = command.replace("search ", "").trim();
    window.open(
      `https://www.google.com/search?q=${encodeURIComponent(query)}`
    );
    return `Searching for ${query} on Google`;
  }

  // SEARCH ON GOOGLE
  if (command.includes("search") && command.includes("google")) {
    const query = command
      .replace("search", "")
      .replace("on google", "")
      .trim();

    window.open(
      `https://www.google.com/search?q=${encodeURIComponent(query)}`
    );
    return `Searching for ${query} on Google`;
  }

  // YOUTUBE SEARCH
  if (command.includes("youtube")) {
    const query = command
      .replace("search", "")
      .replace("on youtube", "")
      .replace("youtube", "")
      .trim();

    if (query) {
      window.open(
        `https://www.youtube.com/results?search_query=${encodeURIComponent(
          query
        )}`
      );
      return `Searching for ${query} on YouTube`;
    }
  }

  // SPOTIFY MUSIC
  if (command.startsWith("play ")) {
    const song = command.replace("play ", "").trim();
    window.open(
      `https://open.spotify.com/search/${encodeURIComponent(song)}`
    );
    return `Playing ${song} on Spotify`;
  }

  return null;
}

/* =======================
   MAIN COMMAND PROCESSOR
======================= */
function processCommand(rawCommand) {
  if (!rawCommand) return;

  let command = rawCommand.toLowerCase().trim();

  // WAKE WORD HANDLING
  if (command.startsWith(WAKE_WORD)) {
    command = command.replace(WAKE_WORD, "").trim();
  }

  if (!command) {
    setState("IDLE", "Awaiting command...");
    return;
  }

  setState("PROCESSING", "Analyzing command...");

  // 1️⃣ Dynamic commands first
  const dynamicResult = handleDynamicCommands(command);
  if (dynamicResult) {
    setState("RESULT", dynamicResult);
    return;
  }

  // 2️⃣ Static intent resolution
  const intent = resolveIntent(command);

  if (!intent) {
    const suggestions = suggestIntents(command, PHRASES);

    if (suggestions.length > 0) {
      setState(
        "SUGGESTION",
        `Did you mean: ${suggestions.join(", ")}?`
      );
    } else {
      setState("UNRECOGNIZED", "Command not mapped.");
    }
    return;
  }

  // 3️⃣ Execute intent
  const result = executeIntent(intent);
  setState("RESULT", typeof result === "string" ? result : "Action executed.");
}

/* =======================
   VOICE INPUT (SPEECH → TEXT)
======================= */
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;
}

if (recognition && micBtn) {
  micBtn.addEventListener("click", () => {
    setState("LISTENING", "Listening...");
    micBtn.classList.add("listening");
    recognition.start();
  });

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    inputBox.value = transcript;
    micBtn.classList.remove("listening");
    processCommand(transcript);
  };

  recognition.onerror = () => {
    micBtn.classList.remove("listening");
    setState("ERROR", "Microphone error.");
  };

  recognition.onend = () => {
    micBtn.classList.remove("listening");
  };
}

/* =======================
   EVENT HANDLERS
======================= */
executeBtn.addEventListener("click", () => {
  const command = inputBox.value.trim();
  inputBox.value = "";
  processCommand(command);
});

inputBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") executeBtn.click();
});

/* =======================
   INIT
======================= */
setState("IDLE", "Awaiting command...");

/* =======================
   VOICE DEBUG (OPTIONAL)
======================= */
speechSynthesis.onvoiceschanged = () => {
  console.table(
    speechSynthesis.getVoices().map(v => ({
      name: v.name,
      lang: v.lang
    }))
  );
};
