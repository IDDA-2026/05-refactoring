import { analyzeText } from './utils.js';

const history = [];

export function getHistory() {
  return history;
}

export function saveSnapshot(text, selectedModelName) {
  const analysis = analyzeText(text);
  analysis.label = 'Snapshot ' + (history.length + 1);
  analysis.model = selectedModelName;
  analysis.timestamp = new Date().toLocaleTimeString();
  history.push(analysis);
}

export function clearHistory() {
  history.length = 0;
}
