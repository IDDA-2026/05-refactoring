function cleanText(text) {
  return text.trim();
}

function splitIntoWords(text) {
  return text.split(/\s+/);
}

function removeEmptyWords(words) {
  return words.filter(function(word) {
    return word !== '';
  });
}

function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

function analyzeText(text) {
  const cleaned = cleanText(text);

  if (cleaned === '') {
    return {
      characters: 0,
      words: 0,
      tokens: 0
    };
  }

  const words = splitIntoWords(cleaned);
  const filtered = removeEmptyWords(words);

  return {
    characters: cleaned.length,
    words: filtered.length,
    tokens: estimateTokens(cleaned)
  };
}

export default analyzeText;