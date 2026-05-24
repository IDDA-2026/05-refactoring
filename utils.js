export function analyzeText(text) {
    const cleaned = cleanText(text);
    const words = splitIntoWords(cleaned);
    const filtered = removeEmptyWords(words);

    return {
        characters: cleaned.length,
        words: filtered.length,
        tokens: estimateTokens(filtered)
    };
}
export function cleanText(text) {
    return text.trim();
}
export function splitIntoWords(text) {
    return text.split(" ");
}
export function removeEmptyWords(words) {
    return words.filter(function (word) {
        return word !== "";
    });
}
export function estimateTokens(words) {
    return Math.ceil(words.length * 0.75);
}

export function countTokens(text) {
    const cleaned = cleanText(text);
    const words = splitIntoWords(cleaned);
    const filtered = removeEmptyWords(words);
    return estimateTokens(filtered);
}
export function estimateCost(tokenCount, pricePerMillion) {
    const cost = (tokenCount / 1000000) * pricePerMillion;
    return cost.toFixed(6);
}

export function characterCount(text) {
    return cleanText(text).length;
}