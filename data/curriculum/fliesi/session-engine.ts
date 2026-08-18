/**
 * PRÜFI — FLIESI
 * Dynamic Session Engine
 *
 * This is the orchestration layer of FLIESI.
 *
 * FLIESI does NOT follow:
 *
 *   Day 1 → Day 2 → Day 3 → ...
 *
 * Instead, every session is dynamically composed from:
 *
 *   learner state
 *        +
 *   seed
 *        +
 *   pattern
 *        +
 *   situation
 *        +
 *   vocabulary strategy
 *        +
 *   audio modality
 *
 * The engine decides WHAT to practise and HOW to combine it.
 *
 * It does not contain curriculum content itself.
 */


/* ============================================================
 * IMPORTS
 * ============================================================
 */

import {
  FLIESI_SITUATIONS,
  type FliesiSituation,
  type FliesiSituationCategory,
  type FliesiInteractionType,
  type FliesiRegister,
  type FliesiLevel,
} from "./situations";

import {
  FLIESI_AUDIO_EXERCISES,
  DEFAULT_FLIESI_AUDIO_CONFIG,
  type FliesiAudioExercise,
  type FliesiAudioMode,
  type FliesiModality,
} from "./audio";

import {
  FLIESI_VOCABULARY_STRATEGIES,
  type FliesiVocabularyStrategy,
  type FliesiVocabularyMode,
} from "./vocabulary";


/* ============================================================
 * BASIC TYPES
 * ============================================================
 */

export type FliesiSessionMode =
  | "conversation"
  | "practice"
  | "voice"
  | "listening"
  | "roleplay"
  | "mixed";


export type FliesiSessionLength =
  | "short"
  | "standard"
  | "extended";


export type FliesiSessionPhase =
  | "warmup"
  | "exposure"
  | "practice"
  | "production"
  | "feedback"
  | "repetition"
  | "conversation"
  | "reflection"
  | "complete";


/* ============================================================
 * SEED CONTRACT
 * ============================================================
 *
 * The engine intentionally uses a structural contract instead
 * of importing a specific Seed type.
 *
 * This means seeds.ts can evolve independently.
 */

export interface FliesiSeed {

  id: string;

  german: string;

  category?: string;

  description?: string;

  level?: FliesiLevel[];

  /**
   * Optional language metadata.
   */
  type?: string;

  /**
   * Optional related vocabulary.
   */
  related?: string[];

  /**
   * Whether the seed is particularly useful
   * for spoken practice.
   */
  spoken?: boolean;

  /**
   * Whether it should be prioritised.
   */
  priority?: "essential" | "high" | "medium" | "low";
}


/* ============================================================
 * PATTERN CONTRACT
 * ============================================================
 *
 * Same philosophy as seeds.
 */

export interface FliesiPattern {

  id: string;

  name: string;

  description?: string;

  category?: string;

  levels?: FliesiLevel[];

  /**
   * What the learner is practising.
   */
  objective?: string;

  /**
   * Useful for filtering.
   */
  tags?: string[];

  /**
   * Whether this pattern works well orally.
   */
  voiceSuitable?: boolean;

  /**
   * Whether it works well in conversation.
   */
  conversational?: boolean;
}


/* ============================================================
 * LEARNER STATE
 * ============================================================
 */

export interface FliesiLearnerState {

  level: FliesiLevel;

  /**
   * What the learner has recently practised.
   */
  recentSeedIds?: string[];

  recentPatternIds?: string[];

  recentSituationIds?: string[];

  recentVocabularyStrategyIds?: string[];

  recentAudioExerciseIds?: string[];

  /**
   * Known weaknesses.
   *
   * These should contain IDs or tags such as:
   *
   * "prepositions"
   * "verb-placement"
   * "spoken-automaticity"
   * "fillers"
   * "tense"
   */
  weaknesses?: string[];

  /**
   * Vocabulary that repeatedly fails retrieval.
   */
  weakVocabularyIds?: string[];

  /**
   * Seeds that need recycling.
   */
  seedsNeedingRecycling?: string[];

  /**
   * Situations the learner encounters often.
   */
  preferredSituationCategories?: FliesiSituationCategory[];

  /**
   * User's preferred practice modality.
   */
  preferredModality?: FliesiModality;

  /**
   * Whether voice practice should be encouraged.
   */
  voiceEnabled?: boolean;

  /**
   * Optional learner interests.
   */
  interests?: string[];

  /**
   * Optional real-world contexts.
   */
  realLifeContexts?: string[];
}


/* ============================================================
 * SESSION OPTIONS
 * ============================================================
 */

export interface FliesiSessionOptions {

  mode?: FliesiSessionMode;

  length?: FliesiSessionLength;

  modality?: FliesiModality;

  situationCategory?: FliesiSituationCategory;

  interactionType?: FliesiInteractionType;

  register?: FliesiRegister;

  forceVoice?: boolean;

  forceRoleplay?: boolean;

  focus?: string[];

  /**
   * Prevent immediate repetition.
   */
  avoidRecent?: boolean;
}


/* ============================================================
 * SESSION COMPONENT
 * ============================================================
 */

export interface FliesiSessionComponent {

  seed: FliesiSeed;

  pattern: FliesiPattern;

  situation: FliesiSituation;

  vocabularyStrategy: FliesiVocabularyStrategy;

  audioExercise?: FliesiAudioExercise;

  modality: FliesiModality;
}


/* ============================================================
 * SESSION TURN
 * ============================================================
 */

export interface FliesiSessionTurn {

  id: string;

  phase: FliesiSessionPhase;

  speaker: "fliesi" | "learner";

  /**
   * Instruction for the AI.
   */
  purpose: string;

  /**
   * What FLIESI should do.
   */
  aiAction: string;

  /**
   * What the learner should do.
   */
  learnerAction?: string;

  /**
   * Whether learner should respond using voice.
   */
  expectsVoice: boolean;

  /**
   * Whether this turn should continue naturally
   * from the previous learner response.
   */
  adaptive: boolean;
}


/* ============================================================
 * COMPLETE SESSION
 * ============================================================
 */

export interface FliesiSession {

  id: string;

  createdAt: string;

  mode: FliesiSessionMode;

  length: FliesiSessionLength;

  learnerLevel: FliesiLevel;

  component: FliesiSessionComponent;

  turns: FliesiSessionTurn[];

  objectives: string[];

  aiInstructions: string[];

  feedbackPolicy: string[];

  completionCriteria: string[];
}


/* ============================================================
 * SESSION LENGTH CONFIGURATION
 * ============================================================
 */

const SESSION_LENGTHS: Record<
  FliesiSessionLength,
  {
    targetTurns: number;
    targetSpeakingSeconds: number;
  }
> = {

  short: {
    targetTurns: 4,
    targetSpeakingSeconds: 30,
  },

  standard: {
    targetTurns: 7,
    targetSpeakingSeconds: 60,
  },

  extended: {
    targetTurns: 12,
    targetSpeakingSeconds: 120,
  },
};


/* ============================================================
 * UTILITY
 * ============================================================
 */

const randomItem = <T>(
  items: T[]
): T | undefined => {

  if (items.length === 0) {
    return undefined;
  }

  return items[
    Math.floor(Math.random() * items.length)
  ];
};


const shuffle = <T>(
  items: T[]
): T[] => {

  return [...items].sort(
    () => Math.random() - 0.5
  );
};


/* ============================================================
 * SEED SELECTION
 * ============================================================
 */

export function selectSeed(
  seeds: FliesiSeed[],
  learner: FliesiLearnerState,
  options: FliesiSessionOptions = {}
): FliesiSeed {

  if (seeds.length === 0) {
    throw new Error(
      "FLIESI: No seeds available."
    );
  }

  const levelSeeds = seeds.filter(
    (seed) =>
      !seed.level ||
      seed.level.includes(learner.level)
  );

  const candidates =
    levelSeeds.length > 0
      ? levelSeeds
      : seeds;

  /*
   * First priority:
   * explicitly weak or recyclable seeds.
   */

  const priorityIds = new Set([
    ...(learner.weakVocabularyIds ?? []),
    ...(learner.seedsNeedingRecycling ?? []),
  ]);

  const prioritySeeds = candidates.filter(
    (seed) => priorityIds.has(seed.id)
  );

  if (prioritySeeds.length > 0) {
    return (
      randomItem(prioritySeeds) ??
      candidates[0]
    );
  }


  /*
   * Second priority:
   * requested focus.
   */

  if (options.focus?.length) {

    const focused = candidates.filter(
      (seed) =>
        options.focus?.some(
          (focus) =>
            seed.id.includes(focus) ||
            seed.category?.includes(focus) ||
            seed.description?.includes(focus)
        )
    );

    if (focused.length > 0) {
      return (
        randomItem(focused) ??
        candidates[0]
      );
    }
  }


  /*
   * Third priority:
   * avoid recently used seeds.
   */

  if (options.avoidRecent !== false) {

    const recent = new Set(
      learner.recentSeedIds ?? []
    );

    const fresh = candidates.filter(
      (seed) => !recent.has(seed.id)
    );

    if (fresh.length > 0) {
      return (
        randomItem(fresh) ??
        candidates[0]
      );
    }
  }


  return (
    randomItem(candidates) ??
    candidates[0]
  );
}


/* ============================================================
 * PATTERN SELECTION
 * ============================================================
 */

export function selectPattern(
  patterns: FliesiPattern[],
  seed: FliesiSeed,
  learner: FliesiLearnerState,
  options: FliesiSessionOptions = {}
): FliesiPattern {

  if (patterns.length === 0) {
    throw new Error(
      "FLIESI: No patterns available."
    );
  }

  let candidates = patterns.filter(
    (pattern) =>
      !pattern.levels ||
      pattern.levels.includes(learner.level)
  );

  if (candidates.length === 0) {
    candidates = patterns;
  }


  /*
   * Match the learner's weaknesses.
   */

  if (learner.weaknesses?.length) {

    const weaknessMatches =
      candidates.filter(
        (pattern) =>
          learner.weaknesses?.some(
            (weakness) =>
              pattern.id.includes(weakness) ||
              pattern.name
                .toLowerCase()
                .includes(
                  weakness.toLowerCase()
                ) ||
              pattern.description
                ?.toLowerCase()
                .includes(
                  weakness.toLowerCase()
                ) ||
              pattern.tags?.some(
                (tag) =>
                  tag === weakness
              )
          )
      );

    if (weaknessMatches.length > 0) {
      candidates = weaknessMatches;
    }
  }


  /*
   * Avoid repeating the same pattern.
   */

  if (options.avoidRecent !== false) {

    const recent = new Set(
      learner.recentPatternIds ?? []
    );

    const fresh = candidates.filter(
      (pattern) =>
        !recent.has(pattern.id)
    );

    if (fresh.length > 0) {
      candidates = fresh;
    }
  }


  /*
   * Prefer voice-compatible patterns
   * during voice sessions.
   */

  const requestedModality =
    options.modality ??
    learner.preferredModality;

  if (
    requestedModality === "voice"
  ) {

    const voicePatterns =
      candidates.filter(
        (pattern) =>
          pattern.voiceSuitable !== false
      );

    if (voicePatterns.length > 0) {
      candidates = voicePatterns;
    }
  }


  /*
   * Seed-specific matching.
   *
   * If a pattern explicitly mentions the seed
   * category, prefer it.
   */

  if (seed.category) {

    const matching =
      candidates.filter(
        (pattern) =>
          pattern.category ===
          seed.category
      );

    if (matching.length > 0) {
      candidates = matching;
    }
  }


  return (
    randomItem(candidates) ??
    patterns[0]
  );
}


/* ============================================================
 * SITUATION SELECTION
 * ============================================================
 */

export function selectSituation(
  learner: FliesiLearnerState,
  options: FliesiSessionOptions = {}
): FliesiSituation {

  let candidates =
    FLIESI_SITUATIONS.filter(
      (situation) =>
        situation.levels.includes(
          learner.level
        )
    );


  if (candidates.length === 0) {
    candidates = FLIESI_SITUATIONS;
  }


  /*
   * Explicit category.
   */

  if (options.situationCategory) {

    const categoryMatches =
      candidates.filter(
        (situation) =>
          situation.category ===
          options.situationCategory
      );

    if (categoryMatches.length > 0) {
      candidates = categoryMatches;
    }
  }


  /*
   * Learner's preferred categories.
   */

  else if (
    learner.preferredSituationCategories
      ?.length
  ) {

    const preferred =
      candidates.filter(
        (situation) =>
          learner
            .preferredSituationCategories
            ?.includes(
              situation.category
            )
      );

    if (preferred.length > 0) {
      candidates = preferred;
    }
  }


  /*
   * Interaction type.
   */

  if (options.interactionType) {

    const interactionMatches =
      candidates.filter(
        (situation) =>
          situation.interactionType ===
          options.interactionType
      );

    if (interactionMatches.length > 0) {
      candidates = interactionMatches;
    }
  }


  /*
   * Register.
   */

  if (options.register) {

    const registerMatches =
      candidates.filter(
        (situation) =>
          situation.register ===
          options.register
      );

    if (registerMatches.length > 0) {
      candidates = registerMatches;
    }
  }


  /*
   * Voice suitability.
   */

  const voiceRequested =
    options.forceVoice ||
    options.modality === "voice" ||
    learner.preferredModality === "voice" ||
    learner.voiceEnabled;

  if (voiceRequested) {

    const voiceSuitable =
      candidates.filter(
        (situation) =>
          situation.voiceSuitable
      );

    if (voiceSuitable.length > 0) {
      candidates = voiceSuitable;
    }
  }


  /*
   * Roleplay.
   */

  if (
    options.forceRoleplay ||
    options.mode === "roleplay"
  ) {

    const roleplay =
      candidates.filter(
        (situation) =>
          situation.roleplaySuitable
      );

    if (roleplay.length > 0) {
      candidates = roleplay;
    }
  }


  /*
   * Avoid recent situations.
   */

  if (options.avoidRecent !== false) {

    const recent = new Set(
      learner.recentSituationIds ?? []
    );

    const fresh =
      candidates.filter(
        (situation) =>
          !recent.has(situation.id)
      );

    if (fresh.length > 0) {
      candidates = fresh;
    }
  }


  return (
    randomItem(candidates) ??
    FLIESI_SITUATIONS[0]
  );
}


/* ============================================================
 * VOCABULARY STRATEGY SELECTION
 * ============================================================
 */

export function selectVocabularyStrategy(
  learner: FliesiLearnerState,
  options: FliesiSessionOptions = {}
): FliesiVocabularyStrategy {

  let candidates =
    FLIESI_VOCABULARY_STRATEGIES;


  /*
   * Voice sessions should favour spoken retrieval.
   */

  const voiceRequested =
    options.forceVoice ||
    options.modality === "voice" ||
    learner.preferredModality === "voice" ||
    learner.voiceEnabled;

  if (voiceRequested) {

    const voiceStrategies =
      candidates.filter(
        (strategy) =>
          strategy.voiceSuitable
      );

    if (voiceStrategies.length > 0) {
      candidates = voiceStrategies;
    }
  }


  /*
   * Conversation sessions should favour
   * conversational strategies.
   */

  if (
    options.mode === "conversation"
  ) {

    const conversational =
      candidates.filter(
        (strategy) =>
          strategy.conversational
      );

    if (conversational.length > 0) {
      candidates = conversational;
    }
  }


  /*
   * Weakness-based vocabulary practice.
   */

  const weaknesses =
    learner.weaknesses ?? [];

  if (
    weaknesses.includes(
      "vocabulary-retrieval"
    ) ||
    weaknesses.includes(
      "spoken-automaticity"
    )
  ) {

    const retrieval =
      candidates.filter(
        (strategy) =>
          strategy.mode ===
            "retrieval" ||
          strategy.mode ===
            "voice"
      );

    if (retrieval.length > 0) {
      candidates = retrieval;
    }
  }


  if (
    weaknesses.includes(
      "naturalness"
    )
  ) {

    const naturalness =
      candidates.filter(
        (strategy) =>
          strategy.mode ===
            "reformulation" ||
          strategy.mode ===
            "collocation"
      );

    if (naturalness.length > 0) {
      candidates = naturalness;
    }
  }


  if (
    weaknesses.includes(
      "register"
    )
  ) {

    const register =
      candidates.filter(
        (strategy) =>
          strategy.mode ===
          "register"
      );

    if (register.length > 0) {
      candidates = register;
    }
  }


  if (
    weaknesses.includes(
      "fillers"
    ) ||
    weaknesses.includes(
      "particles"
    )
  ) {

    const fillers =
      candidates.filter(
        (strategy) =>
          strategy.id ===
          "vocabulary-fillers"
      );

    if (fillers.length > 0) {
      candidates = fillers;
    }
  }


  return (
    randomItem(candidates) ??
    FLIESI_VOCABULARY_STRATEGIES[0]
  );
}


/* ============================================================
 * AUDIO EXERCISE SELECTION
 * ============================================================
 */

export function selectAudioExercise(
  learner: FliesiLearnerState,
  options: FliesiSessionOptions = {}
): FliesiAudioExercise | undefined {

  const voiceRequested =
    options.forceVoice ||
    options.modality === "voice" ||
    learner.preferredModality === "voice" ||
    learner.voiceEnabled;


  if (
    !voiceRequested &&
    options.modality !== "audio" &&
    options.modality !== "mixed" &&
    options.mode !== "listening"
  ) {

    return undefined;
  }


  let candidates =
    FLIESI_AUDIO_EXERCISES.filter(
      (exercise) =>
        exercise.levels.includes(
          learner.level
        )
    );


  if (candidates.length === 0) {
    candidates =
      FLIESI_AUDIO_EXERCISES;
  }


  /*
   * Voice versus listening.
   */

  if (
    options.mode === "listening"
  ) {

    const listening =
      candidates.filter(
        (exercise) =>
          exercise.mode ===
            "listen" ||
          exercise.mode ===
            "listen-and-answer"
      );

    if (listening.length > 0) {
      candidates = listening;
    }
  }


  if (
    options.mode === "voice" ||
    options.forceVoice
  ) {

    const speaking =
      candidates.filter(
        (exercise) =>
          exercise.mode !==
            "listen" &&
          exercise.mode !==
            "listen-and-answer"
      );

    if (speaking.length > 0) {
      candidates = speaking;
    }
  }


  /*
   * If the learner is weak in spoken automaticity,
   * strongly favour voice production.
   */

  if (
    learner.weaknesses?.includes(
      "spoken-automaticity"
    )
  ) {

    const production =
      candidates.filter(
        (exercise) =>
          exercise.mode ===
            "voice-note" ||
          exercise.mode ===
            "spoken-response" ||
          exercise.mode ===
            "conversation" ||
          exercise.mode ===
            "retell"
      );

    if (production.length > 0) {
      candidates = production;
    }
  }


  /*
   * Avoid immediately repeating audio exercises.
   */

  if (options.avoidRecent !== false) {

    const recent = new Set(
      learner.recentAudioExerciseIds ??
        []
    );

    const fresh =
      candidates.filter(
        (exercise) =>
          !recent.has(exercise.id)
      );

    if (fresh.length > 0) {
      candidates = fresh;
    }
  }


  return randomItem(candidates);
}


/* ============================================================
 * MODALITY SELECTION
 * ============================================================
 */

export function selectModality(
  learner: FliesiLearnerState,
  options: FliesiSessionOptions = {}
): FliesiModality {

  if (options.modality) {
    return options.modality;
  }


  if (options.forceVoice) {
    return "voice";
  }


  if (options.mode === "listening") {
    return "audio";
  }


  if (options.mode === "voice") {
    return "voice";
  }


  if (learner.preferredModality) {
    return learner.preferredModality;
  }


  /*
   * If voice is enabled, occasionally encourage it.
   */

  if (learner.voiceEnabled) {
    return Math.random() < 0.65
      ? "voice"
      : "mixed";
  }


  return "text";
}


/* ============================================================
 * SESSION OBJECTIVES
 * ============================================================
 */

function buildObjectives(
  component: FliesiSessionComponent
): string[] {

  const objectives = [

    `Practise "${component.seed.german}" in a realistic situation.`,

    component.pattern.objective ??
      component.pattern.description ??
      `Practise the language pattern "${component.pattern.name}".`,

    component.situation.communicativeGoal,

    component.vocabularyStrategy.objective,
  ];


  if (component.audioExercise) {

    objectives.push(
      component.audioExercise.objective
    );
  }


  return objectives;
}


/* ============================================================
 * AI INSTRUCTIONS
 * ============================================================
 */

function buildAIInstructions(
  component: FliesiSessionComponent
): string[] {

  const instructions: string[] = [

    "Behave as FLIESI: natural, conversational and encouraging.",

    "Do not announce the hidden curriculum architecture to the learner.",

    "Do not turn the session into a grammar lecture.",

    "Prioritise meaningful communication.",

    "Use the learner's actual response to determine the next turn.",

    "Do not force the target language when it would sound unnatural.",

    "Correct selectively rather than correcting every error.",

    "Prefer one useful improvement over many corrections.",

    "Return to conversation after feedback.",

    "Adapt the difficulty according to the learner's performance.",

    "Allow the conversation to move naturally beyond the original target."
  ];


  instructions.push(
    ...component.vocabularyStrategy
      .aiInstructions
  );


  if (component.audioExercise) {

    instructions.push(
      ...component.audioExercise
        .aiInstructions
    );
  }


  return [
    ...new Set(instructions)
  ];
}


/* ============================================================
 * FEEDBACK POLICY
 * ============================================================
 */

function buildFeedbackPolicy(
  component: FliesiSessionComponent
): string[] {

  const policy = [

    "Prioritise communication before correction.",

    "Do not interrupt fluent speech for minor errors.",

    "Focus on recurring or high-value errors.",

    "Distinguish knowledge problems from retrieval problems.",

    "Treat naturalness as an upgrade when the learner's expression is understandable.",

    "After correction, create an opportunity to reuse the improved language.",

    "Do not overload the learner with feedback.",

    "Keep the interaction conversational."
  ];


  if (component.audioExercise) {

    policy.push(
      "For voice practice, prioritise spoken automaticity and communicative fluency."
    );
  }


  return policy;
}


/* ============================================================
 * SESSION TURN GENERATION
 * ============================================================
 */

function buildTurns(
  component: FliesiSessionComponent,
  length: FliesiSessionLength
): FliesiSessionTurn[] {

  const turns: FliesiSessionTurn[] = [];

  const targetTurns =
    SESSION_LENGTHS[length].targetTurns;


  /*
   * Turn 1 — warmup
   */

  turns.push({

    id: "warmup",

    phase: "warmup",

    speaker: "fliesi",

    purpose:
      "Enter the situation naturally and activate relevant language.",

    aiAction:
      `Begin naturally from the situation: ${component.situation.context}`,

    learnerAction:
      "Respond naturally without worrying about perfect grammar.",

    expectsVoice:
      component.modality === "voice" ||
      component.modality === "mixed",

    adaptive: true,
  });


  /*
   * Turn 2 — exposure
   */

  turns.push({

    id: "exposure",

    phase: "exposure",

    speaker: "fliesi",

    purpose:
      "Create a natural opportunity for the target language to appear.",

    aiAction:
      `Guide the conversation toward the communicative goal: ${component.situation.communicativeGoal}`,

    learnerAction:
      "Respond to the situation.",

    expectsVoice:
      component.modality === "voice" ||
      component.modality === "mixed",

    adaptive: true,
  });


  /*
   * Turn 3 — production
   */

  turns.push({

    id: "production",

    phase: "production",

    speaker: "learner",

    purpose:
      `Produce the target language naturally around "${component.seed.german}".`,

    aiAction:
      "Create a genuine communicative reason for the learner to use the target language.",

    learnerAction:
      "Express the intended meaning naturally.",

    expectsVoice:
      component.modality === "voice" ||
      component.modality === "mixed",

    adaptive: true,
  });


  /*
   * Turn 4 — adaptive follow-up
   */

  turns.push({

    id: "follow-up",

    phase: "conversation",

    speaker: "fliesi",

    purpose:
      "Respond to what the learner actually said and continue naturally.",

    aiAction:
      "Ask a follow-up question based on the learner's actual response rather than returning mechanically to the original exercise.",

    learnerAction:
      "Continue the conversation.",

    expectsVoice:
      component.modality === "voice" ||
      component.modality === "mixed",

    adaptive: true,
  });


  /*
   * Turn 5 — vocabulary activation
   */

  turns.push({

    id: "vocabulary",

    phase: "practice",

    speaker: "fliesi",

    purpose:
      "Create an opportunity to retrieve and use useful vocabulary.",

    aiAction:
      `Apply the vocabulary strategy: ${component.vocabularyStrategy.name}.`,

    learnerAction:
      "Use the vocabulary naturally if appropriate.",

    expectsVoice:
      component.modality === "voice" ||
      component.modality === "mixed",

    adaptive: true,
  });


  /*
   * Turn 6 — complication
   */

  if (
    component.situation.complications?.length
  ) {

    turns.push({

      id: "complication",

      phase: "conversation",

      speaker: "fliesi",

      purpose:
        "Introduce a realistic change or complication.",

      aiAction:
        "Introduce one appropriate complication from the situation and allow the learner to react spontaneously.",

      learnerAction:
        "React naturally and solve the situation.",

      expectsVoice:
        component.modality === "voice" ||
        component.modality === "mixed",

      adaptive: true,
    });
  }


  /*
   * Turn 7 — feedback
   */

  turns.push({

    id: "feedback",

    phase: "feedback",

    speaker: "fliesi",

    purpose:
      "Give focused feedback without breaking the conversational experience.",

    aiAction:
      "Identify the one or two most useful improvements from the interaction. Explain briefly and naturally.",

    learnerAction:
      "Acknowledge or reuse the improved language.",

    expectsVoice:
      component.modality === "voice" ||
      component.modality === "mixed",

    adaptive: true,
  });


  /*
   * Extended session
   */

  if (length === "extended") {

    turns.push({

      id: "repetition",

      phase: "repetition",

      speaker: "fliesi",

      purpose:
        "Create a second context for the same language.",

      aiAction:
        "Change the situation details while preserving the underlying language objective.",

      learnerAction:
        "Respond again using the language more automatically.",

      expectsVoice:
        component.modality === "voice" ||
        component.modality === "mixed",

      adaptive: true,
    });


    turns.push({

      id: "free-conversation",

      phase: "conversation",

      speaker: "fliesi",

      purpose:
        "Move from controlled practice into genuine conversation.",

      aiAction:
        "Stop explicitly targeting the seed and have a natural conversation related to the situation.",

      learnerAction:
        "Speak freely.",

      expectsVoice:
        component.modality === "voice" ||
        component.modality === "mixed",

      adaptive: true,
    });
  }


  /*
   * Trim to configured length.
   */

  return turns.slice(
    0,
    Math.max(targetTurns, 1)
  );
}


/* ============================================================
 * COMPLETION CRITERIA
 * ============================================================
 */

function buildCompletionCriteria(
  component: FliesiSessionComponent
): string[] {

  const criteria = [

    "Learner successfully communicates the intended meaning.",

    "Learner participates in a natural interaction.",

    `Learner encounters and practises "${component.seed.german}".`,

    "Learner receives focused feedback rather than exhaustive correction.",

    "Learner has an opportunity to reuse improved language."
  ];


  if (component.modality === "voice") {

    criteria.push(
      "Learner produces spoken German rather than relying entirely on text."
    );
  }


  if (
    component.vocabularyStrategy.voiceSuitable
  ) {

    criteria.push(
      "Learner has an opportunity to retrieve vocabulary through speech."
    );
  }


  return criteria;
}


/* ============================================================
 * SESSION COMPONENT BUILDER
 * ============================================================
 */

export function composeSessionComponent(
  seeds: FliesiSeed[],
  patterns: FliesiPattern[],
  learner: FliesiLearnerState,
  options: FliesiSessionOptions = {}
): FliesiSessionComponent {

  const seed = selectSeed(
    seeds,
    learner,
    options
  );


  const pattern = selectPattern(
    patterns,
    seed,
    learner,
    options
  );


  const situation = selectSituation(
    learner,
    options
  );


  const vocabularyStrategy =
    selectVocabularyStrategy(
      learner,
      options
    );


  const modality =
    selectModality(
      learner,
      options
    );


  const audioExercise =
    selectAudioExercise(
      learner,
      {
        ...options,
        modality,
      }
    );


  return {

    seed,

    pattern,

    situation,

    vocabularyStrategy,

    audioExercise,

    modality,
  };
}


/* ============================================================
 * SESSION GENERATOR
 * ============================================================
 */

export function createFliesiSession(
  seeds: FliesiSeed[],
  patterns: FliesiPattern[],
  learner: FliesiLearnerState,
  options: FliesiSessionOptions = {}
): FliesiSession {

  const mode =
    options.mode ??
    (
      options.forceRoleplay
        ? "roleplay"
        : options.forceVoice
          ? "voice"
          : learner.voiceEnabled
            ? "mixed"
            : "conversation"
    );


  const length =
    options.length ??
    "standard";


  const component =
    composeSessionComponent(
      seeds,
      patterns,
      learner,
      {
        ...options,
        mode,
      }
    );


  const turns =
    buildTurns(
      component,
      length
    );


  return {

    id:
      `fliesi-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,

    createdAt:
      new Date().toISOString(),

    mode,

    length,

    learnerLevel:
      learner.level,

    component,

    turns,

    objectives:
      buildObjectives(component),

    aiInstructions:
      buildAIInstructions(component),

    feedbackPolicy:
      buildFeedbackPolicy(component),

    completionCriteria:
      buildCompletionCriteria(component),
  };
}


/* ============================================================
 * NEXT TURN ENGINE
 *
 * This is important for FLIESI.
 *
 * The session is not really a fixed script.
 * The learner's response should influence what
 * happens next.
 * ============================================================
 */

export interface FliesiResponseAnalysis {

  communicatedMeaning: boolean;

  confidence?: number;

  hesitation?: number;

  grammarIssues?: string[];

  vocabularyIssues?: string[];

  naturalnessIssues?: string[];

  pronunciationIssues?: string[];

  strengths?: string[];

  needsRecycling?: string[];

  spontaneousVocabulary?: string[];

  detectedSeeds?: string[];

  recommendedFocus?: string[];
}


export interface FliesiNextTurnDecision {

  action:
    | "continue"
    | "correct"
    | "rephrase"
    | "recycle"
    | "simplify"
    | "increase-difficulty"
    | "change-situation"
    | "finish";

  reason: string;

  instruction: string;
}


/* ============================================================
 * NEXT TURN DECISION
 * ============================================================
 */

export function decideNextTurn(
  analysis: FliesiResponseAnalysis,
  session: FliesiSession,
  completedTurns: number
): FliesiNextTurnDecision {

  const maxTurns =
    SESSION_LENGTHS[
      session.length
    ].targetTurns;


  /*
   * End naturally when the session is complete.
   */

  if (completedTurns >= maxTurns) {

    return {

      action: "finish",

      reason:
        "The target session length has been reached.",

      instruction:
        "Close the interaction naturally and provide a short useful reflection."
    };
  }


  /*
   * Communication failure.
   */

  if (
    !analysis.communicatedMeaning
  ) {

    return {

      action: "simplify",

      reason:
        "The learner's intended meaning was not successfully communicated.",

      instruction:
        "Simplify the communicative demand, provide a useful cue, and allow the learner to try again."
    };
  }


  /*
   * Strong performance.
   */

  if (
    analysis.confidence !== undefined &&
    analysis.confidence >= 0.8 &&
    (!analysis.grammarIssues ||
      analysis.grammarIssues.length === 0) &&
    (!analysis.naturalnessIssues ||
      analysis.naturalnessIssues.length === 0)
  ) {

    return {

      action: "increase-difficulty",

      reason:
        "The learner handled the current communicative demand successfully.",

      instruction:
        "Introduce a slightly less predictable follow-up or complication and continue naturally."
    };
  }


  /*
   * Vocabulary retrieval problem.
   */

  if (
    analysis.needsRecycling?.length
  ) {

    return {

      action: "recycle",

      reason:
        "The learner needs another opportunity to retrieve useful language.",

      instruction:
        "Create a new context in which the learner can naturally retrieve the weak language."
    };
  }


  /*
   * Naturalness issue.
   */

  if (
    analysis.naturalnessIssues?.length
  ) {

    return {

      action: "rephrase",

      reason:
        "The learner communicated successfully but the expression can be made more natural.",

      instruction:
        "Offer one natural reformulation and immediately create an opportunity for the learner to reuse it."
    };
  }


  /*
   * Grammar issue without communication failure.
   */

  if (
    analysis.grammarIssues?.length
  ) {

    return {

      action: "correct",

      reason:
        "A useful grammar improvement was detected.",

      instruction:
        "Give one focused correction and return immediately to meaningful conversation."
    };
  }


  /*
   * Default.
   */

  return {

    action: "continue",

    reason:
      "The learner communicated successfully and no immediate intervention is required.",

    instruction:
      "Continue the conversation naturally using the learner's previous response."
  };
}


/* ============================================================
 * ADAPTIVE FOLLOW-UP
 * ============================================================
 */

export function buildAdaptiveFollowUp(
  analysis: FliesiResponseAnalysis,
  session: FliesiSession
): string {

  /*
   * Weak vocabulary.
   */

  if (
    analysis.needsRecycling?.length
  ) {

    return `
Create a new realistic situation connected to
"${session.component.situation.name}".

Give the learner another opportunity to naturally
retrieve the language they struggled with.

Do not announce that this is a vocabulary test.
`;
  }


  /*
   * Naturalness.
   */

  if (
    analysis.naturalnessIssues?.length
  ) {

    return `
Continue the conversation naturally.

Give the learner an opportunity to express the
same idea again using a more natural German expression.

Do not turn this into a grammar lecture.
`;
  }


  /*
   * Strong learner.
   */

  if (
    analysis.confidence !== undefined &&
    analysis.confidence >= 0.8
  ) {

    return `
Increase conversational unpredictability.

Introduce a realistic follow-up question,
change one detail, or introduce a small complication.

Do not make the task feel like an exam.
`;
  }


  /*
   * Default.
   */

  return `
Continue the conversation based on what the learner
actually said.

Ask a natural follow-up question rather than
returning mechanically to the original target.
`;
}


/* ============================================================
 * SESSION SUMMARY
 * ============================================================
 */

export interface FliesiSessionSummary {

  sessionId: string;

  seedId: string;

  patternId: string;

  situationId: string;

  modality: FliesiModality;

  strengths: string[];

  improvements: string[];

  vocabularyToRecycle: string[];

  recommendedNextFocus: string[];

  spokenPracticeRecommended: boolean;
}


export function buildSessionSummary(
  session: FliesiSession,
  analysis: FliesiResponseAnalysis
): FliesiSessionSummary {

  return {

    sessionId:
      session.id,

    seedId:
      session.component.seed.id,

    patternId:
      session.component.pattern.id,

    situationId:
      session.component.situation.id,

    modality:
      session.component.modality,

    strengths:
      analysis.strengths ?? [],

    improvements: [
      ...(analysis.grammarIssues ?? []),
      ...(analysis.vocabularyIssues ?? []),
      ...(analysis.naturalnessIssues ?? []),
      ...(analysis.pronunciationIssues ?? []),
    ],

    vocabularyToRecycle:
      analysis.needsRecycling ?? [],

    recommendedNextFocus:
      analysis.recommendedFocus ?? [],

    spokenPracticeRecommended:
      Boolean(
        analysis.hesitation !== undefined &&
        analysis.hesitation > 0.5
      ),
  };
}


/* ============================================================
 * LEARNER STATE UPDATE
 * ============================================================
 */

export function updateLearnerHistory(
  learner: FliesiLearnerState,
  session: FliesiSession
): FliesiLearnerState {

  const keepRecent = (
    values: string[] | undefined,
    value: string,
    limit = 10
  ): string[] => {

    return [
      value,
      ...(values ?? [])
        .filter(
          (item) => item !== value
        ),
    ].slice(0, limit);
  };


  return {

    ...learner,

    recentSeedIds:
      keepRecent(
        learner.recentSeedIds,
        session.component.seed.id
      ),

    recentPatternIds:
      keepRecent(
        learner.recentPatternIds,
        session.component.pattern.id
      ),

    recentSituationIds:
      keepRecent(
        learner.recentSituationIds,
        session.component.situation.id
      ),

    recentVocabularyStrategyIds:
      keepRecent(
        learner.recentVocabularyStrategyIds,
        session.component
          .vocabularyStrategy.id
      ),

    recentAudioExerciseIds:
      session.component.audioExercise
        ? keepRecent(
            learner.recentAudioExerciseIds,
            session.component
              .audioExercise.id
          )
        : learner.recentAudioExerciseIds,
  };
}


/* ============================================================
 * SESSION VALIDATION
 * ============================================================
 */

export function validateFliesiSession(
  session: FliesiSession
): string[] {

  const errors: string[] = [];


  if (!session.component.seed) {
    errors.push(
      "Session has no seed."
    );
  }


  if (!session.component.pattern) {
    errors.push(
      "Session has no pattern."
    );
  }


  if (!session.component.situation) {
    errors.push(
      "Session has no situation."
    );
  }


  if (
    !session.component.vocabularyStrategy
  ) {
    errors.push(
      "Session has no vocabulary strategy."
    );
  }


  if (session.turns.length === 0) {
    errors.push(
      "Session has no turns."
    );
  }


  if (
    session.component.modality === "voice" &&
    !session.component.audioExercise
  ) {

    errors.push(
      "Voice session has no audio exercise."
    );
  }


  return errors;
}


/* ============================================================
 * DEFAULT EXPORT
 * ============================================================
 */

export const FLIESI_SESSION_ENGINE = {

  createSession:
    createFliesiSession,

  composeSession:
    composeSessionComponent,

  selectSeed,

  selectPattern,

  selectSituation,

  selectVocabularyStrategy,

  selectAudioExercise,

  selectModality,

  decideNextTurn,

  buildAdaptiveFollowUp,

  buildSessionSummary,

  updateLearnerHistory,

  validateSession:
    validateFliesiSession,

  config:
    DEFAULT_FLIESI_AUDIO_CONFIG,
};