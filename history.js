import { analyzeText } from './utils.js';

const history = [];
export function getHistory() {
    return history;
}

export function addSnapshot(text) {
    const analysis = analyzeText(text);
    analysis.label = 'Snapshot ' + (history.length + 1);
    history.push(analysis);
    
    console.log(history);
    if (history.length > 1) {
        const tokenCounts = history.map(e => e.tokens);
        const maxTokens = Math.max(...tokenCounts);
        console.log("Highest token count across all snapshots:", maxTokens);
    }
    return history;
}
export function clearHistory() {
    history.length = 0;
}