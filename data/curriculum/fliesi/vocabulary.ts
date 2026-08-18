/**
 * PRÜFI — FLIESI
 * Vocabulary System
 *
 * vocabulary.ts defines HOW FLIESI handles vocabulary.
 *
 * It does NOT contain 365 daily vocabulary lessons.
 *
 * Instead, it defines:
 *
 *   - vocabulary categories
 *   - vocabulary states
 *   - acquisition strategies
 *   - recycling rules
 *   - contextualisation
 *   - collocations
 *   - register
 *   - spoken vocabulary
 *   - vocabulary retrieval
 *   - vocabulary expansion
 *
 * The engine dynamically combines these rules with:
 *
 *   seed
 *   +
 *   pattern
 *   +
 *   situation
 *   +
 *   learner state
 *
 * to generate unlimited practice.
 */


/* ============================================================
 * VOCABULARY TYPES
 * ============================================================
 */

import type { FliesiModality } from "./audio";

export type FliesiVocabularyType =
  | "word"
  | "verb"
  | "adjective"
  | "adverb"
  | "noun"
  | "chunk"
  | "collocation"
  | "idiom"
  | "phrasal-expression"
  | "filler"
  | "particle"
  | "connector"
  | "preposition"
  | "verb-preposition"
  | "sentence-pattern"
  | "conversation-function";


export type FliesiVocabularyRegister =
  | "neutral"
  | "casual"
  | "informal"
  | "formal"
  | "professional"
  | "spoken"
  | "written"
  | "regional";


export type FliesiVocabularyState =
  | "new"
  | "recognised"
  | "understood"
  | "controlled"
  | "retrievable"
  | "spontaneous"
  | "automatic"
  | "needs-recycling";


export type FliesiVocabularyPriority =
  | "essential"
  | "high"
  | "medium"
  | "low"
  | "personal";


export type FliesiVocabularyUse =
  | "everyday"
  | "conversation"
  | "work"
  | "school"
  | "housing"
  | "shopping"
  | "travel"
  | "social"
  | "administration"
  | "relationships"
  | "opinion"
  | "narration"
  | "problem-solving"
  | "professional";


/* ============================================================
 * VOCABULARY ITEM
 * ============================================================
 */

export interface FliesiVocabularyItem {

  id: string;

  german: string;

  type: FliesiVocabularyType;

  /**
   * English meaning is a support mechanism,
   * not the primary teaching mechanism.
   */
  meaning?: string;

  register: FliesiVocabularyRegister;

  priority: FliesiVocabularyPriority;

  uses: FliesiVocabularyUse[];

  /**
   * Useful combinations the learner should
   * encounter with this item.
   */
  collocations?: string[];

  /**
   * Important grammatical information.
   */
  grammar?: {

    article?: string;

    plural?: string;

    case?: string;

    auxiliary?: "haben" | "sein";

    separable?: boolean;

    reflexive?: boolean;

    prepositions?: string[];

  };

  /**
   * Spoken-language information.
   */
  spoken?: {

    common: boolean;

    conversational: boolean;

    filler?: boolean;

    particle?: boolean;

    pronunciationNotes?: string[];

  };

  /**
   * Related vocabulary.
   */
  related?: {

    synonyms?: string[];

    antonyms?: string[];

    wordFamily?: string[];

    commonlyConfusedWith?: string[];

  };
}


/* ============================================================
 * VOCABULARY LEARNING STATE
 * ============================================================
 */

export interface FliesiVocabularyProgress {

  seedId: string;

  state: FliesiVocabularyState;

  /**
   * Can the learner recognise it?
   */
  recognition: number;

  /**
   * Can the learner understand it in context?
   */
  comprehension: number;

  /**
   * Can the learner deliberately produce it?
   */
  controlledProduction: number;

  /**
   * Can the learner retrieve it without prompting?
   */
  spontaneousRetrieval: number;

  /**
   * Can the learner use it naturally?
   */
  naturalness: number;

  /**
   * Spoken automaticity.
   */
  spokenAutomaticity: number;

  /**
   * How stable the vocabulary item is over time.
   */
  retention: number;

  /**
   * Number of successful meaningful uses.
   */
  successfulUses: number;

  /**
   * Number of failed or awkward attempts.
   */
  unsuccessfulUses: number;

  /**
   * Last time it was practised.
   */
  lastPracticed?: string;

  /**
   * Whether FLIESI should actively recycle it.
   */
  needsRecycling: boolean;
}


/* ============================================================
 * VOCABULARY ACQUISITION MODES
 * ============================================================
 */

export type FliesiVocabularyMode =
  | "context-first"
  | "conversation"
  | "voice"
  | "reading"
  | "listening"
  | "contrast"
  | "reformulation"
  | "retrieval"
  | "recycling"
  | "collocation"
  | "word-family"
  | "register"
  | "personalisation";


/* ============================================================
 * VOCABULARY STRATEGY
 * ============================================================
 */

export interface FliesiVocabularyStrategy {

  id: string;

  name: string;

  mode: FliesiVocabularyMode;

  objective: string;

  sequence: string[];

  aiInstructions: string[];

  successCriteria: string[];

  suitableStates: FliesiVocabularyState[];

  voiceSuitable: boolean;

  conversational: boolean;
}


/* ============================================================
 * 1. CONTEXT-FIRST VOCABULARY
 * ============================================================
 */

export const CONTEXT_FIRST_STRATEGY: FliesiVocabularyStrategy = {

  id: "vocabulary-context-first",

  name: "Context Before Definition",

  mode: "context-first",

  objective:
    "Help the learner understand vocabulary through meaningful context before relying on translation or dictionary-style explanation.",

  sequence: [
    "Introduce the vocabulary naturally.",
    "Place it in a realistic situation.",
    "Allow the learner to infer or understand the meaning.",
    "Check comprehension through interaction.",
    "Only explain directly if necessary.",
    "Ask the learner to reuse the vocabulary."
  ],

  aiInstructions: [
    "Prefer context over isolated definitions.",
    "Do not introduce unnecessary English translations.",
    "Use realistic situations.",
    "Do not turn every vocabulary encounter into a vocabulary lesson.",
    "Return to conversation quickly."
  ],

  successCriteria: [
    "Learner understands the vocabulary in context.",
    "Learner can recognise it later.",
    "Learner can use it with support."
  ],

  suitableStates: [
    "new",
    "recognised"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 2. COLLOCATION
 * ============================================================
 */

export const COLLOCATION_STRATEGY: FliesiVocabularyStrategy = {

  id: "vocabulary-collocation",

  name: "Vocabulary Through Collocation",

  mode: "collocation",

  objective:
    "Teach vocabulary as natural combinations rather than isolated dictionary entries.",

  sequence: [
    "Introduce the target word.",
    "Introduce one common combination.",
    "Use the combination in a realistic sentence.",
    "Ask the learner to reuse it.",
    "Change the context.",
    "Recycle the combination later."
  ],

  aiInstructions: [
    "Prefer high-frequency combinations.",
    "Teach words together with the language they naturally attract.",
    "Avoid producing artificial combinations merely to practise a word.",
    "Prioritise spoken usefulness."
  ],

  successCriteria: [
    "Learner remembers the word with its natural combination.",
    "Learner can produce the combination.",
    "Learner can adapt it to a new context."
  ],

  suitableStates: [
    "understood",
    "controlled",
    "retrievable"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 3. CONVERSATIONAL VOCABULARY
 * ============================================================
 */

export const CONVERSATIONAL_VOCABULARY_STRATEGY:
  FliesiVocabularyStrategy = {

  id: "vocabulary-conversation",

  name: "Vocabulary in Conversation",

  mode: "conversation",

  objective:
    "Move vocabulary from deliberate recall into spontaneous conversation.",

  sequence: [
    "Introduce or recycle the vocabulary.",
    "Use it in a conversational question.",
    "Let the learner respond naturally.",
    "Ask a follow-up question.",
    "Change the conversational context.",
    "Observe spontaneous retrieval."
  ],

  aiInstructions: [
    "Do not tell the learner exactly when they must use the target.",
    "Use natural questions.",
    "Let the learner sometimes choose the vocabulary independently.",
    "Track whether retrieval becomes spontaneous."
  ],

  successCriteria: [
    "Learner retrieves vocabulary without obvious prompting.",
    "Learner uses it appropriately.",
    "Learner can continue the conversation."
  ],

  suitableStates: [
    "controlled",
    "retrievable",
    "spontaneous",
    "automatic"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 4. VOICE VOCABULARY
 * ============================================================
 */

export const VOICE_VOCABULARY_STRATEGY:
  FliesiVocabularyStrategy = {

  id: "vocabulary-voice",

  name: "Spoken Vocabulary Retrieval",

  mode: "voice",

  objective:
    "Determine whether vocabulary known by the learner can be retrieved naturally during spontaneous speech.",

  sequence: [
    "Create a spoken situation.",
    "Ask the learner to respond by voice.",
    "Observe vocabulary retrieval.",
    "Identify hesitation or circumlocution.",
    "Provide a useful alternative if needed.",
    "Ask the learner to speak again.",
    "Recycle the vocabulary in a new situation."
  ],

  aiInstructions: [
    "Distinguish vocabulary ignorance from retrieval difficulty.",
    "Do not penalise hesitation unnecessarily.",
    "If the learner knows the word but cannot retrieve it, create another retrieval opportunity.",
    "Prefer spoken chunks over isolated memorisation.",
    "Return to conversation after feedback."
  ],

  successCriteria: [
    "Learner retrieves useful vocabulary while speaking.",
    "Learner reduces circumlocution.",
    "Learner can reuse the vocabulary in another situation."
  ],

  suitableStates: [
    "understood",
    "controlled",
    "retrievable",
    "spontaneous"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 5. VOCABULARY RETRIEVAL
 * ============================================================
 */

export const RETRIEVAL_STRATEGY: FliesiVocabularyStrategy = {

  id: "vocabulary-retrieval",

  name: "Active Retrieval",

  mode: "retrieval",

  objective:
    "Strengthen the learner's ability to retrieve vocabulary without seeing or hearing the answer first.",

  sequence: [
    "Create a communicative need.",
    "Ask a question or describe a situation.",
    "Allow the learner to retrieve the vocabulary.",
    "Give a light cue if retrieval fails.",
    "Allow another attempt.",
    "Record the result."
  ],

  aiInstructions: [
    "Do not immediately reveal the answer.",
    "Use contextual clues first.",
    "Allow productive struggle.",
    "Do not turn retrieval into a vocabulary quiz unless explicitly appropriate."
  ],

  successCriteria: [
    "Learner retrieves the target independently.",
    "Learner uses it appropriately."
  ],

  suitableStates: [
    "controlled",
    "retrievable",
    "spontaneous"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 6. RECYCLING
 * ============================================================
 */

export const RECYCLING_STRATEGY: FliesiVocabularyStrategy = {

  id: "vocabulary-recycling",

  name: "Spaced Conversational Recycling",

  mode: "recycling",

  objective:
    "Prevent vocabulary from disappearing after its first successful encounter.",

  sequence: [
    "Select vocabulary that has been learned previously.",
    "Wait for an appropriate contextual opportunity.",
    "Reuse the vocabulary naturally.",
    "Observe whether retrieval is spontaneous.",
    "Increase or decrease recycling frequency according to performance."
  ],

  aiInstructions: [
    "Do not announce that an old vocabulary item is being tested.",
    "Recycle naturally.",
    "Prefer meaningful reuse over flashcard-style repetition.",
    "Increase frequency after failed retrieval.",
    "Reduce frequency after repeated automatic use."
  ],

  successCriteria: [
    "Learner retrieves previously learned vocabulary.",
    "Learner uses it correctly in a new context.",
    "Vocabulary becomes increasingly automatic."
  ],

  suitableStates: [
    "understood",
    "controlled",
    "retrievable",
    "spontaneous",
    "needs-recycling"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 7. WORD FAMILY
 * ============================================================
 */

export const WORD_FAMILY_STRATEGY: FliesiVocabularyStrategy = {

  id: "vocabulary-word-family",

  name: "Word Family Expansion",

  mode: "word-family",

  objective:
    "Expand vocabulary efficiently by connecting related forms instead of teaching unrelated words individually.",

  sequence: [
    "Start with a known word.",
    "Introduce a useful related form.",
    "Show the meaning relationship.",
    "Use both forms in context.",
    "Ask the learner to distinguish their uses.",
    "Recycle them later."
  ],

  aiInstructions: [
    "Only introduce genuinely useful related forms.",
    "Do not overwhelm the learner with complete morphological families.",
    "Prioritise words useful for the learner's current level and life."
  ],

  successCriteria: [
    "Learner recognises the relationship.",
    "Learner can distinguish the forms.",
    "Learner can use the relevant form appropriately."
  ],

  suitableStates: [
    "understood",
    "controlled",
    "retrievable"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 8. REGISTER
 * ============================================================
 */

export const REGISTER_STRATEGY: FliesiVocabularyStrategy = {

  id: "vocabulary-register",

  name: "Register Awareness",

  mode: "register",

  objective:
    "Teach learners when vocabulary sounds casual, neutral, formal, professional or particularly spoken.",

  sequence: [
    "Present the neutral expression.",
    "Introduce an alternative with a different register.",
    "Compare the contexts.",
    "Use both in realistic situations.",
    "Ask the learner which expression fits the situation."
  ],

  aiInstructions: [
    "Do not describe every difference as right versus wrong.",
    "Teach appropriateness.",
    "Prioritise everyday German.",
    "Use formal language when the situation requires it.",
    "Make spoken versus written distinctions explicit when useful."
  ],

  successCriteria: [
    "Learner recognises register differences.",
    "Learner chooses appropriate vocabulary for context.",
    "Learner can switch register when required."
  ],

  suitableStates: [
    "understood",
    "controlled",
    "retrievable",
    "spontaneous"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 9. PERSONAL VOCABULARY
 * ============================================================
 */

export const PERSONALISATION_STRATEGY:
  FliesiVocabularyStrategy = {

  id: "vocabulary-personalisation",

  name: "Personal Vocabulary",

  mode: "personalisation",

  objective:
    "Prioritise vocabulary connected to the learner's actual life, interests and recurring communication needs.",

  sequence: [
    "Identify a real situation from the learner's life.",
    "Extract useful vocabulary.",
    "Practise it in that situation.",
    "Reuse it in another related situation.",
    "Track whether the learner begins using it independently."
  ],

  aiInstructions: [
    "Prefer vocabulary the learner is likely to use.",
    "Do not force personalisation where it feels unnatural.",
    "Use previous conversations when appropriate.",
    "Prioritise real communication over vocabulary quantity."
  ],

  successCriteria: [
    "Learner can use the vocabulary in their own life.",
    "Learner begins using the vocabulary spontaneously."
  ],

  suitableStates: [
    "new",
    "understood",
    "controlled",
    "retrievable",
    "spontaneous"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 10. CONTRAST
 * ============================================================
 */

export const CONTRAST_STRATEGY: FliesiVocabularyStrategy = {

  id: "vocabulary-contrast",

  name: "Meaning Contrast",

  mode: "contrast",

  objective:
    "Clarify vocabulary by comparing words that are similar, related or commonly confused.",

  sequence: [
    "Present the first expression.",
    "Present the contrasting expression.",
    "Place both in realistic contexts.",
    "Explain the practical difference.",
    "Ask the learner to choose the appropriate expression.",
    "Use the chosen expression in conversation."
  ],

  aiInstructions: [
    "Only contrast genuinely confusing items.",
    "Use minimal contextual differences.",
    "Avoid dictionary-style explanations when context is sufficient."
  ],

  successCriteria: [
    "Learner understands the difference.",
    "Learner can select the appropriate word."
  ],

  suitableStates: [
    "understood",
    "controlled",
    "retrievable"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 11. REFORMULATION
 * ============================================================
 */

export const REFORMULATION_STRATEGY:
  FliesiVocabularyStrategy = {

  id: "vocabulary-reformulation",

  name: "Vocabulary Upgrade",

  mode: "reformulation",

  objective:
    "Turn acceptable but repetitive or unnatural vocabulary into more precise and natural German.",

  sequence: [
    "Allow the learner to speak naturally.",
    "Identify repetitive, vague or unnatural vocabulary.",
    "Determine what the learner intended.",
    "Offer one natural alternative.",
    "Explain the difference briefly.",
    "Have the learner reuse it."
  ],

  aiInstructions: [
    "Never replace a correct simple word merely to sound advanced.",
    "Prefer natural high-frequency vocabulary.",
    "Do not overload the learner with synonyms.",
    "Preserve the learner's intended meaning."
  ],

  successCriteria: [
    "Learner understands the improved expression.",
    "Learner can reuse it naturally."
  ],

  suitableStates: [
    "controlled",
    "retrievable",
    "spontaneous",
    "automatic"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 12. FILLERS & SMALL WORDS
 *
 * This is a particularly important FLIESI category.
 * ============================================================
 */

export const FILLER_STRATEGY: FliesiVocabularyStrategy = {

  id: "vocabulary-fillers",

  name: "Spoken Fillers and Small Words",

  mode: "conversation",

  objective:
    "Develop natural spoken German through appropriate use of fillers, particles and small conversational expressions.",

  sequence: [
    "Encounter the expression in natural speech.",
    "Establish its conversational function.",
    "Compare a neutral sentence with the expression.",
    "Show the change in tone or conversational force.",
    "Use it in a realistic situation.",
    "Allow the learner to experiment with it.",
    "Recycle it later."
  ],

  aiInstructions: [
    "Do not assign a single fixed English translation to German particles.",
    "Explain conversational effect.",
    "Use context heavily.",
    "Avoid introducing too many particles at once.",
    "Prioritise common spoken expressions.",
    "Distinguish meaning from pragmatic effect."
  ],

  successCriteria: [
    "Learner recognises the expression in speech.",
    "Learner understands its conversational effect.",
    "Learner can use it appropriately."
  ],

  suitableStates: [
    "recognised",
    "understood",
    "controlled",
    "retrievable",
    "spontaneous"
  ],

  voiceSuitable: true,

  conversational: true
};


/* ============================================================
 * 13. VOCABULARY QUALITY RULES
 * ============================================================
 */

export const FLIESI_VOCABULARY_RULES = {

  rules: [

    "Teach useful vocabulary in context rather than as isolated lists.",

    "Prefer high-frequency vocabulary that the learner can actually use.",

    "Teach verbs together with their natural complements and prepositions when relevant.",

    "Teach nouns with their article and plural when relevant.",

    "Teach collocations whenever they materially improve naturalness.",

    "Treat spoken vocabulary as a distinct skill from written vocabulary.",

    "Do not equate vocabulary size with fluency.",

    "Prioritise retrieval and use over recognition.",

    "Recycle vocabulary across different contexts.",

    "Do not force vocabulary into a conversation merely because it is a target.",

    "Use learner-specific vocabulary when it is genuinely useful.",

    "Prefer one highly useful new expression over five low-value words.",

    "When a learner repeatedly circumlocutes a word they already understand, treat this as a retrieval problem rather than automatically as a knowledge problem.",

    "Do not overcorrect vocabulary that is grammatically correct and communicatively appropriate.",

    "When a learner uses an understandable but unnatural expression, provide a natural alternative as an upgrade.",

    "Do not teach synonyms merely for the sake of variety.",

    "Teach register when the difference affects real-world communication.",

    "Use voice practice to test whether vocabulary has become automatic.",

    "Recycle successful vocabulary less frequently once it becomes automatic.",

    "Increase recycling when the learner repeatedly fails to retrieve a vocabulary item."
  ]
};


/* ============================================================
 * 14. VOCABULARY PRIORITY MODEL
 * ============================================================
 *
 * FLIESI should not choose vocabulary randomly.
 * ============================================================
 */

export interface FliesiVocabularySelectionContext {

  level:
    | "A1"
    | "A2"
    | "B1"
    | "B2"
    | "C1"
    | "C2";

  currentTopic?: string;

  currentSituation?: string;

  learnerInterests?: string[];

  weakVocabulary?: string[];

  recentVocabulary?: string[];

  forgottenVocabulary?: string[];

  spokenWeaknesses?: string[];

  preferredModality?: FliesiModality;
}


export const VOCABULARY_SELECTION_RULES = [

  {
    priority: 1,
    criterion: "immediate communication need",
    description:
      "Prefer vocabulary that helps the learner express what they currently need to say."
  },

  {
    priority: 2,
    criterion: "repeated learner weakness",
    description:
      "Prioritise vocabulary the learner repeatedly struggles to retrieve."
  },

  {
    priority: 3,
    criterion: "high everyday usefulness",
    description:
      "Prefer vocabulary likely to occur in normal daily communication."
  },

  {
    priority: 4,
    criterion: "collocation value",
    description:
      "Prefer vocabulary that unlocks useful combinations."
  },

  {
    priority: 5,
    criterion: "spoken usefulness",
    description:
      "Prefer expressions that improve natural spoken German."
  },

  {
    priority: 6,
    criterion: "personal relevance",
    description:
      "Use vocabulary relevant to the learner's actual environment and interests."
  },

  {
    priority: 7,
    criterion: "recycling",
    description:
      "Bring back vocabulary that is becoming weak or forgotten."
  }
];


/* ============================================================
 * 15. VOCABULARY PROGRESSION
 * ============================================================
 *
 * Vocabulary should move through stages.
 * ============================================================
 */

export const VOCABULARY_PROGRESSION = [

  {
    stage: 1,
    name: "Encounter",
    goal:
      "Learner encounters the vocabulary in meaningful context."
  },

  {
    stage: 2,
    name: "Understand",
    goal:
      "Learner understands the meaning in context."
  },

  {
    stage: 3,
    name: "Recognise",
    goal:
      "Learner recognises the vocabulary later."
  },

  {
    stage: 4,
    name: "Controlled Use",
    goal:
      "Learner can deliberately produce the vocabulary."
  },

  {
    stage: 5,
    name: "Retrieval",
    goal:
      "Learner retrieves the vocabulary without seeing it."
  },

  {
    stage: 6,
    name: "Spontaneous Use",
    goal:
      "Learner uses the vocabulary naturally during conversation."
  },

  {
    stage: 7,
    name: "Automatic Use",
    goal:
      "Learner retrieves the vocabulary without noticeable effort."
  }
];


/* ============================================================
 * 16. MASTER STRATEGY BANK
 * ============================================================
 */

export const FLIESI_VOCABULARY_STRATEGIES:
  FliesiVocabularyStrategy[] = [

  CONTEXT_FIRST_STRATEGY,

  COLLOCATION_STRATEGY,

  CONVERSATIONAL_VOCABULARY_STRATEGY,

  VOICE_VOCABULARY_STRATEGY,

  RETRIEVAL_STRATEGY,

  RECYCLING_STRATEGY,

  WORD_FAMILY_STRATEGY,

  REGISTER_STRATEGY,

  PERSONALISATION_STRATEGY,

  CONTRAST_STRATEGY,

  REFORMULATION_STRATEGY,

  FILLER_STRATEGY
];


/* ============================================================
 * HELPERS
 * ============================================================
 */

export const getVocabularyStrategyById = (
  id: string
): FliesiVocabularyStrategy | undefined =>
  FLIESI_VOCABULARY_STRATEGIES.find(
    (strategy) => strategy.id === id
  );


export const getVocabularyStrategiesByMode = (
  mode: FliesiVocabularyMode
): FliesiVocabularyStrategy[] =>
  FLIESI_VOCABULARY_STRATEGIES.filter(
    (strategy) => strategy.mode === mode
  );


export const getVoiceVocabularyStrategies =
  (): FliesiVocabularyStrategy[] =>
    FLIESI_VOCABULARY_STRATEGIES.filter(
      (strategy) => strategy.voiceSuitable
    );


export const getConversationalVocabularyStrategies =
  (): FliesiVocabularyStrategy[] =>
    FLIESI_VOCABULARY_STRATEGIES.filter(
      (strategy) => strategy.conversational
    );