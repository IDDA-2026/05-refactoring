import { analyzeText, characterCount } from './utils.js';
import { getHistory, addSnapshot, clearHistory } from './history.js';

const textarea = document.querySelector('#inputText');
const resultEl = document.querySelector('#result');
const statChars = document.querySelector('#stat-chars');
const statWords = document.querySelector('#stat-words');
const statTokens = document.querySelector('#stat-tokens');
const saveBtn = document.querySelector('#save-btn');
const clearBtn = document.querySelector('#clear-btn');
const historyList = document.querySelector('#history-list');


clearBtn.addEventListener('click', () => {
    clearHistory();
    renderHistory();
})
textarea.addEventListener('input', () => {
    const analysis = analyzeText(textarea.value);
    statChars.textContent = 'Characters: ' + analysis.characters;
    statWords.textContent = 'Words: ' + analysis.words;
    statTokens.textContent = 'Estimated tokens: ' + analysis.tokens;
});

saveBtn.addEventListener('click', () => {
    if (textarea.value.trim() === '') {
        alert("Textarea is empty");
        return;
    }
    addSnapshot(textarea.value);
    renderHistory();
});

function renderHistory() {
    historyList.innerHTML = '';
    const currentHistory = getHistory();
    currentHistory.forEach(function (entry) {
        const li = document.createElement('li');
        li.textContent = entry.label + ' ' + entry.tokens + ' tokens, ' + entry.words + ' words, ' + entry.characters + ' characters';
        historyList.appendChild(li);
    });
}

textarea.addEventListener('input', () => {
    const tokens = characterCount(textarea.value);
    resultEl.textContent = 'Estimated tokens: ' + tokens;
});