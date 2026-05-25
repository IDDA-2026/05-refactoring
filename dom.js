import { analyzeText } from "./utils.js";
import { clearHistory, getHistory, saveSnapshot } from "./history.js";

const textarea = document.querySelector("#inputText");
const statChars = document.querySelector("#stat-chars");
const statWords = document.querySelector("#stat-words");
const statTokens = document.querySelector("#stat-tokens");
const saveBtn = document.querySelector("#save-btn");
const clearHistoryBtn = document.querySelector("#clear-history-btn");
const historyList = document.querySelector("#history-list");

function updateStats() {
  const analysis = analyzeText(textarea.value);
  statChars.textContent = "Characters: " + analysis.characters;
  statWords.textContent = "Words: " + analysis.words;
  statTokens.textContent = "Estimated tokens: " + analysis.tokens;
  saveBtn.disabled = textarea.value.trim() === "";
}

function renderHistory() {
  historyList.innerHTML = "";

  getHistory().forEach(function(entry) {
    const li = document.createElement("li");
    li.textContent = entry.label + " " + entry.tokens + " tokens, " + entry.words + " words, " + entry.characters + " characters";
    historyList.appendChild(li);
  });
}

textarea.addEventListener("input", updateStats);

saveBtn.addEventListener("click", function() {
  if (textarea.value.trim() === "") {
    return;
  }

  saveSnapshot(textarea.value);
  renderHistory();
});

clearHistoryBtn.addEventListener("click", function() {
  clearHistory();
  renderHistory();
});

updateStats();
