import analyzeText from './utils.js'; 
import { saveSnapshot, clearHistory, getHighestTokenCount, getHistory } from './history.js';

const textarea = document.querySelector('#inputText');
const statChars = document.querySelector('#stat-chars');
const statWords = document.querySelector('#stat-words');
const statTokens = document.querySelector('#stat-tokens');
const saveBtn = document.querySelector('#save-btn');
const clearBtn = document.querySelector('#clear-btn');
const historyList = document.querySelector('#history-list');
const highestTokenBadge = document.querySelector('#highest-token-badge');
const highestTokenValue = document.querySelector('#highest-token-value');

function updateSaveButton(text) {
  if (text.trim() === '') {
    saveBtn.disabled = true;
    saveBtn.style.opacity = '0.5';
    saveBtn.style.cursor = 'not-allowed';
  } else {
    saveBtn.disabled = false;
    saveBtn.style.opacity = '1';
    saveBtn.style.cursor = 'pointer';
  }
}

// Sync button state immediately on page load
updateSaveButton(textarea.value);

// Listens for keystrokes, paste, and drag-and-drop to dynamically toggle button states
['input', 'paste', 'drop'].forEach(function(eventName) {
  textarea.addEventListener(eventName, function () {
    // Use setTimeout so paste/drop value is available when we read it
    setTimeout(function () {
      const currentText = textarea.value;
      const analysis = analyzeText(currentText);

      statChars.textContent = 'Characters: ' + analysis.characters;
      statWords.textContent = 'Words: ' + analysis.words;
      statTokens.textContent = 'Estimated tokens: ' + analysis.tokens;

      updateSaveButton(currentText);
    }, 0);
  });
});

saveBtn.addEventListener('click', function() {
  if (textarea.value.trim() === '') return;

  saveSnapshot(textarea.value);
  renderHistory();
  updateHighestTokenDisplay();
  
  // Resets layout form states following validation storage
  textarea.value = '';
  updateSaveButton('');
  statChars.textContent = 'Characters: 0';
  statWords.textContent = 'Words: 0';
  statTokens.textContent = 'Estimated tokens: 0';
});

clearBtn.addEventListener('click', function() {
  clearHistory();
  renderHistory();
  updateHighestTokenDisplay();
});

function renderHistory() {
  historyList.innerHTML = '';
  const currentHistory = getHistory();

  currentHistory.forEach(function(entry) {
    const li = document.createElement('li');
    li.style.backgroundColor = 'var(--color-surface)';
    li.style.border = '1px solid var(--color-border)';
    li.style.padding = '15px';
    li.style.borderRadius = '8px';
    li.style.fontSize = '0.95rem';
    li.style.color = 'var(--color-text-primary)';
    
    li.textContent = `[${entry.timestamp}] ${entry.label}: ${entry.tokens} tokens, ${entry.words} words, ${entry.characters} characters`;
    historyList.appendChild(li);
  });
}

function updateHighestTokenDisplay() {
  const maxTokens = getHighestTokenCount();
  if (maxTokens === 0) {
    highestTokenBadge.style.display = 'none';
  } else {
    highestTokenValue.textContent = maxTokens;
    highestTokenBadge.style.display = 'block';
  }
}