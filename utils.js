export function cleanText(text) {
  return text.trim();
}

export function splitIntoWords(text) {
  return text.split(" ");
}

export function removeEmptyWords(words) {
  return words.filter(function(word) {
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

export function countWords(text) {
  const cleaned = cleanText(text);
  const words = splitIntoWords(cleaned);
  return removeEmptyWords(words).length;
}

export function characterCount(text) {
  return cleanText(text).length;
}

export function estimateCost(tokenCount, pricePerMillionTokens) {
  return (tokenCount / 1000000) * pricePerMillionTokens;
}

export function formatCost(cost) {
  return "$" + cost.toFixed(6);
}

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
