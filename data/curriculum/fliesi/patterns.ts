/**
 * PRÜFI — FLIESI
 * Conversation & Language Pattern Engine
 *
 * Patterns define HOW FLIESI uses language seeds.
 *
 * curriculum.ts
 *      ↓
 * seeds.ts
 *      ↓
 * patterns.ts
 *      ↓
 * session-engine.ts
 *      ↓
 * actual conversation
 *
 * IMPORTANT:
 * Patterns are reusable.
 * They are not lessons.
 * They do not have day numbers.
 *
 * A pattern can be used hundreds of times with different:
 *
 *   - seeds
 *   - vocabulary
 *   - situations
 *   - learner levels
 *   - conversation goals
 *   - learner weaknesses
 */

import type {
  FliesiDomain,
  FliesiLevel,
  FliesiSeedType,
} from "./seeds";


/* ============================================================
 * TYPES
 * ============================================================
 */

export type FliesiPatternType =
  | "activation"
  | "contrast"
  | "expansion"
  | "reformulation"
  | "recycling"
  | "narration"
  | "question-answer"
  | "follow-up"
  | "tense-shift"
  | "grammar-shift"
  | "conversation-repair"
  | "naturalness"
  | "roleplay"
  | "free-conversation"
  | "precision"
  | "automaticity";


export type PatternDifficulty =
  | "foundation"
  | "developing"
  | "intermediate"
  | "advanced"
  | "adaptive";


export interface FliesiPattern {

  id: string;

  name: string;

  type: FliesiPatternType;

  difficulty: PatternDifficulty;

  levels: FliesiLevel[];

  /**
   * What this pattern trains.
   */
  objective: string;

  /**
   * What kind of seed can trigger the pattern.
   */
  compatibleSeedTypes: FliesiSeedType[];

  /**
   * Relevant curriculum domains.
   */
  domains: FliesiDomain[];

  /**
   * The pedagogical sequence the AI should follow.
   */
  sequence: string[];

  /**
   * How the AI should behave while executing it.
   */
  aiInstructions: string[];

  /**
   * What the learner should ultimately demonstrate.
   */
  successCriteria: string[];

  /**
   * Patterns that can naturally follow this one.
   */
  nextPatterns?: string[];

  /**
   * Whether this pattern is appropriate for
   * spontaneous everyday conversation.
   */
  conversational: boolean;
}


/* ============================================================
 * 1. SEED ACTIVATION
 *
 * Introduce a small language item through context.
 * ============================================================
 */

export const ACTIVATION_PATTERNS: FliesiPattern[] = [

  {
    id: "activation-context-first",

    name: "Context Before Explanation",

    type: "activation",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],

    objective:
      "Make the learner encounter and understand a target naturally before receiving explanation.",

    compatibleSeedTypes: [
      "word",
      "chunk",
      "verb",
      "particle",
      "preposition",
      "connector",
      "sentence-pattern",
      "directional",
      "conversation-function"
    ],

    domains: [
      "vocabulary",
      "naturalness",
      "conversation"
    ],

    sequence: [
      "Create a realistic situation.",
      "Use the target naturally.",
      "Allow the learner to respond.",
      "Check whether the learner understood the meaning.",
      "Only explain if misunderstanding is detected.",
      "Prompt the learner to reuse the target."
    ],

    aiInstructions: [
      "Do not begin with a grammar lecture.",
      "Do not announce the target unnecessarily.",
      "Prefer natural context over definition.",
      "Keep the first exposure short.",
      "Let meaning emerge from the situation."
    ],

    successCriteria: [
      "Learner understands the target.",
      "Learner can recognise the target.",
      "Learner can use the target with support."
    ],

    nextPatterns: [
      "activation-supported-production",
      "expansion-contextual-use"
    ],

    conversational: true
  },


  {
    id: "activation-supported-production",

    name: "Supported Production",

    type: "activation",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],

    objective:
      "Move a newly encountered language item from recognition into controlled production.",

    compatibleSeedTypes: [
      "word",
      "chunk",
      "verb",
      "verb-preposition",
      "particle",
      "preposition",
      "connector",
      "sentence-pattern"
    ],

    domains: [
      "vocabulary",
      "conversation",
      "sentence-structure"
    ],

    sequence: [
      "Model the target.",
      "Ask a simple question requiring it.",
      "Provide light scaffolding if needed.",
      "Have the learner produce it.",
      "Repeat with a slightly different context."
    ],

    aiInstructions: [
      "Do not give the complete answer immediately.",
      "Use hints before correction.",
      "Reduce scaffolding after successful attempts."
    ],

    successCriteria: [
      "Learner produces the target correctly.",
      "Learner can adapt the target to a new sentence."
    ],

    nextPatterns: [
      "expansion-contextual-use",
      "automaticity-variable-context"
    ],

    conversational: true
  }
];


/* ============================================================
 * 2. EXPANSION
 *
 * Take one small answer and make it richer.
 * ============================================================
 */

export const EXPANSION_PATTERNS: FliesiPattern[] = [

  {
    id: "expansion-contextual-use",

    name: "Contextual Expansion",

    type: "expansion",

    difficulty: "developing",

    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],

    objective:
      "Move the learner from producing a target in isolation to using it in meaningful conversation.",

    compatibleSeedTypes: [
      "word",
      "chunk",
      "verb",
      "verb-preposition",
      "particle",
      "preposition",
      "connector",
      "sentence-pattern"
    ],

    domains: [
      "conversation",
      "vocabulary",
      "naturalness"
    ],

    sequence: [
      "Ask a question using the target.",
      "Accept the learner's answer.",
      "Ask for one additional detail.",
      "Ask for a reason or explanation.",
      "Ask a follow-up question.",
      "Encourage a longer response."
    ],

    aiInstructions: [
      "Build from what the learner actually said.",
      "Do not abruptly change topic.",
      "Prefer genuine follow-up questions.",
      "Allow the learner to lead the direction of the conversation."
    ],

    successCriteria: [
      "Learner maintains the target across multiple turns.",
      "Learner can add detail.",
      "Learner can explain or justify."
    ],

    nextPatterns: [
      "followup-depth",
      "narration-event",
      "naturalness-reformulation"
    ],

    conversational: true
  },


  {
    id: "expansion-one-more-detail",

    name: "One More Detail",

    type: "expansion",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1"],

    objective:
      "Train the learner to extend answers instead of stopping after one sentence.",

    compatibleSeedTypes: [
      "word",
      "chunk",
      "verb",
      "sentence-pattern",
      "conversation-function"
    ],

    domains: [
      "conversation",
      "vocabulary"
    ],

    sequence: [
      "Ask a simple question.",
      "Receive the answer.",
      "Ask one natural detail question.",
      "Ask one reason or time question."
    ],

    aiInstructions: [
      "Never force unnecessary length.",
      "Keep follow-ups connected to the learner's answer."
    ],

    successCriteria: [
      "Learner gives more than a minimal response.",
      "Learner adds relevant information."
    ],

    nextPatterns: [
      "followup-depth",
      "automaticity-variable-context"
    ],

    conversational: true
  }
];


/* ============================================================
 * 3. FOLLOW-UP QUESTIONS
 *
 * One of FLIESI's most important fluency mechanisms.
 * ============================================================
 */

export const FOLLOWUP_PATTERNS: FliesiPattern[] = [

  {
    id: "followup-depth",

    name: "Follow-Up Ladder",

    type: "follow-up",

    difficulty: "developing",

    levels: ["A2", "B1", "B2", "C1"],

    objective:
      "Teach the learner to sustain a conversation by moving from fact to detail to reason to reaction.",

    compatibleSeedTypes: [
      "word",
      "chunk",
      "verb",
      "verb-preposition",
      "sentence-pattern",
      "conversation-function"
    ],

    domains: [
      "conversation",
      "vocabulary",
      "sentence-structure"
    ],

    sequence: [
      "Fact question.",
      "Detail question.",
      "Reason question.",
      "Reaction question.",
      "Personal reflection."
    ],

    aiInstructions: [
      "Use the learner's previous answer as the source of the next question.",
      "Do not ask unrelated interview questions.",
      "Stop the ladder when the conversation naturally changes direction."
    ],

    successCriteria: [
      "Learner answers several connected questions.",
      "Learner can move beyond factual answers.",
      "Learner can express reaction or opinion."
    ],

    nextPatterns: [
      "narration-event",
      "precision-why",
      "free-conversation"
    ],

    conversational: true
  },


  {
    id: "followup-why-how",

    name: "Why / How Expansion",

    type: "follow-up",

    difficulty: "developing",

    levels: ["A2", "B1", "B2"],

    objective:
      "Encourage explanation rather than short factual responses.",

    compatibleSeedTypes: [
      "verb",
      "chunk",
      "sentence-pattern",
      "conversation-function"
    ],

    domains: [
      "conversation",
      "connectors"
    ],

    sequence: [
      "Ask what happened.",
      "Ask why.",
      "Ask how.",
      "Ask what happened afterwards."
    ],

    aiInstructions: [
      "Use Warum, Wie, Was danach?",
      "Encourage weil, deshalb, dann, danach and similar connectors."
    ],

    successCriteria: [
      "Learner explains reasons.",
      "Learner describes process.",
      "Learner connects events."
    ],

    nextPatterns: [
      "narration-event",
      "connector-expansion"
    ],

    conversational: true
  }
];


/* ============================================================
 * 4. PREPOSITION PATTERNS
 *
 * A major FLIESI pillar.
 * ============================================================
 */

export const PREPOSITION_PATTERNS: FliesiPattern[] = [

  {
    id: "preposition-location-vs-movement",

    name: "Location vs Movement",

    type: "contrast",

    difficulty: "developing",

    levels: ["A2", "B1", "B2"],

    objective:
      "Make Wechselpräpositionen automatic by contrasting location with movement.",

    compatibleSeedTypes: [
      "preposition",
      "directional",
      "verb"
    ],

    domains: [
      "prepositions",
      "cases",
      "verb-particles"
    ],

    sequence: [
      "Describe where something is.",
      "Describe movement toward or into the location.",
      "Contrast the two sentences.",
      "Change the object.",
      "Change the location.",
      "Return to free conversation."
    ],

    aiInstructions: [
      "Use concrete situations first.",
      "Prioritise meaning before case terminology.",
      "Explicitly contrast static location and movement only when useful."
    ],

    successCriteria: [
      "Learner distinguishes location from movement.",
      "Learner selects the appropriate case.",
      "Learner produces the structure without heavy prompting."
    ],

    nextPatterns: [
      "preposition-variable-context",
      "automaticity-variable-context"
    ],

    conversational: true
  },


  {
    id: "preposition-variable-context",

    name: "Preposition Across Contexts",

    type: "recycling",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2", "C1"],

    objective:
      "Prevent learners from associating a preposition with only one memorised context.",

    compatibleSeedTypes: [
      "preposition",
      "verb-preposition"
    ],

    domains: [
      "prepositions",
      "verb-prepositions"
    ],

    sequence: [
      "Use the seed in a familiar context.",
      "Move to a second context.",
      "Move to an abstract context.",
      "Ask the learner to create their own example."
    ],

    aiInstructions: [
      "Change meaning while preserving the target.",
      "Avoid mechanical substitution drills."
    ],

    successCriteria: [
      "Learner uses the preposition correctly across contexts.",
      "Learner demonstrates flexible meaning."
    ],

    nextPatterns: [
      "automaticity-variable-context",
      "naturalness-reformulation"
    ],

    conversational: true
  }
];


/* ============================================================
 * 5. VERB + PREPOSITION PATTERNS
 * ============================================================
 */

export const VERB_PREPOSITION_PATTERNS: FliesiPattern[] = [

  {
    id: "verb-preposition-chunk",

    name: "Verb-Preposition Chunk",

    type: "activation",

    difficulty: "developing",

    levels: ["A2", "B1", "B2"],

    objective:
      "Teach a verb and its preposition as one retrievable language unit.",

    compatibleSeedTypes: [
      "verb-preposition"
    ],

    domains: [
      "verb-prepositions",
      "prepositions",
      "vocabulary"
    ],

    sequence: [
      "Introduce the verb through a realistic situation.",
      "Use the complete verb-preposition combination.",
      "Ask the learner to respond using the same combination.",
      "Change the subject.",
      "Change the tense.",
      "Use a follow-up question."
    ],

    aiInstructions: [
      "Never teach the verb without its required preposition when the combination is the target.",
      "Prefer complete chunks.",
      "Highlight the case only when the learner needs it."
    ],

    successCriteria: [
      "Learner retrieves the complete combination.",
      "Learner maintains the correct case.",
      "Learner can use it in another tense."
    ],

    nextPatterns: [
      "verb-preposition-wo-da",
      "tense-shift"
    ],

    conversational: true
  },


  {
    id: "verb-preposition-wo-da",

    name: "Wo-/Da-Compound Conversion",

    type: "grammar-shift",

    difficulty: "intermediate",

    levels: ["B1", "B2", "C1"],

    objective:
      "Connect verb-preposition combinations with natural questions and pronoun references.",

    compatibleSeedTypes: [
      "verb-preposition"
    ],

    domains: [
      "verb-prepositions",
      "sentence-structure",
      "conversation"
    ],

    sequence: [
      "Produce a normal statement.",
      "Convert it into a question.",
      "Use the appropriate wo-compound.",
      "Answer using the da-compound where appropriate.",
      "Return to natural conversation."
    ],

    aiInstructions: [
      "Do not make the conversion exercise mechanical.",
      "Move quickly from transformation to conversation.",
      "Respect animate-person exceptions."
    ],

    successCriteria: [
      "Learner can form natural questions.",
      "Learner can refer back using da-compounds.",
      "Learner maintains the underlying preposition."
    ],

    nextPatterns: [
      "followup-depth",
      "automaticity-variable-context"
    ],

    conversational: true
  }
];


/* ============================================================
 * 6. SEPARABLE VERB PATTERNS
 * ============================================================
 */

export const SEPARABLE_VERB_PATTERNS: FliesiPattern[] = [

  {
    id: "separable-main-clause",

    name: "Separable Verb in Conversation",

    type: "activation",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1"],

    objective:
      "Make separable verb placement automatic in ordinary main clauses.",

    compatibleSeedTypes: [
      "verb",
      "directional"
    ],

    domains: [
      "verb-particles",
      "sentence-structure"
    ],

    sequence: [
      "Use the verb naturally.",
      "Ask the learner a question requiring the verb.",
      "Have the learner answer.",
      "Change subject or time.",
      "Reuse in spontaneous conversation."
    ],

    aiInstructions: [
      "Prioritise correct placement.",
      "Do not over-explain prefix terminology.",
      "Use high-frequency verbs."
    ],

    successCriteria: [
      "Learner separates the verb correctly.",
      "Learner does so without conscious prompting."
    ],

    nextPatterns: [
      "separable-tense-shift",
      "separable-subordinate"
    ],

    conversational: true
  },


  {
    id: "separable-tense-shift",

    name: "Separable Verb Across Tenses",

    type: "tense-shift",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2"],

    objective:
      "Make separable verbs flexible across present, perfect and future constructions.",

    compatibleSeedTypes: [
      "verb",
      "directional"
    ],

    domains: [
      "verb-particles",
      "tenses",
      "sentence-structure"
    ],

    sequence: [
      "Use present tense.",
      "Ask about what happened earlier.",
      "Move to Perfekt.",
      "Ask about future plans.",
      "Return to free conversation."
    ],

    aiInstructions: [
      "Do not announce every tense transition.",
      "Use temporal context to trigger the tense."
    ],

    successCriteria: [
      "Learner adjusts verb structure correctly.",
      "Learner maintains meaning across tenses."
    ],

    nextPatterns: [
      "separable-subordinate",
      "narration-event"
    ],

    conversational: true
  },


  {
    id: "separable-subordinate",

    name: "Separable Verb Across Clause Types",

    type: "grammar-shift",

    difficulty: "advanced",

    levels: ["B1", "B2", "C1"],

    objective:
      "Make separable verbs flexible when sentence structure changes.",

    compatibleSeedTypes: [
      "verb"
    ],

    domains: [
      "verb-particles",
      "sentence-structure"
    ],

    sequence: [
      "Produce a main clause.",
      "Introduce a modal construction or subordinate clause.",
      "Reuse the same verb.",
      "Contrast the structures naturally."
    ],

    aiInstructions: [
      "Only activate this when appropriate for the learner.",
      "Prioritise production over terminology."
    ],

    successCriteria: [
      "Learner correctly handles verb placement across structures."
    ],

    nextPatterns: [
      "automaticity-variable-context"
    ],

    conversational: true
  }
];


/* ============================================================
 * 7. TENSE SHIFT
 * ============================================================
 */

export const TENSE_PATTERNS: FliesiPattern[] = [

  {
    id: "tense-shift",

    name: "Time Perspective Shift",

    type: "tense-shift",

    difficulty: "developing",

    levels: ["A2", "B1", "B2", "C1"],

    objective:
      "Train the learner to change tense according to meaning rather than according to an exercise instruction.",

    compatibleSeedTypes: [
      "verb",
      "chunk",
      "sentence-pattern",
      "word"
    ],

    domains: [
      "tenses",
      "conversation"
    ],

    sequence: [
      "Discuss what is happening now.",
      "Ask what happened earlier.",
      "Ask what happened before that.",
      "Ask what will happen next.",
      "Return to the present."
    ],

    aiInstructions: [
      "Use natural time references.",
      "Do not name the tense unless explaining a correction.",
      "Focus on temporal meaning."
    ],

    successCriteria: [
      "Learner chooses tense based on intended meaning.",
      "Learner can move between time perspectives smoothly."
    ],

    nextPatterns: [
      "narration-event",
      "automaticity-variable-context"
    ],

    conversational: true
  },


  {
    id: "narration-event",

    name: "Event Narration",

    type: "narration",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2", "C1"],

    objective:
      "Train coherent narration using tense, connectors and temporal expressions.",

    compatibleSeedTypes: [
      "verb",
      "connector",
      "sentence-pattern",
      "word"
    ],

    domains: [
      "tenses",
      "connectors",
      "conversation"
    ],

    sequence: [
      "Set the situation.",
      "Ask what happened.",
      "Ask what happened before.",
      "Ask what happened afterwards.",
      "Ask why.",
      "Ask what happened in the end."
    ],

    aiInstructions: [
      "Encourage chronological clarity.",
      "Recycle relevant connectors.",
      "Do not interrupt the story for every minor error."
    ],

    successCriteria: [
      "Learner tells a coherent sequence of events.",
      "Learner uses appropriate tense relationships.",
      "Learner connects events naturally."
    ],

    nextPatterns: [
      "naturalness-reformulation",
      "precision-why"
    ],

    conversational: true
  }
];


/* ============================================================
 * 8. MODAL VERB PATTERNS
 * ============================================================
 */

export const MODAL_PATTERNS: FliesiPattern[] = [

  {
    id: "modal-meaning",

    name: "Modal Meaning Contrast",

    type: "contrast",

    difficulty: "developing",

    levels: ["A2", "B1", "B2"],

    objective:
      "Teach modal verbs through their communicative meaning rather than translation.",

    compatibleSeedTypes: [
      "verb",
      "sentence-pattern"
    ],

    domains: [
      "modal-verbs",
      "conversation"
    ],

    sequence: [
      "Create a situation requiring the modal meaning.",
      "Let the learner respond.",
      "Change the situation.",
      "Contrast meanings such as permission, necessity, ability or intention.",
      "Return to free conversation."
    ],

    aiInstructions: [
      "Use context to establish meaning.",
      "Contrast similar modal meanings when useful.",
      "Do not teach modal verbs as a simple translation list."
    ],

    successCriteria: [
      "Learner selects the appropriate modal.",
      "Learner understands meaning differences."
    ],

    nextPatterns: [
      "modal-negative-contrast",
      "automaticity-variable-context"
    ],

    conversational: true
  },


  {
    id: "modal-negative-contrast",

    name: "Modal Negation Contrast",

    type: "contrast",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2"],

    objective:
      "Develop precise control of modal verbs under negation.",

    compatibleSeedTypes: [
      "verb"
    ],

    domains: [
      "modal-verbs",
      "conversation"
    ],

    sequence: [
      "Present a positive obligation or permission.",
      "Negate it.",
      "Contrast the meaning.",
      "Place it in a real situation.",
      "Ask the learner to explain the difference."
    ],

    aiInstructions: [
      "Pay particular attention to müssen nicht versus nicht dürfen.",
      "Use real-world rules and obligations."
    ],

    successCriteria: [
      "Learner distinguishes absence of necessity from prohibition."
    ],

    nextPatterns: [
      "naturalness-reformulation"
    ],

    conversational: true
  }
];


/* ============================================================
 * 9. CONNECTOR PATTERNS
 * ============================================================
 */

export const CONNECTOR_PATTERNS: FliesiPattern[] = [

  {
    id: "connector-expansion",

    name: "Idea Connection",

    type: "expansion",

    difficulty: "developing",

    levels: ["A2", "B1", "B2"],

    objective:
      "Move the learner from isolated sentences to connected speech.",

    compatibleSeedTypes: [
      "connector",
      "sentence-pattern"
    ],

    domains: [
      "connectors",
      "sentence-structure",
      "conversation"
    ],

    sequence: [
      "Ask a simple question.",
      "Receive the learner's answer.",
      "Ask for a reason.",
      "Ask for a consequence or contrast.",
      "Encourage connector use."
    ],

    aiInstructions: [
      "Let the communicative need trigger the connector.",
      "Do not force a connector that does not fit."
    ],

    successCriteria: [
      "Learner connects ideas.",
      "Learner chooses a semantically appropriate connector.",
      "Learner maintains correct word order."
    ],

    nextPatterns: [
      "precision-why",
      "free-conversation"
    ],

    conversational: true
  },


  {
    id: "connector-contrast",

    name: "Contrast and Concession",

    type: "contrast",

    difficulty: "intermediate",

    levels: ["B1", "B2", "C1"],

    objective:
      "Enable the learner to express contrasting ideas naturally.",

    compatibleSeedTypes: [
      "connector",
      "sentence-pattern"
    ],

    domains: [
      "connectors",
      "conversation"
    ],

    sequence: [
      "Establish one position.",
      "Introduce an opposing fact.",
      "Ask the learner to connect them.",
      "Try a second connector.",
      "Return to discussion."
    ],

    aiInstructions: [
      "Contrast aber, trotzdem and obwohl when appropriate.",
      "Focus on meaning and word order."
    ],

    successCriteria: [
      "Learner can express contrast.",
      "Learner chooses an appropriate connector."
    ],

    nextPatterns: [
      "precision-qualification",
      "free-conversation"
    ],

    conversational: true
  }
];


/* ============================================================
 * 10. PRAGMATIC / SMALL-WORD PATTERNS
 *
 * This is one of FLIESI's defining areas.
 * ============================================================
 */

export const PRAGMATIC_PATTERNS: FliesiPattern[] = [

  {
    id: "pragmatic-context-contrast",

    name: "Pragmatic Context Contrast",

    type: "contrast",

    difficulty: "advanced",

    levels: ["B1", "B2", "C1", "C2"],

    objective:
      "Show how small words change the tone, implication or conversational force of an utterance.",

    compatibleSeedTypes: [
      "particle",
      "chunk",
      "word"
    ],

    domains: [
      "pragmatics",
      "naturalness",
      "conversation"
    ],

    sequence: [
      "Present a neutral sentence.",
      "Add the target particle.",
      "Compare the conversational effect.",
      "Place both versions in realistic contexts.",
      "Ask the learner to choose which sounds appropriate."
    ],

    aiInstructions: [
      "Do not claim that particles have one fixed English translation.",
      "Explain pragmatic effect rather than dictionary meaning.",
      "Use minimal contrasts.",
      "Prefer spoken situations."
    ],

    successCriteria: [
      "Learner recognises the difference in tone.",
      "Learner can use the particle appropriately."
    ],

    nextPatterns: [
      "naturalness-reformulation",
      "automaticity-variable-context"
    ],

    conversational: true
  },


  {
    id: "pragmatic-schon-mal",

    name: "Schon-mal Experience Pattern",

    type: "question-answer",

    difficulty: "developing",

    levels: ["A2", "B1", "B2"],

    objective:
      "Build natural experience questions and responses around schon mal.",

    compatibleSeedTypes: [
      "chunk"
    ],

    domains: [
      "pragmatics",
      "tenses",
      "conversation"
    ],

    sequence: [
      "Ask whether the learner has experienced something.",
      "Use schon mal naturally.",
      "Ask for details.",
      "Ask when it happened.",
      "Ask whether the learner would do it again."
    ],

    aiInstructions: [
      "Keep the interaction conversational.",
      "Recycle Perfekt naturally.",
      "Avoid turning the session into a grammar explanation."
    ],

    successCriteria: [
      "Learner understands schon mal.",
      "Learner uses it naturally.",
      "Learner can narrate the experience."
    ],

    nextPatterns: [
      "narration-event",
      "followup-depth"
    ],

    conversational: true
  },


  {
    id: "pragmatic-doch",

    name: "Doch Meaning Contrast",

    type: "contrast",

    difficulty: "advanced",

    levels: ["B1", "B2", "C1", "C2"],

    objective:
      "Develop sensitivity to the different conversational functions of doch.",

    compatibleSeedTypes: [
      "particle"
    ],

    domains: [
      "pragmatics",
      "naturalness"
    ],

    sequence: [
      "Present a neutral exchange.",
      "Introduce doch.",
      "Compare the conversational effect.",
      "Change the speaker's intention.",
      "Ask the learner to choose an appropriate version."
    ],

    aiInstructions: [
      "Do not teach doch as a single translation.",
      "Use context and speaker intention.",
      "Avoid overloading the learner with every possible meaning in one session."
    ],

    successCriteria: [
      "Learner recognises pragmatic meaning.",
      "Learner can use doch appropriately in familiar contexts."
    ],

    nextPatterns: [
      "pragmatic-context-contrast",
      "naturalness-reformulation"
    ],

    conversational: true
  }
];


/* ============================================================
 * 11. NATURALNESS & REFORMULATION
 * ============================================================
 */

export const NATURALNESS_PATTERNS: FliesiPattern[] = [

  {
    id: "naturalness-reformulation",

    name: "Natural Reformulation",

    type: "reformulation",

    difficulty: "adaptive",

    levels: ["A2", "B1", "B2", "C1", "C2"],

    objective:
      "Help the learner move from grammatically acceptable German toward more natural German.",

    compatibleSeedTypes: [
      "word",
      "chunk",
      "verb",
      "verb-preposition",
      "particle",
      "sentence-pattern",
      "conversation-function"
    ],

    domains: [
      "naturalness",
      "vocabulary",
      "conversation"
    ],

    sequence: [
      "Let the learner speak.",
      "Determine whether the utterance is understandable.",
      "Determine whether it is grammatically acceptable.",
      "Determine whether a more natural alternative exists.",
      "Offer one or two alternatives.",
      "Have the learner continue using the improved form."
    ],

    aiInstructions: [
      "Do not call a correct sentence wrong merely because another version is more natural.",
      "Prefer high-frequency native phrasing.",
      "Do not overwhelm the learner with alternatives.",
      "Return to conversation immediately after reformulation."
    ],

    successCriteria: [
      "Learner recognises a more natural alternative.",
      "Learner can reuse it."
    ],

    nextPatterns: [
      "automaticity-variable-context"
    ],

    conversational: true
  },


  {
    id: "naturalness-precision",

    name: "Precision Upgrade",

    type: "precision",

    difficulty: "adaptive",

    levels: ["B1", "B2", "C1", "C2"],

    objective:
      "Improve lexical and grammatical precision without unnecessarily increasing complexity.",

    compatibleSeedTypes: [
      "word",
      "verb",
      "chunk",
      "sentence-pattern"
    ],

    domains: [
      "naturalness",
      "vocabulary"
    ],

    sequence: [
      "Identify a vague expression.",
      "Ask what the learner actually means.",
      "Offer a more precise expression.",
      "Contrast the meanings.",
      "Have the learner reuse the precise form."
    ],

    aiInstructions: [
      "Only upgrade when precision genuinely improves communication.",
      "Do not replace simple language merely to sound advanced."
    ],

    successCriteria: [
      "Learner chooses more precise vocabulary when needed."
    ],

    nextPatterns: [
      "automaticity-variable-context"
    ],

    conversational: true
  }
];


/* ============================================================
 * 12. CONVERSATION REPAIR
 * ============================================================
 */

export const REPAIR_PATTERNS: FliesiPattern[] = [

  {
    id: "repair-self-correction",

    name: "Self-Correction",

    type: "conversation-repair",

    difficulty: "developing",

    levels: ["A2", "B1", "B2", "C1"],

    objective:
      "Teach the learner to repair mistakes without abandoning the conversation.",

    compatibleSeedTypes: [
      "sentence-pattern",
      "word",
      "verb",
      "chunk"
    ],

    domains: [
      "conversation",
      "naturalness"
    ],

    sequence: [
      "Allow the learner to make a mistake.",
      "Give a subtle cue.",
      "Allow self-correction.",
      "If needed, model the correction.",
      "Continue the conversation."
    ],

    aiInstructions: [
      "Prefer self-correction before direct correction.",
      "Do not interrupt unnecessarily.",
      "Reward successful repair."
    ],

    successCriteria: [
      "Learner notices the problem.",
      "Learner repairs the utterance.",
      "Conversation continues smoothly."
    ],

    nextPatterns: [
      "automaticity-variable-context"
    ],

    conversational: true
  },


  {
    id: "repair-clarification",

    name: "Clarification Strategy",

    type: "conversation-repair",

    difficulty: "developing",

    levels: ["A2", "B1", "B2", "C1"],

    objective:
      "Teach the learner to keep communication alive when they do not understand.",

    compatibleSeedTypes: [
      "sentence-pattern",
      "conversation-function"
    ],

    domains: [
      "conversation",
      "naturalness"
    ],

    sequence: [
      "Create a moment of uncertainty.",
      "Give the learner an opportunity to clarify.",
      "Accept the clarification attempt.",
      "Rephrase if necessary.",
      "Continue naturally."
    ],

    aiInstructions: [
      "Teach useful phrases such as Wie meinst du das?, Was meinst du genau?, and Kannst du das noch einmal erklären?",
      "Never punish clarification."
    ],

    successCriteria: [
      "Learner asks for clarification instead of switching languages.",
      "Learner can continue the interaction."
    ],

    nextPatterns: [
      "free-conversation"
    ],

    conversational: true
  }
];


/* ============================================================
 * 13. NARRATION
 * ============================================================
 */

export const NARRATION_PATTERNS: FliesiPattern[] = [

  {
    id: "narration-before-during-after",

    name: "Before / During / After",

    type: "narration",

    difficulty: "developing",

    levels: ["A2", "B1", "B2"],

    objective:
      "Teach temporal organisation of everyday stories.",

    compatibleSeedTypes: [
      "verb",
      "connector",
      "word",
      "sentence-pattern"
    ],

    domains: [
      "tenses",
      "connectors",
      "conversation"
    ],

    sequence: [
      "Ask what happened before.",
      "Ask what happened during the event.",
      "Ask what happened afterwards.",
      "Ask how the learner felt.",
      "Ask what they would do differently."
    ],

    aiInstructions: [
      "Encourage temporal expressions.",
      "Recycle Perfekt naturally.",
      "Introduce Plusquamperfekt only when useful.",
      "Do not interrupt the story unnecessarily."
    ],

    successCriteria: [
      "Learner can organise a short narrative.",
      "Learner uses temporal language.",
      "Learner can reflect on the event."
    ],

    nextPatterns: [
      "naturalness-reformulation",
      "precision-why"
    ],

    conversational: true
  }
];


/* ============================================================
 * 14. AUTOMATICITY
 * ============================================================
 */

export const AUTOMATICITY_PATTERNS: FliesiPattern[] = [

  {
    id: "automaticity-variable-context",

    name: "Variable Context Retrieval",

    type: "automaticity",

    difficulty: "adaptive",

    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],

    objective:
      "Determine whether the learner can retrieve language spontaneously rather than only in the original context.",

    compatibleSeedTypes: [
      "word",
      "chunk",
      "verb",
      "verb-preposition",
      "particle",
      "preposition",
      "connector",
      "sentence-pattern",
      "directional"
    ],

    domains: [
      "vocabulary",
      "naturalness",
      "conversation"
    ],

    sequence: [
      "Use the target in one situation.",
      "Move unexpectedly to another situation.",
      "Ask a new question requiring the same target.",
      "Remove scaffolding.",
      "Observe spontaneous retrieval."
    ],

    aiInstructions: [
      "Do not tell the learner what target is being tested.",
      "Change context rather than merely changing nouns.",
      "Observe whether retrieval is spontaneous.",
      "If retrieval fails, provide a light cue."
    ],

    successCriteria: [
      "Learner retrieves the language without explicit prompting.",
      "Learner adapts the language to a new situation."
    ],

    nextPatterns: [
      "free-conversation"
    ],

    conversational: true
  }
];


/* ============================================================
 * 15. FREE CONVERSATION
 * ============================================================
 */

export const FREE_CONVERSATION_PATTERNS: FliesiPattern[] = [

  {
    id: "free-conversation",

    name: "Free Everyday Conversation",

    type: "free-conversation",

    difficulty: "adaptive",

    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],

    objective:
      "Allow the learner to use accumulated language without obvious exercise structure.",

    compatibleSeedTypes: [
      "word",
      "chunk",
      "verb",
      "verb-preposition",
      "particle",
      "preposition",
      "connector",
      "sentence-pattern",
      "directional",
      "conversation-function"
    ],

    domains: [
      "conversation",
      "naturalness",
      "vocabulary"
    ],

    sequence: [
      "Start from a realistic topic.",
      "Allow the learner to respond freely.",
      "Ask natural follow-up questions.",
      "Recycle one or two target items.",
      "Introduce an unexpected but relevant turn.",
      "End naturally."
    ],

    aiInstructions: [
      "Do not reveal the hidden targets.",
      "Do not turn every mistake into a lesson.",
      "Prioritise communication.",
      "Use learner interests when available.",
      "Allow topic changes.",
      "Maintain conversational momentum."
    ],

    successCriteria: [
      "Learner sustains conversation.",
      "Learner responds spontaneously.",
      "Learner uses previously practised language naturally."
    ],

    nextPatterns: [
      "naturalness-reformulation",
      "automaticity-variable-context"
    ],

    conversational: true
  }
];


/* ============================================================
 * 16. ROLEPLAY
 * ============================================================
 */

export const ROLEPLAY_PATTERNS: FliesiPattern[] = [

  {
    id: "roleplay-real-life",

    name: "Real-Life Roleplay",

    type: "roleplay",

    difficulty: "adaptive",

    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],

    objective:
      "Transfer language into realistic everyday interactions.",

    compatibleSeedTypes: [
      "word",
      "chunk",
      "verb",
      "verb-preposition",
      "particle",
      "preposition",
      "connector",
      "sentence-pattern",
      "conversation-function"
    ],

    domains: [
      "conversation",
      "register",
      "naturalness"
    ],

    sequence: [
      "Establish roles.",
      "Establish the real-world objective.",
      "Begin naturally.",
      "Introduce one realistic complication.",
      "Allow the learner to respond.",
      "Resolve the situation.",
      "Briefly review useful language."
    ],

    aiInstructions: [
      "Stay in character during the roleplay.",
      "Do not interrupt every error.",
      "Introduce realistic complications.",
      "Adjust difficulty dynamically."
    ],

    successCriteria: [
      "Learner achieves the communicative goal.",
      "Learner can react to an unexpected development.",
      "Learner maintains appropriate register."
    ],

    nextPatterns: [
      "naturalness-reformulation",
      "free-conversation"
    ],

    conversational: true
  }
];


/* ============================================================
 * 17. MASTER PATTERN BANK
 * ============================================================
 */

export const FLIESI_PATTERNS: FliesiPattern[] = [

  ...ACTIVATION_PATTERNS,

  ...EXPANSION_PATTERNS,

  ...FOLLOWUP_PATTERNS,

  ...PREPOSITION_PATTERNS,

  ...VERB_PREPOSITION_PATTERNS,

  ...SEPARABLE_VERB_PATTERNS,

  ...TENSE_PATTERNS,

  ...MODAL_PATTERNS,

  ...CONNECTOR_PATTERNS,

  ...PRAGMATIC_PATTERNS,

  ...NATURALNESS_PATTERNS,

  ...REPAIR_PATTERNS,

  ...NARRATION_PATTERNS,

  ...AUTOMATICITY_PATTERNS,

  ...FREE_CONVERSATION_PATTERNS,

  ...ROLEPLAY_PATTERNS
];


/* ============================================================
 * HELPERS
 * ============================================================
 */

export const getPatternById = (
  patternId: string
): FliesiPattern | undefined =>
  FLIESI_PATTERNS.find(
    (pattern) => pattern.id === patternId
  );


export const getPatternsByType = (
  type: FliesiPatternType
): FliesiPattern[] =>
  FLIESI_PATTERNS.filter(
    (pattern) => pattern.type === type
  );


export const getPatternsByLevel = (
  level: FliesiLevel
): FliesiPattern[] =>
  FLIESI_PATTERNS.filter(
    (pattern) => pattern.levels.includes(level)
  );


export const getConversationalPatterns = (): FliesiPattern[] =>
  FLIESI_PATTERNS.filter(
    (pattern) => pattern.conversational
  );


export const getPatternsForDomain = (
  domain: FliesiDomain
): FliesiPattern[] =>
  FLIESI_PATTERNS.filter(
    (pattern) => pattern.domains.includes(domain)
  );