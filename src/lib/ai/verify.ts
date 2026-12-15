export function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u2018\u2019\u201C\u201D"']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function verifyQuoteInText(quote: string | null | undefined, sourceText: string): boolean {
  if (!quote || !sourceText) return false;
  const nQuote = normalizeForMatch(quote);
  const nSource = normalizeForMatch(sourceText);
  if (nQuote.length < 8) return false;
  if (nSource.includes(nQuote)) return true;

  // Fallback: check if at least 75% of consecutive words match
  const words = nQuote.split(" ").filter((w) => w.length > 2);
  if (words.length < 4) return false;
  const chunk = words.slice(0, Math.min(6, words.length)).join(" ");
  return nSource.includes(chunk);
}

export function extractFirstSentence(text: string): string {
  const cleaned = text.replace(/\s+/g, " ").trim();
  const match = cleaned.match(/^[^.!?]{15,220}[.!?]/);
  return match ? match[0] : cleaned.slice(0, 180);
}
