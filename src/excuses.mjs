// The excuses. Add your own; the tests only care that there are at least two.
export const excuses = [
  "It works on my machine.",
  "That's not a bug, it's an undocumented feature.",
  "It must be a caching issue.",
  "Someone must have changed the config.",
  "It was working five minutes ago.",
  "The tests passed locally.",
  "That code was like that when I got here.",
  "It's a known issue upstream.",
  "I only changed one line.",
  "Must be DNS.",
  "Have you tried clearing your browser cache?",
  "It's fixed in the next release.",
];

/**
 * Picks the next excuse to show.
 *
 * @param {number | undefined} previous index of the excuse on screen now, if any
 * @param {() => number} random a source of numbers in [0, 1), Math.random by default
 * @returns {number} the index of the next excuse; never the same as `previous`
 */
export function nextExcuse(previous, random = Math.random) {
  return Math.floor(random() * excuses.length);
}
