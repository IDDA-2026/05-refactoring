function cleanText(text) {
    return text.trim();
}

function splitIntoWords(text) {
    return text.split(" ");
}

function removeEmptyWords(words) {
    return words.filter(function(word) {
        return word !== "";
    });
}

function estimateTokens(words) {
    return Math.ceil(words.length * 0.75);
}

function countTokens(text) {
    const cleaned = cleanText(text);
    const words = splitIntoWords(cleaned);
    const filtered = removeEmptyWords(words);
    return estimateTokens(filtered);
}

console.log(countTokens("Hello"));
console.log(countTokens("Hello, world!"));
console.log(countTokens("The quick brown fox jumps over the lazy dog"));
console.log(countTokens("  I am learning JavaScript   today  "));