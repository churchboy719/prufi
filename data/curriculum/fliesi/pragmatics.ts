/**
 * PRÜFI — FLIESI
 * Pragmatics System
 *
 * Pragmatics describes HOW German is used in real interaction.
 *
 * FLIESI is not only concerned with:
 *
 *   "Is this sentence grammatically correct?"
 *
 * It also asks:
 *
 *   "Does this sound natural?"
 *   "Is this too direct?"
 *   "Is this appropriate for the situation?"
 *   "What does this small word do to the sentence?"
 *   "How would a German speaker normally say this?"
 *
 * This file defines the framework.
 *
 * It does NOT contain daily lessons.
 */


/* ============================================================
 * CORE TYPES
 * ============================================================
 */

export type FliesiPragmaticFunction =
  | "request"
  | "refusal"
  | "agreement"
  | "disagreement"
  | "suggestion"
  | "advice"
  | "permission"
  | "apology"
  | "complaint"
  | "clarification"
  | "confirmation"
  | "uncertainty"
  | "certainty"
  | "surprise"
  | "emphasis"
  | "softening"
  | "hesitation"
  | "correction"
  | "self-correction"
  | "topic-change"
  | "topic-continuation"
  | "topic-opening"
  | "conversation-closing"
  | "conversation-opening"
  | "reaction"
  | "response"
  | "evaluation"
  | "narration"
  | "persuasion"
  | "negotiation"
  | "disbelief"
  | "reassurance"
  | "urgency"
  | "question"
  | "acceptance";


export type FliesiPragmaticFeature =
  | "modal-particle"
  | "filler"
  | "discourse-marker"
  | "hedging"
  | "intensifier"
  | "downtoner"
  | "question-form"
  | "word-choice"
  | "register"
  | "sentence-framing"
  | "intonation"
  | "repetition"
  | "pause"
  | "self-repair"
  | "ellipsis"
  | "formulaic-expression";


export type FliesiPragmaticTone =
  | "neutral"
  | "friendly"
  | "casual"
  | "warm"
  | "polite"
  | "formal"
  | "professional"
  | "direct"
  | "indirect"
  | "soft"
  | "firm"
  | "curious"
  | "uncertain"
  | "confident"
  | "surprised"
  | "skeptical"
  | "frustrated"
  | "reassuring";


export type FliesiDirectness =
  | "very-indirect"
  | "indirect"
  | "balanced"
  | "direct"
  | "very-direct";


export type FliesiPragmaticRegister =
  | "casual"
  | "everyday"
  | "neutral"
  | "formal"
  | "professional";


export type FliesiPragmaticRisk =
  | "low"
  | "medium"
  | "high";


export type FliesiPragmaticLevel =
  | "A1"
  | "A2"
  | "B1"
  | "B2"
  | "C1"
  | "C2";


/* ============================================================
 * PRAGMATIC FEATURE
 * ============================================================
 */

export interface FliesiPragmaticFeatureDefinition {

  id: string;

  name: string;

  feature: FliesiPragmaticFeature;

  functions: FliesiPragmaticFunction[];

  description: string;

  /**
   * What changes when this feature is used?
   */
  conversationalEffect: string;

  /**
   * What can go wrong if used incorrectly?
   */
  pragmaticRisk: FliesiPragmaticRisk;

  registers: FliesiPragmaticRegister[];

  tones: FliesiPragmaticTone[];

  directness?: FliesiDirectness[];

  levels: FliesiPragmaticLevel[];

  spoken: boolean;

  /**
   * AI should explain this only when useful.
   */
  explanationPriority:
    | "low"
    | "medium"
    | "high";
}


/* ============================================================
 * MODAL PARTICLES
 * ============================================================
 */

export const MODAL_PARTICLE_FEATURES:
  FliesiPragmaticFeatureDefinition[] = [

  {
    id: "particle-ja",

    name: "ja",

    feature: "modal-particle",

    functions: [
      "emphasis",
      "confirmation",
      "reaction",
    ],

    description:
      "In spoken German, ja can do more than express simple agreement. Depending on context, it can signal that something is obvious, shared, expected or being emphasised.",

    conversationalEffect:
      "Can create a sense of shared knowledge, emphasis or conversational involvement.",

    pragmaticRisk: "medium",

    registers: [
      "casual",
      "everyday",
      "neutral",
    ],

    tones: [
      "neutral",
      "friendly",
      "casual",
      "surprised",
    ],

    levels: [
      "B1",
      "B2",
      "C1",
      "C2",
    ],

    spoken: true,

    explanationPriority: "high",
  },


  {
    id: "particle-doch",

    name: "doch",

    feature: "modal-particle",

    functions: [
      "disagreement",
      "correction",
      "reassurance",
      "emphasis",
      "suggestion",
    ],

    description:
      "doch can contradict an assumption, soften or strengthen a suggestion, reassure someone, or signal that the speaker expects something to be accepted.",

    conversationalEffect:
      "Changes the interpersonal force of an utterance and often makes spoken German more natural.",

    pragmaticRisk: "high",

    registers: [
      "casual",
      "everyday",
      "neutral",
    ],

    tones: [
      "friendly",
      "casual",
      "firm",
      "reassuring",
      "surprised",
    ],

    levels: [
      "B1",
      "B2",
      "C1",
      "C2",
    ],

    spoken: true,

    explanationPriority: "high",
  },


  {
    id: "particle-mal",

    name: "mal",

    feature: "modal-particle",

    functions: [
      "request",
      "suggestion",
      "softening",
    ],

    description:
      "In spoken German, mal can make certain requests or suggestions sound lighter and less formal.",

    conversationalEffect:
      "Can make an imperative or request sound more casual and conversational.",

    pragmaticRisk: "medium",

    registers: [
      "casual",
      "everyday",
    ],

    tones: [
      "friendly",
      "casual",
      "soft",
    ],

    directness: [
      "balanced",
      "direct",
    ],

    levels: [
      "A2",
      "B1",
      "B2",
    ],

    spoken: true,

    explanationPriority: "high",
  },


  {
    id: "particle-denn",

    name: "denn",

    feature: "modal-particle",

    functions: [
      "reaction",
      "surprise",
      "question",
    ],

    description:
      "In questions, denn can express conversational interest, surprise or curiosity rather than its normal conjunction meaning.",

    conversationalEffect:
      "Makes questions feel more involved and conversational.",

    pragmaticRisk: "medium",

    registers: [
      "casual",
      "everyday",
      "neutral",
    ],

    tones: [
      "friendly",
      "curious",
      "surprised",
    ],

    levels: [
      "B1",
      "B2",
      "C1",
    ],

    spoken: true,

    explanationPriority: "high",
  },


  {
    id: "particle-eigentlich",

    name: "eigentlich",

    feature: "modal-particle",

    functions: [
      "topic-change",
      "topic-continuation",
      "question",
      "softening",
    ],

    description:
      "eigentlich can signal a shift toward the real or underlying point of a conversation.",

    conversationalEffect:
      "Can make a question or topic transition feel less abrupt.",

    pragmaticRisk: "medium",

    registers: [
      "casual",
      "everyday",
      "neutral",
    ],

    tones: [
      "neutral",
      "friendly",
      "curious",
    ],

    levels: [
      "B1",
      "B2",
      "C1",
    ],

    spoken: true,

    explanationPriority: "medium",
  },


  {
    id: "particle-eben",

    name: "eben",

    feature: "modal-particle",

    functions: [
      "confirmation",
      "acceptance",
      "evaluation",
    ],

    description:
      "eben can signal that something is obvious, unavoidable or simply the way things are.",

    conversationalEffect:
      "Can communicate acceptance of a situation or the idea that there is no need for further explanation.",

    pragmaticRisk: "medium",

    registers: [
      "casual",
      "everyday",
      "neutral",
    ],

    tones: [
      "neutral",
      "firm",
    ],

    levels: [
      "B2",
      "C1",
      "C2",
    ],

    spoken: true,

    explanationPriority: "medium",
  },
];


/* ============================================================
 * FILLERS
 * ============================================================
 */

export const FLIESI_FILLER_FEATURES:
  FliesiPragmaticFeatureDefinition[] = [

  {
    id: "filler-also",

    name: "also",

    feature: "filler",

    functions: [
      "hesitation",
      "topic-opening",
      "topic-continuation",
    ],

    description:
      "also can function as a discourse marker when a speaker is organising what they want to say.",

    conversationalEffect:
      "Provides a natural transition into an explanation or response.",

    pragmaticRisk: "low",

    registers: [
      "casual",
      "everyday",
      "neutral",
    ],

    tones: [
      "neutral",
      "friendly",
    ],

    levels: [
      "A2",
      "B1",
      "B2",
    ],

    spoken: true,

    explanationPriority: "high",
  },


  {
    id: "filler-na-ja",

    name: "na ja",

    feature: "filler",

    functions: [
      "reaction",
      "hesitation",
      "evaluation",
    ],

    description:
      "na ja can signal hesitation, qualification, uncertainty or a response that is not simply yes or no.",

    conversationalEffect:
      "Creates a nuanced response and can signal that the speaker has reservations.",

    pragmaticRisk: "medium",

    registers: [
      "casual",
      "everyday",
    ],

    tones: [
      "uncertain",
      "skeptical",
      "casual",
    ],

    levels: [
      "B1",
      "B2",
      "C1",
    ],

    spoken: true,

    explanationPriority: "high",
  },


  {
    id: "filler-mal-sehen",

    name: "mal sehen",

    feature: "formulaic-expression",

    functions: [
      "uncertainty",
      "hesitation",
      "response",
    ],

    description:
      "mal sehen is a common spoken expression used when the speaker does not want to give a definite answer yet.",

    conversationalEffect:
      "Keeps an answer open rather than committing immediately.",

    pragmaticRisk: "low",

    registers: [
      "casual",
      "everyday",
    ],

    tones: [
      "neutral",
      "casual",
      "uncertain",
    ],

    levels: [
      "A2",
      "B1",
      "B2",
    ],

    spoken: true,

    explanationPriority: "medium",
  },


  {
    id: "filler-ich-meine",

    name: "ich meine",

    feature: "filler",

    functions: [
      "self-correction",
      "clarification",
      "hesitation",
    ],

    description:
      "ich meine can introduce a clarification, reformulation or correction of what the speaker has just said.",

    conversationalEffect:
      "Allows the speaker to repair or refine their statement without stopping the conversation.",

    pragmaticRisk: "low",

    registers: [
      "casual",
      "everyday",
      "neutral",
    ],

    tones: [
      "neutral",
      "friendly",
    ],

    levels: [
      "B1",
      "B2",
      "C1",
    ],

    spoken: true,

    explanationPriority: "high",
  },
];


/* ============================================================
 * SOFTENING
 * ============================================================
 */

export const FLIESI_SOFTENING_FEATURES:
  FliesiPragmaticFeatureDefinition[] = [

  {
    id: "softening-koennten-sie",

    name: "Könnten Sie ...?",

    feature: "question-form",

    functions: [
      "request",
      "softening",
    ],

    description:
      "A conditional question can make a request more polite and less direct.",

    conversationalEffect:
      "Reduces directness and is particularly useful in formal or service situations.",

    pragmaticRisk: "low",

    registers: [
      "formal",
      "professional",
      "neutral",
    ],

    tones: [
      "polite",
      "formal",
      "soft",
    ],

    directness: [
      "very-indirect",
      "indirect",
    ],

    levels: [
      "A2",
      "B1",
      "B2",
    ],

    spoken: true,

    explanationPriority: "high",
  },


  {
    id: "softening-vielleicht",

    name: "vielleicht",

    feature: "hedging",

    functions: [
      "suggestion",
      "softening",
      "uncertainty",
    ],

    description:
      "vielleicht can soften a suggestion or make the speaker's position less absolute.",

    conversationalEffect:
      "Allows the speaker to present an idea without making it sound like a command or absolute claim.",

    pragmaticRisk: "low",

    registers: [
      "casual",
      "everyday",
      "neutral",
      "professional",
    ],

    tones: [
      "soft",
      "polite",
      "uncertain",
    ],

    levels: [
      "A2",
      "B1",
      "B2",
      "C1",
    ],

    spoken: true,

    explanationPriority: "medium",
  },


  {
    id: "softening-ein-bisschen",

    name: "ein bisschen",

    feature: "downtoner",

    functions: [
      "softening",
      "complaint",
      "evaluation",
    ],

    description:
      "ein bisschen can reduce the apparent intensity of an evaluation or criticism.",

    conversationalEffect:
      "Can make a negative evaluation sound less harsh.",

    pragmaticRisk: "medium",

    registers: [
      "casual",
      "everyday",
      "neutral",
    ],

    tones: [
      "soft",
      "polite",
    ],

    levels: [
      "A2",
      "B1",
      "B2",
    ],

    spoken: true,

    explanationPriority: "medium",
  },
];


/* ============================================================
 * CONVERSATION MANAGEMENT
 * ============================================================
 */

export const FLIESI_CONVERSATION_FEATURES:
  FliesiPragmaticFeatureDefinition[] = [

  {
    id: "conversation-repair",

    name: "Conversation Repair",

    feature: "self-repair",

    functions: [
      "clarification",
      "correction",
      "self-correction",
    ],

    description:
      "The learner learns to repair communication when something was unclear or incorrectly expressed.",

    conversationalEffect:
      "Allows communication to continue without requiring perfect first attempts.",

    pragmaticRisk: "low",

    registers: [
      "casual",
      "everyday",
      "neutral",
      "professional",
    ],

    tones: [
      "neutral",
      "friendly",
      "polite",
    ],

    levels: [
      "A2",
      "B1",
      "B2",
      "C1",
    ],

    spoken: true,

    explanationPriority: "high",
  },


  {
    id: "conversation-clarification",

    name: "Asking for Clarification",

    feature: "formulaic-expression",

    functions: [
      "clarification",
    ],

    description:
      "Learner uses natural expressions to indicate that something was not understood.",

    conversationalEffect:
      "Prevents communication breakdown and keeps interaction moving.",

    pragmaticRisk: "low",

    registers: [
      "casual",
      "everyday",
      "neutral",
      "formal",
      "professional",
    ],

    tones: [
      "polite",
      "neutral",
      "friendly",
    ],

    levels: [
      "A1",
      "A2",
      "B1",
      "B2",
      "C1",
    ],

    spoken: true,

    explanationPriority: "high",
  },


  {
    id: "conversation-topic-change",

    name: "Topic Change",

    feature: "discourse-marker",

    functions: [
      "topic-change",
      "topic-continuation",
    ],

    description:
      "Natural conversation requires ways to introduce a new topic without making the transition feel abrupt.",

    conversationalEffect:
      "Creates smoother transitions between conversational topics.",

    pragmaticRisk: "low",

    registers: [
      "casual",
      "everyday",
      "neutral",
      "professional",
    ],

    tones: [
      "neutral",
      "friendly",
    ],

    levels: [
      "A2",
      "B1",
      "B2",
      "C1",
    ],

    spoken: true,

    explanationPriority: "medium",
  },


  {
    id: "conversation-closing",

    name: "Closing a Conversation",

    feature: "formulaic-expression",

    functions: [
      "conversation-closing",
    ],

    description:
      "Learner develops natural ways of signalling that a conversation is coming to an end.",

    conversationalEffect:
      "Prevents conversations from ending abruptly.",

    pragmaticRisk: "medium",

    registers: [
      "casual",
      "everyday",
      "neutral",
      "formal",
      "professional",
    ],

    tones: [
      "friendly",
      "polite",
      "formal",
      "neutral",
    ],

    levels: [
      "A1",
      "A2",
      "B1",
      "B2",
      "C1",
    ],

    spoken: true,

    explanationPriority: "medium",
  },
];


/* ============================================================
 * DIRECTNESS
 * ============================================================
 */

export interface FliesiDirectnessRule {

  id: string;

  communicativeFunction: FliesiPragmaticFunction;

  situation: string;

  preferredRegister: FliesiPragmaticRegister;

  directness: FliesiDirectness;

  explanation: string;

  aiInstruction: string;
}


export const FLIESI_DIRECTNESS_RULES:
  FliesiDirectnessRule[] = [

  {
    id: "request-friend",

    communicativeFunction: "request",

    situation:
      "asking a friend for a small favour",

    preferredRegister: "casual",

    directness: "balanced",

    explanation:
      "Close relationships often allow more direct requests, although tone still matters.",

    aiInstruction:
      "Allow natural casual directness without forcing unnecessary formal politeness.",
  },


  {
    id: "request-official",

    communicativeFunction: "request",

    situation:
      "asking an official or service provider for something",

    preferredRegister: "formal",

    directness: "indirect",

    explanation:
      "Formal situations generally benefit from more explicit politeness and less direct demands.",

    aiInstruction:
      "Prefer polite request structures appropriate to the institutional context.",
  },


  {
    id: "disagreement-friend",

    communicativeFunction: "disagreement",

    situation:
      "disagreeing with a friend",

    preferredRegister: "casual",

    directness: "balanced",

    explanation:
      "Friends may disagree directly, but conversational softening can prevent unnecessary interpersonal tension.",

    aiInstruction:
      "Allow disagreement while encouraging natural qualification and conversational softening.",
  },


  {
    id: "complaint-service",

    communicativeFunction: "complaint",

    situation:
      "complaining about a service problem",

    preferredRegister: "neutral",

    directness: "direct",

    explanation:
      "The learner needs to communicate the problem clearly without becoming unnecessarily aggressive.",

    aiInstruction:
      "Prioritise clarity and firmness while maintaining appropriate politeness.",
  },
];


/* ============================================================
 * REGISTER SWITCHING
 * ============================================================
 */

export interface FliesiRegisterContrast {

  id: string;

  function: FliesiPragmaticFunction;

  casual: string;

  neutral: string;

  formal: string;

  explanation: string;
}


export const FLIESI_REGISTER_CONTRASTS:
  FliesiRegisterContrast[] = [

  {
    id: "request-register",

    function: "request",

    casual:
      "Kannst du mir helfen?",

    neutral:
      "Können Sie mir helfen?",

    formal:
      "Könnten Sie mir bitte weiterhelfen?",

    explanation:
      "The communicative goal is similar, but the relationship and level of formality change the appropriate expression.",
  },


  {
    id: "disagreement-register",

    function: "disagreement",

    casual:
      "Das sehe ich anders.",

    neutral:
      "Ich sehe das etwas anders.",

    formal:
      "Ich würde das etwas anders einschätzen.",

    explanation:
      "The increasingly qualified versions reduce directness and fit more formal or professional situations.",
  },
];


/* ============================================================
 * PRAGMATIC PRINCIPLES
 * ============================================================
 */

export const FLIESI_PRAGMATIC_RULES = {

  rules: [

    "A grammatically correct sentence can still sound unnatural in context.",

    "Teach pragmatic appropriateness rather than treating every difference as correct versus incorrect.",

    "Do not assign one fixed English translation to modal particles.",

    "Always interpret small conversational words in context.",

    "Teach the communicative effect of fillers rather than memorising them as vocabulary items.",

    "Do not force fillers into speech simply to make the learner sound native.",

    "Prioritise clarity before stylistic sophistication.",

    "Do not overcorrect a learner who communicates naturally with simple language.",

    "When an expression is correct but unusually formal, explain the register rather than marking it simply wrong.",

    "When an expression is understandable but too direct for the situation, teach a more appropriate alternative.",

    "When an expression is too indirect to communicate effectively, help the learner become clearer.",

    "Use contrastive examples when pragmatic differences are difficult to perceive.",

    "Use voice practice whenever intonation or conversational timing affects meaning.",

    "Teach conversation repair because fluent speakers frequently repair their own speech.",

    "Teach learners that hesitation is not automatically a fluency failure.",

    "Distinguish productive hesitation from communication breakdown.",

    "FLIESI should prioritise natural interaction over performance of isolated pragmatic features.",

    "The learner should encounter pragmatic features repeatedly across different situations.",

    "The same expression may have different pragmatic effects depending on context, tone and relationship.",

    "Pragmatic competence should develop through repeated meaningful exposure and use."
  ],
};


/* ============================================================
 * PRAGMATIC SELECTION
 * ============================================================
 */

export interface FliesiPragmaticSelectionContext {

  level: FliesiPragmaticLevel;

  situation?: string;

  function?: FliesiPragmaticFunction;

  register?: FliesiPragmaticRegister;

  tone?: FliesiPragmaticTone;

  weaknesses?: string[];

  recentFeatureIds?: string[];

  voiceMode?: boolean;
}


export function selectPragmaticFeatures(
  context: FliesiPragmaticSelectionContext
): FliesiPragmaticFeatureDefinition[] {

  const allFeatures = [
    ...MODAL_PARTICLE_FEATURES,
    ...FLIESI_FILLER_FEATURES,
    ...FLIESI_SOFTENING_FEATURES,
    ...FLIESI_CONVERSATION_FEATURES,
  ];


  let candidates =
    allFeatures.filter(
      (feature) =>
        feature.levels.includes(
          context.level
        )
    );


  if (context.function) {

    const functionMatches =
      candidates.filter(
        (feature) =>
          feature.functions.includes(
            context.function!
          )
      );

    if (functionMatches.length > 0) {
      candidates = functionMatches;
    }
  }


  if (context.register) {

    const registerMatches =
      candidates.filter(
        (feature) =>
          feature.registers.includes(
            context.register!
          )
      );

    if (registerMatches.length > 0) {
      candidates = registerMatches;
    }
  }


  if (context.tone) {

    const toneMatches =
      candidates.filter(
        (feature) =>
          feature.tones.includes(
            context.tone!
          )
      );

    if (toneMatches.length > 0) {
      candidates = toneMatches;
    }
  }


  /*
   * Prioritise known weaknesses.
   */

  if (context.weaknesses?.length) {

    const weaknessMatches =
      candidates.filter(
        (feature) =>
          context.weaknesses?.some(
            (weakness) =>
              feature.id.includes(
                weakness
              ) ||
              feature.name
                .toLowerCase()
                .includes(
                  weakness.toLowerCase()
                )
          )
      );

    if (weaknessMatches.length > 0) {
      candidates = weaknessMatches;
    }
  }


  /*
   * Avoid immediate repetition.
   */

  if (context.recentFeatureIds?.length) {

    const recent =
      new Set(
        context.recentFeatureIds
      );

    const fresh =
      candidates.filter(
        (feature) =>
          !recent.has(feature.id)
      );

    if (fresh.length > 0) {
      candidates = fresh;
    }
  }


  return candidates;
}


/* ============================================================
 * PRAGMATICS ANALYSIS
 * ============================================================
 */

export interface FliesiPragmaticObservation {

  featureId: string;

  detected: boolean;

  appropriate?: boolean;

  natural?: boolean;

  registerAppropriate?: boolean;

  directnessAppropriate?: boolean;

  explanationNeeded?: boolean;

  notes?: string;
}


export interface FliesiPragmaticFeedback {

  strengths: string[];

  improvements: string[];

  teachingPoints: string[];

  recycle: string[];

  priority:
    | "none"
    | "low"
    | "medium"
    | "high";
}


export function buildPragmaticFeedback(
  observations: FliesiPragmaticObservation[]
): FliesiPragmaticFeedback {

  const strengths: string[] = [];

  const improvements: string[] = [];

  const teachingPoints: string[] = [];

  const recycle: string[] = [];


  for (const observation of observations) {

    if (
      observation.detected &&
      observation.appropriate
    ) {

      strengths.push(
        observation.featureId
      );
    }


    if (
      observation.detected &&
      observation.natural === false
    ) {

      improvements.push(
        observation.featureId
      );

      recycle.push(
        observation.featureId
      );
    }


    if (
      observation.explanationNeeded
    ) {

      teachingPoints.push(
        observation.featureId
      );
    }


    if (
      observation.registerAppropriate === false ||
      observation.directnessAppropriate === false
    ) {

      improvements.push(
        observation.featureId
      );

      recycle.push(
        observation.featureId
      );
    }
  }


  let priority:
    | "none"
    | "low"
    | "medium"
    | "high" = "none";


  if (improvements.length >= 3) {
    priority = "high";
  } else if (improvements.length >= 1) {
    priority = "medium";
  } else if (teachingPoints.length > 0) {
    priority = "low";
  }


  return {

    strengths,

    improvements,

    teachingPoints,

    recycle,

    priority,
  };
}


/* ============================================================
 * AI GUIDANCE
 * ============================================================
 */

export const FLIESI_PRAGMATIC_AI_INSTRUCTIONS = [

  "Observe pragmatic behaviour during natural communication.",

  "Do not interrupt fluent speech merely because a pragmatic feature could be improved.",

  "Correct pragmatic problems when they materially affect tone, appropriateness or communication.",

  "When a learner uses a formal expression in a casual context, explain the register rather than calling it grammatically wrong.",

  "When a learner is unnecessarily direct, provide one softer natural alternative.",

  "When a learner is unnecessarily indirect, provide a clearer alternative.",

  "Do not force modal particles into every conversation.",

  "Teach modal particles through multiple contexts.",

  "Use short explanations for pragmatic features.",

  "Prioritise examples over abstract terminology.",

  "When possible, let the learner hear or see the contrast before explaining it.",

  "After teaching a pragmatic feature, give the learner another opportunity to use it.",

  "Track repeated pragmatic problems across sessions.",

  "Do not confuse hesitation with lack of knowledge.",

  "Use voice practice to observe timing, hesitation, repair and conversational rhythm.",
];


/* ============================================================
 * MASTER EXPORT
 * ============================================================
 */

export const FLIESI_PRAGMATICS = {

  modalParticles:
    MODAL_PARTICLE_FEATURES,

  fillers:
    FLIESI_FILLER_FEATURES,

  softening:
    FLIESI_SOFTENING_FEATURES,

  conversation:
    FLIESI_CONVERSATION_FEATURES,

  directness:
    FLIESI_DIRECTNESS_RULES,

  registerContrasts:
    FLIESI_REGISTER_CONTRASTS,

  rules:
    FLIESI_PRAGMATIC_RULES,

  aiInstructions:
    FLIESI_PRAGMATIC_AI_INSTRUCTIONS,

  select:
    selectPragmaticFeatures,

  feedback:
    buildPragmaticFeedback,
};