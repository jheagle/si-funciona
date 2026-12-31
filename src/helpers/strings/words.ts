/**
 * The kinds of word, in the order they are tried. \p{M} is an accent stored as its own character after the letter
 * ('e' + U+0301), which stays with that letter.
 * 1. Digits: '87'
 * 2. An acronym straight before a capitalized word: 'JSON' in 'JSONResponse'
 * 3. Lowercase letters, with or without a capital first: 'red', 'Über'
 * 4. Uppercase letters: 'DOG', 'ÉTÉ'
 * 5. Letters of a script without upper and lower case: '日本語', 'שלום'
 */
const wordPattern = /\p{Nd}+|(?:\p{Lu}\p{M}*)+(?=\p{Lu}\p{M}*\p{Ll})|(?:\p{Lu}\p{M}*)?\p{Ll}[\p{Ll}\p{Lm}\p{M}]*|(?:\p{Lu}\p{M}*)+|[\p{Lo}\p{Lm}][\p{Lo}\p{Lm}\p{M}]*/gu

/**
 * Split a string into sets of numbers or letters - the shared tokenizer behind camelCase/kabobCase/snakeCase/
 * titleCase, so each can rebuild the string in its own casing style. An acronym is its own word, also when the next
 * word follows it straight away: 'parseJSONResponse' is parse / JSON / Response, 'XMLHttpRequest' XML / Http / Request.
 * As in lodash and change-case, a plural acronym can't be told from an acronym followed by a word: 'MyAPIs' is
 * My / AP / Is.
 * Letters of any language count, and keep their accents: 'crèmeBrûlée' is crème / Brûlée.
 * A string with nothing to match (blank, or only separators) has no words: an empty list.
 * @param str - The string to split.
 */
const words = (str: string): Array<string> => str.match(wordPattern) ?? []

export default words
