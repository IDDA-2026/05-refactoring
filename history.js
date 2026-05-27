import analyzeText from './utils.js';

const history = [];

export function saveSnapshot(textValue) {
  const analysis = analyzeText(textValue);
  analysis.label = 'Snapshot ' + (history.length + 1);
  analysis.timestamp = new Date().toLocaleTimeString();
  history.push(analysis);
  return history;
}

export function clearHistory() {
  history.length = 0;
  return history;
}

export function getHighestTokenCount() {
  if (history.length === 0) return 0;
  const tokenCounts = history.map(function(entry) { 
    return entry.tokens; 
  });
  return Math.max(...tokenCounts);
}

export function getHistory() {
  return history;
}