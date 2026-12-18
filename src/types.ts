/** Latin-script transliteration standards */
export type LatinStandard =
  | "bgn-pcgn"
  | "iso-9985"
  | "hubschmann-meillet"
  | "ala-lc"
  | "hst-393-2017";

/** Cyrillic-script transliteration standards */
export type CyrillicStandard =
  | "ru-geo-kt-1974"
  | "ru-geo-ra-2011"
  | "ru-proper-vartapetyan-1961"
  | "ru-phonetic-eastern";

/** IPA transcription standards */
export type IpaStandard = "ipa-eastern" | "ipa-western";

/** All supported transliteration standards */
export type Standard = LatinStandard | CyrillicStandard | IpaStandard;

/**
 * Transliteration direction. `to-armenian` reads text written in a reversible
 * standard (ISO 9985, Hübschmann-Meillet) back into Armenian.
 */
export type Direction = "from-armenian" | "to-armenian";

/** Standards that can be read back into Armenian exactly */
export type ReversibleStandard = "iso-9985" | "hubschmann-meillet";

/**
 * Options for the transliterate function. Reading back into Armenian has no
 * default standard, since the default (BGN/PCGN) is not reversible.
 */
export type TransliterateOptions =
  | {
      /** Transliteration standard to use. Default: "bgn-pcgn" */
      standard?: Standard;
      /** Direction of transliteration. Default: "from-armenian" */
      direction?: "from-armenian";
    }
  | {
      /** A reversible standard the text is written in */
      standard: ReversibleStandard;
      direction: "to-armenian";
    };

/** Position of a token within a word */
export type LetterPosition = "initial" | "medial" | "final" | "isolated";

/** Target script for a standard */
export type TargetScript = "latin" | "cyrillic" | "ipa";

/** Context condition for position-dependent mapping rules */
export interface ContextCondition {
  /** Token is at word start (initial or isolated) */
  wordInitial?: boolean;
  /** Next Armenian token value is one of these (lowercase canonical) */
  followedBy?: readonly string[];
  /** Previous Armenian token value is one of these (lowercase canonical) */
  precededBy?: readonly string[];
  /** Token is at a specific position within the word */
  position?: LetterPosition | readonly LetterPosition[];
  /** Invert: negate the followedBy check (match when NOT followed by) */
  notFollowedBy?: readonly string[];
}

/** A context-dependent override rule */
export interface ContextRule {
  condition: ContextCondition;
  target: string;
}

/** Mapping for a single Armenian letter */
export interface CharMapping {
  /** Armenian letter (lowercase canonical form) */
  armenian: string;
  /** Default transliteration output (lowercase) */
  target: string;
  /** When multiple Armenian letters map to the same target, mark one as the reverse default */
  reverseDefault?: boolean;
  /** Context-dependent overrides, evaluated in order (first match wins) */
  contextRules?: readonly ContextRule[];
}

/** Mapping for a multi-character Armenian sequence */
export interface SequenceMapping {
  /** Armenian sequence (lowercase canonical), e.g. "ու" */
  armenian: string;
  /** Default transliteration output */
  target: string;
  /** Reverse default flag */
  reverseDefault?: boolean;
  /** Context-dependent overrides */
  contextRules?: readonly ContextRule[];
}

/** Complete definition of a transliteration standard */
export interface TransliterationStandard {
  /** Standard identifier */
  id: Standard;
  /** Human-readable name */
  name: string;
  /** Target script */
  targetScript: TargetScript;
  /** Whether this standard supports lossless round-trip */
  reversible: boolean;
  /** Single-letter mappings (38 Armenian letters) */
  charMappings: readonly CharMapping[];
  /** Multi-character sequence mappings, ordered longest-first */
  sequenceMappings: readonly SequenceMapping[];
  /** Armenian punctuation to target punctuation */
  punctuation: Record<string, string>;
}
