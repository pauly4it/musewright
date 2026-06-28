const WORD_RE = /[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*/gu;

export function getWords(text) {
  return String(text || "").match(WORD_RE) || [];
}

export function wordCount(text) {
  return getWords(text).length;
}

export function paragraphCount(text) {
  return String(text || "")
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean).length;
}

export function sentenceCount(text) {
  const normalized = String(text || "").trim();
  if (!normalized) return 0;
  const matches = normalized.match(/[^.!?]+[.!?]+(?:\s|$)/g);
  return matches ? matches.length : 1;
}

export function repeatedWords(text, limit = 10) {
  const counts = new Map();
  for (const word of getWords(text)) {
    const key = word.toLowerCase();
    if (key.length < 4) continue;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts.entries()]
    .filter(([, count]) => count > 1)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word, count]) => ({ word, count }));
}

export function textMetrics(text) {
  return {
    wordCount: wordCount(text),
    sentenceCount: sentenceCount(text),
    paragraphCount: paragraphCount(text),
    repeatedWords: repeatedWords(text, 8)
  };
}
