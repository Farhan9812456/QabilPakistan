// Finds which services fit a problem typed in English, Roman Urdu or Urdu.

export interface ServiceWords {
  id: string;
  /** Found anywhere in an English word, or at the start of an Urdu word. */
  words: readonly string[];
  /** Found only as a complete word, so "ac" does not match "back". */
  wholeWords?: readonly string[];
  /** The service's own name, so typing "plumber" works too. */
  names?: readonly string[];
}

/** Lower case, one space around every word, and one spelling per Urdu letter. */
function normalise(text: string): string {
  const words = text
    .toLowerCase()
    .replace(/\ba\s?[./]\s?c\b/g, 'ac')
    .replace(/[ً-ْٰ‌]/g, '')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[هة]/g, 'ہ')
    .replace(/اےسی/g, 'اے سی')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
  return ` ${words.join(' ')} `;
}

const isLatin = (word: string) => /^[a-z]/.test(word);

// Urdu nouns change their ending: پنکھا becomes پنکھے, صوفہ becomes صوفے.
const urduStem = (word: string) => word.replace(/(?<=.{3})[اہ]$/, '');

function contains(text: string, word: string): boolean {
  // Urdu words match from their start only: وائرنگ (wiring) ends in رنگ (paint).
  return isLatin(word) ? text.includes(word) : text.includes(` ${urduStem(word)}`);
}

export function findServices(query: string, services: readonly ServiceWords[]): string[] {
  const text = normalise(query);

  const matches = services.filter(
    (service) =>
      [...service.words, ...(service.names ?? [])].some((word) => contains(text, word)) ||
      service.wholeWords?.some((word) => text.includes(` ${word} `)),
  );
  if (matches.length) return matches.map((service) => service.id);

  // Nothing yet: the last word may be half typed, such as "bij" for "bijli".
  const lastWord = text.trim().split(' ').pop() ?? '';
  if (lastWord.length < 3) return [];
  return services
    .filter((service) => service.words.some((word) => word.startsWith(lastWord)))
    .map((service) => service.id);
}
