export function cleanText(text) {
  return text.trim();
}

export function splitIntoWords(text) {
  return text.split(" ");
}

export function removeEmptyWords(words) {
  return words.filter((word) => word.length > 0);
}

export function estimateTokens(words) {
  return Math.ceil(words.length * 0.75);
}

export function analyzeText(text) {
  const cleaned = cleanText(text);
  const words = splitIntoWords(cleaned);
  const filtered = removeEmptyWords(words);

  return {
    characters: cleanText(text).length,
    words: filtered.length,
    tokens: estimateTokens(filtered),
  };
}

export function calculateCost(tokens, pricePerMillion) {
  return (tokens * (parseFloat(pricePerMillion) / 1000000)).toFixed(5);
}
