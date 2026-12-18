import type { TransliterationStandard } from "../../types.js";

/**
 * Armenian national standard ՀՍՏ 393-2017, System B (simple transliteration).
 *
 * Source: ՀՍՏ 393-2017 «Հայկական այբուբենի տառերի գրադարձությունը լատիներեն
 * այբուբենի տառերով. Կանոններ և կիրառման ցուցումներ», Appendix 1. In force
 * since 2017-11-15. The standard defines two systems: System A is ISO 9985
 * (the `iso-9985` profile); System B, encoded here, uses digraphs instead of
 * diacritics. Its section 5.2 applies it to given names and surnames, and the
 * Republic of Armenia passport rules refer to it for the Latin name.
 *
 * Position rules are the only context the table states:
 *   - ե is "ye" at the start of a word and "e" everywhere else, including
 *     after a vowel (Մարիետա → Marieta).
 *   - ո is "vo" at the start of a word and "o" everywhere else. The table
 *     makes no exception for initial ով.
 *   - ու is "u" in every position (Ուստիան → Ustian).
 *   - և is "ev" in every position.
 *
 * Not in the table, decided here:
 *   - A standalone ւ (classical spelling outside ու and եւ) takes the value
 *     System A of the same standard gives it, "w".
 *   - The classical spelling եւ is read as the ligature և, "ev".
 *   - Armenian punctuation maps as in the other Latin profiles.
 */
export const hst3932017: TransliterationStandard = {
  id: "hst-393-2017",
  name: "ՀՍՏ 393-2017 System B (Armenian national standard)",
  targetScript: "latin",
  reversible: false,

  charMappings: [
    { armenian: "ա", target: "a" },
    { armenian: "բ", target: "b" },
    { armenian: "գ", target: "g" },
    { armenian: "դ", target: "d" },
    {
      armenian: "ե",
      target: "e",
      reverseDefault: true,
      contextRules: [{ condition: { wordInitial: true }, target: "ye" }],
    },
    { armenian: "զ", target: "z" },
    { armenian: "է", target: "e", reverseDefault: false },
    { armenian: "ը", target: "i", reverseDefault: false },
    { armenian: "թ", target: "th" },
    { armenian: "ժ", target: "zh" },
    { armenian: "ի", target: "i", reverseDefault: true },
    { armenian: "լ", target: "l" },
    { armenian: "խ", target: "kh" },
    { armenian: "ծ", target: "ts" },
    { armenian: "կ", target: "k" },
    { armenian: "հ", target: "h" },
    { armenian: "ձ", target: "dz" },
    { armenian: "ղ", target: "gh" },
    { armenian: "ճ", target: "tch" },
    { armenian: "մ", target: "m" },
    { armenian: "յ", target: "y" },
    { armenian: "ն", target: "n" },
    { armenian: "շ", target: "sh" },
    {
      armenian: "ո",
      target: "o",
      reverseDefault: true,
      contextRules: [{ condition: { wordInitial: true }, target: "vo" }],
    },
    { armenian: "չ", target: "ch" },
    { armenian: "պ", target: "p" },
    { armenian: "ջ", target: "j" },
    { armenian: "ռ", target: "r", reverseDefault: false },
    { armenian: "ս", target: "s" },
    { armenian: "վ", target: "v" },
    { armenian: "տ", target: "t" },
    { armenian: "ր", target: "r", reverseDefault: true },
    { armenian: "ց", target: "c" },
    { armenian: "ւ", target: "w" },
    { armenian: "փ", target: "ph" },
    { armenian: "ք", target: "q" },
    { armenian: "օ", target: "o", reverseDefault: false },
    { armenian: "ֆ", target: "f" },
  ],

  sequenceMappings: [
    { armenian: "ու", target: "u" },
    { armenian: "եւ", target: "ev" },
    { armenian: "և", target: "ev" },
  ],

  punctuation: {
    "։": ".",
    "՞": "?",
    "՝": ",",
    "՜": "!",
    "«": '"',
    "»": '"',
  },
};
