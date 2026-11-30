/**
 * Caption parser for the Telegram paper inbox (TODO 1.11).
 *
 * Accepted shapes (case/emoji/punctuation tolerant):
 *   sem3 os 2023
 *   s4 ds 2024 back
 *   Semester 3 - Operating Systems - 2023
 *   4th sem data structures 2024 special
 *
 * The subject is matched against the generated subject index by id (os),
 * short name (operating systems) or a unique word inside it. A missing or
 * ambiguous subject returns an `error` so the bot can ask for one more line
 * instead of guessing.
 */

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/([a-z])(\d)/g, '$1 $2')
    .replace(/(\d)([a-z])/g, '$1 $2')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');

const STOP_WORDS = new Set([
  'sem',
  'semester',
  's',
  'st',
  'nd',
  'rd',
  'th',
  'back',
  'special',
  'regular',
  'paper',
  'papers',
  'pyq',
  'pyqs',
  'question',
  'questions',
  'year',
  'exam',
  'exams',
  'bteup',
  'pdf',
  'photo',
  'photos',
  'image',
  'images',
  'upload',
  'old',
  'previous',
  'prev',
  'the',
  'of',
  'and',
  'for',
  'with',
]);

const hasWords = (haystack, needle) => ` ${haystack} `.includes(` ${needle} `);

function scoreSubject(captionWords, phrase, subject) {
  const id = normalize(subject.id);
  const idCompact = id.replace(/ /g, '');
  const shortName = normalize(subject.shortName);
  const shortCompact = shortName.replace(/ /g, '');
  const phraseCompact = phrase.replace(/ /g, '');

  if (phrase === id || phraseCompact === idCompact) return 130;
  if (phrase === shortName || phraseCompact === shortCompact) return 120;
  if (hasWords(phrase, id)) return 110;
  if (shortName.startsWith(`${phrase} `)) return 100 + phrase.length;
  if (hasWords(phrase, shortName)) return 90 + shortName.length;

  const nameWords = new Set(shortName.split(' ').filter((w) => w.length >= 4 && !STOP_WORDS.has(w)));
  const hitLength = captionWords.filter((w) => nameWords.has(w)).join('').length;
  if (hitLength) return 60 + hitLength;

  return 0;
}

/**
 * @param {string} raw     Telegram caption (or follow-up text message).
 * @param {Array<{id: string, code: string, shortName: string, semester: number}>} subjectIndex
 * @returns {{year: number, semester: number, subjectId: string, shortName: string, kind: 'regular'|'back'|'special'}
 *          | {error: string, year?: number, semester?: number, subjectId?: string}}
 */
export function parseCaption(raw, subjectIndex) {
  const text = normalize(raw);
  if (!text) return { error: 'empty' };

  const yearMatch = text.match(/\b(20\d{2})\b/);
  const semMatch =
    text.match(/\b(?:sem|semester|s)\s*([1-6])\b/) ??
    text.match(/\b([1-6])\s*(?:st|nd|rd|th)?\s*(?:sem|semester)\b/);
  const kind = /\bspecial\b/.test(text) ? 'special' : /\bback\b/.test(text) ? 'back' : 'regular';

  if (!yearMatch) return { error: 'missing year', semester: semMatch ? Number(semMatch[1]) : undefined };
  const year = Number(yearMatch[1]);
  if (!semMatch) return { error: 'missing semester', year };
  const semester = Number(semMatch[1]);

  if (![1, 3, 4, 5, 6].includes(semester)) {
    return { error: 'unsupported semester', year, semester };
  }

  const stop = new Set([...STOP_WORDS, yearMatch[1], String(semester)]);
  const captionWords = text.split(' ').filter((w) => w && !stop.has(w));
  const phrase = captionWords.join(' ');
  if (!phrase) return { error: 'missing subject', year, semester };

  const pool = subjectIndex.filter((s) => s.semester === semester);
  const ranked = pool
    .map((subject) => ({ subject, score: scoreSubject(captionWords, phrase, subject) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (ranked.length === 0) return { error: 'unknown subject', year, semester };
  if (ranked.length > 1 && ranked[0].score === ranked[1].score) {
    return { error: 'ambiguous subject', year, semester };
  }

  const subject = ranked[0].subject;
  return { year, semester, subjectId: subject.id, shortName: subject.shortName, kind };
}
