import { analyzeText, calculateCost } from './utils.js';
import { saveSnapshot, clearHistory, getHistory } from './history.js';

const themeToggle = document.querySelector('#theme-toggle');
const fileInput = document.querySelector('#fileInput');
const textarea = document.querySelector('#inputText');
const modelSelect = document.querySelector('#modelSelect');
const statChars = document.querySelector('#stat-chars');
const statWords = document.querySelector('#stat-words');
const statTokens = document.querySelector('#stat-tokens');
const costEstimate = document.querySelector('#cost-estimate');
const saveBtn = document.querySelector('#save-btn');
const copyBtn = document.querySelector('#copy-btn');
const clearBtn = document.querySelector('#clear-btn');
const historyList = document.querySelector('#history-list');

function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
  }
  if (themeToggle) {
    themeToggle.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
  }
}

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
}

function updateStats() {
  const stats = analyzeText(textarea.value);
  const price = modelSelect.value;

  statChars.textContent = 'Characters: ' + stats.characters;
  statWords.textContent = 'Words: ' + stats.words;
  statTokens.textContent = 'Estimated tokens: ' + stats.tokens;
  costEstimate.textContent =
    'Estimated Input Cost: $' + calculateCost(stats.tokens, price);
  saveBtn.disabled = textarea.value.trim() === '';
}

function renderHistory() {
  historyList.innerHTML = '';

  getHistory().forEach((snapshot) => {
    const li = document.createElement('li');

    const label = document.createElement('span');
    label.className = 'snapshot-label';
    label.textContent = snapshot.label;

    const time = document.createElement('span');
    time.className = 'snapshot-time';
    time.textContent = snapshot.timestamp;

    const model = document.createElement('span');
    model.className = 'snapshot-model';
    model.textContent = snapshot.model;

    const stats = document.createElement('div');
    stats.className = 'snapshot-stats';
    stats.innerHTML =
      '<span>Tokens: ' +
      snapshot.tokens +
      '</span><span>Words: ' +
      snapshot.words +
      '</span><span>Characters: ' +
      snapshot.characters +
      '</span>';

    li.appendChild(label);
    li.appendChild(time);
    li.appendChild(model);
    li.appendChild(stats);
    historyList.appendChild(li);
  });
}

initTheme();

if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    textarea.value = reader.result;
    updateStats();
  };
  reader.readAsText(file);
});

textarea.addEventListener('input', updateStats);
modelSelect.addEventListener('change', updateStats);

saveBtn.addEventListener('click', () => {
  const selectedOption = modelSelect.options[modelSelect.selectedIndex].text;
  saveSnapshot(textarea.value, selectedOption);
  renderHistory();
});

clearBtn.addEventListener('click', () => {
  clearHistory();
  renderHistory();
});

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(textarea.value);
});
