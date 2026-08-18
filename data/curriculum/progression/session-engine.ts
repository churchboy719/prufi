/**
 * PRÜFI — Session Engine
 *
 * The orchestration layer of PRÜFI.
 *
 * PRÜFI is curriculum-driven.
 *
 * Unlike FLIESI, PRÜFI does NOT dynamically invent the
 * learning subject from situations and conversation seeds.
 *
 * PRÜFI follows:
 *
 *   curriculum
 *        ↓
 *   day
 *        ↓
 *   lesson objectives
 *        ↓
 *   learning / performance mode
 *        ↓
 *   exercise sequence
 *        ↓
 *   learner response
 *        ↓
 *   assessment
 *        ↓
 *   adaptation
 *        ↓
 *   progression / remediation
 *
 * The engine does NOT contain curriculum content itself.
 *
 * Individual curriculum files are responsible for:
 *
 *   - topics
 *   - passages
 *   - vocabulary
 *   - grammar
 *   - exercises
 *   - answer keys
 *   - lesson objectives
 *
 * This engine is responsible for:
 *
 *   - session state
 *   - exercise orchestration
 *   - mode handling
 *   - response assessment
 *   - adaptive progression
 *   - remediation
 *   - mastery tracking
 *   - session completion
 */


/* ============================================================
 * BASIC TYPES
 * ============================================================
 */

export type PrufiLevel =
  | "A1"
  | "A2"
  | "B1"
  | "B2"
  | "C1"
  | "C2";


export type PrufiSessionMode =
  | "baseline"
  | "learn"
  | "perform";


export type PrufiSessionStatus =
  | "ready"
  | "active"
  | "paused"
  | "completed"
  | "needs-remediation";


export type PrufiSkill =
  | "lesen"
  | "hoeren"
  | "schreiben"
  | "sprechen"
  | "grammatik"
  | "wortschatz"
  | "sprachbausteine";


export type PrufiExerciseType =
  | "reading"
  | "listening"
  | "writing"
  | "speaking"
  | "grammar"
  | "vocabulary"
  | "language-blocks"
  | "mixed";


export type PrufiExercisePhase =
  | "baseline"
  | "exposure"
  | "teaching"
  | "guided-practice"
  | "independent-practice"
  | "performance"
  | "remediation"
  | "recycling"
  | "reflection";


export type PrufiDifficulty =
  | "easy"
  | "standard"
  | "challenging";


export type PrufiDecision =
  | "continue"
  | "repeat"
  | "remediate"
  | "recycle"
  | "simplify"
  | "increase-difficulty"
  | "complete";


/* ============================================================
 * CURRICULUM CONTRACT
 * ============================================================
 *
 * Curriculum files should implement this structural contract.
 *
 * The engine does not need to know the internal structure of
 * every curriculum file.
 */

export interface PrufiCurriculumDay {

  id: string;

  day: number;

  level: PrufiLevel;

  topic: string;

  englishTopic?: string;

  description?: string;

  objectives: string[];

  skills: PrufiSkill[];

  exercises: PrufiExercise[];

  /**
   * Optional curriculum metadata.
   */
  tags?: string[];

  /**
   * Whether this day contains a baseline.
   */
  hasBaseline?: boolean;

  /**
   * Whether the day can be used independently.
   */
  standalone?: boolean;
}


/* ============================================================
 * EXERCISE CONTRACT
 * ============================================================
 */

export interface PrufiExercise {

  id: string;

  type: PrufiExerciseType;

  skill: PrufiSkill;

  phase: PrufiExercisePhase;

  title?: string;

  objective: string;

  instructions: string;

  /**
   * Actual learning material.
   *
   * The engine deliberately does not prescribe its shape.
   */
  content?: unknown;

  /**
   * Optional answer data.
   */
  answer?: unknown;

  /**
   * Optional acceptable answers.
   */
  acceptedAnswers?: unknown[];

  /**
   * Assessment criteria.
   */
  assessmentCriteria?: string[];

  /**
   * Difficulty.
   */
  difficulty?: PrufiDifficulty;

  /**
   * Estimated duration in minutes.
   */
  estimatedMinutes?: number;

  /**
   * Whether the exercise is required.
   */
  required?: boolean;

  /**
   * Whether this exercise is appropriate for baseline.
   */
  baselineEligible?: boolean;

  /**
   * Whether this exercise can be used for remediation.
   */
  remediationEligible?: boolean;

  /**
   * Whether the learner must produce language.
   */
  requiresProduction?: boolean;

  /**
   * Optional prerequisite exercise IDs.
   */
  prerequisites?: string[];

  /**
   * Optional tags for adaptive selection.
   */
  tags?: string[];
}


/* ============================================================
 * LEARNER STATE
 * ============================================================
 */

export interface PrufiLearnerState {

  level: PrufiLevel;

  /**
   * Current curriculum position.
   */
  currentDay?: number;

  currentExerciseId?: string;

  /**
   * Completed curriculum days.
   */
  completedDays?: number[];

  /**
   * Exercise history.
   */
  completedExerciseIds?: string[];

  /**
   * Exercises requiring another attempt.
   */
  exercisesNeedingRemediation?: string[];

  /**
   * Known weak skills.
   */
  weaknesses?: string[];

  /**
   * Known weak exercise types.
   */
  weakExerciseTypes?: PrufiExerciseType[];

  /**
   * Mastery by skill.
   *
   * Values should normally be between 0 and 1.
   */
  mastery?: Partial<
    Record<PrufiSkill, number>
  >;

  /**
   * Recent performance scores.
   */
  recentScores?: number[];

  /**
   * Whether the learner has previously completed
   * a baseline for the current level.
   */
  baselineCompleted?: boolean;

  /**
   * IDs of language items requiring recycling.
   */
  recyclingIds?: string[];
}


/* ============================================================
 * SESSION OPTIONS
 * ============================================================
 */

export interface PrufiSessionOptions {

  mode?: PrufiSessionMode;

  day?: number;

  skill?: PrufiSkill;

  exerciseType?: PrufiExerciseType;

  difficulty?: PrufiDifficulty;

  /**
   * Force baseline even if learner has completed one.
   */
  forceBaseline?: boolean;

  /**
   * Start directly with remediation.
   */
  remediationOnly?: boolean;

  /**
   * Allow exercises to be repeated.
   */
  allowRepetition?: boolean;

  /**
   * Maximum number of exercises.
   */
  maxExercises?: number;
}


/* ============================================================
 * EXERCISE STATE
 * ============================================================
 */

export interface PrufiExerciseState {

  exerciseId: string;

  attempts: number;

  completed: boolean;

  score?: number;

  decision?: PrufiDecision;

  feedback?: string[];

  errors?: string[];

  strengths?: string[];

  needsRemediation?: boolean;

  needsRecycling?: boolean;
}


/* ============================================================
 * SESSION
 * ============================================================
 */

export interface PrufiSession {

  id: string;

  createdAt: string;

  level: PrufiLevel;

  day: number;

  topic: string;

  mode: PrufiSessionMode;

  status: PrufiSessionStatus;

  currentExerciseIndex: number;

  exercises: PrufiExercise[];

  exerciseStates: PrufiExerciseState[];

  objectives: string[];

  skills: PrufiSkill[];

  assessmentPolicy: PrufiAssessmentPolicy;

  progressionPolicy: PrufiProgressionPolicy;

  completionCriteria: PrufiCompletionCriteria;
}


/* ============================================================
 * ASSESSMENT
 * ============================================================
 */

export interface PrufiResponseAnalysis {

  correct: boolean;

  score: number;

  confidence?: number;

  /**
   * Whether the learner understood the task.
   */
  taskUnderstanding?: boolean;

  /**
   * Whether the learner successfully communicated
   * or demonstrated the target competence.
   */
  competenceDemonstrated?: boolean;

  grammarErrors?: string[];

  vocabularyErrors?: string[];

  comprehensionErrors?: string[];

  spellingErrors?: string[];

  pronunciationErrors?: string[];

  structuralErrors?: string[];

  strengths?: string[];

  remediationNeeded?: boolean;

  recyclingNeeded?: boolean;

  recommendedFocus?: string[];

  feedback?: string[];
}


export interface PrufiAssessmentPolicy {

  minimumPassScore: number;

  masteryScore: number;

  remediationScore: number;

  maxRemediationAttempts: number;

  feedbackPolicy: string[];

  scoringPolicy: string[];
}


/* ============================================================
 * PROGRESSION
 * ============================================================
 */

export interface PrufiProgressionPolicy {

  /**
   * Minimum score required to continue normally.
   */
  minimumContinueScore: number;

  /**
   * Score at which difficulty can increase.
   */
  increaseDifficultyScore: number;

  /**
   * Score below which remediation is recommended.
   */
  remediationScore: number;

  /**
   * Whether all required exercises must be completed.
   */
  requireAllRequiredExercises: boolean;

  /**
   * Whether weak exercises should return later.
   */
  enableRecycling: boolean;
}


export interface PrufiCompletionCriteria {

  minimumExercises: number;

  requiredExercisesMustBeCompleted: boolean;

  minimumAverageScore: number;

  masteryRequired?: boolean;
}


/* ============================================================
 * DEFAULT POLICIES
 * ============================================================
 */

export const DEFAULT_PRUFI_ASSESSMENT_POLICY:
  PrufiAssessmentPolicy = {

  minimumPassScore: 0.60,

  masteryScore: 0.80,

  remediationScore: 0.50,

  maxRemediationAttempts: 3,

  feedbackPolicy: [

    "Prioritise the learning objective of the exercise.",

    "Do not correct errors unrelated to the current objective unless they interfere with understanding.",

    "Distinguish comprehension failure from language-production failure.",

    "Identify recurring errors rather than listing every minor error.",

    "Give concise, actionable feedback.",

    "After meaningful correction, provide an opportunity for reuse.",

    "Do not reveal answer keys before the learner has attempted the task."
  ],

  scoringPolicy: [

    "Score according to the exercise assessment criteria.",

    "Do not award full credit when the target competence has not been demonstrated.",

    "Accept valid alternative answers when they satisfy the task.",

    "Do not penalise stylistic variation when the learner's answer is linguistically valid."
  ],
};


export const DEFAULT_PRUFI_PROGRESSION_POLICY:
  PrufiProgressionPolicy = {

  minimumContinueScore: 0.60,

  increaseDifficultyScore: 0.85,

  remediationScore: 0.50,

  requireAllRequiredExercises: true,

  enableRecycling: true,
};


export const DEFAULT_PRUFI_COMPLETION_CRITERIA:
  PrufiCompletionCriteria = {

  minimumExercises: 1,

  requiredExercisesMustBeCompleted: true,

  minimumAverageScore: 0.60,

  masteryRequired: false,
};


/* ============================================================
 * UTILITIES
 * ============================================================
 */

const clamp = (
  value: number,
  minimum = 0,
  maximum = 1
): number => {

  return Math.min(
    maximum,
    Math.max(
      minimum,
      value
    )
  );
};


const unique = <T>(
  values: T[]
): T[] => {

  return [
    ...new Set(values)
  ];
};


const shuffle = <T>(
  values: T[]
): T[] => {

  return [...values]
    .sort(
      () => Math.random() - 0.5
    );
};


/* ============================================================
 * MODE SELECTION
 * ============================================================
 */

export function determineSessionMode(
  learner: PrufiLearnerState,
  options: PrufiSessionOptions = {}
): PrufiSessionMode {

  if (options.mode) {
    return options.mode;
  }

  if (
    options.forceBaseline ||
    !learner.baselineCompleted
  ) {
    return "baseline";
  }

  if (
    options.remediationOnly ||
    learner.exercisesNeedingRemediation?.length
  ) {
    return "learn";
  }

  return "learn";
}


/* ============================================================
 * DAY SELECTION
 * ============================================================
 */

export function selectCurriculumDay(
  curriculum: PrufiCurriculumDay[],
  learner: PrufiLearnerState,
  options: PrufiSessionOptions = {}
): PrufiCurriculumDay {

  if (curriculum.length === 0) {
    throw new Error(
      "PRÜFI: No curriculum days available."
    );
  }


  /*
   * Explicit day.
   */

  if (options.day !== undefined) {

    const requested =
      curriculum.find(
        (day) =>
          day.day === options.day
      );

    if (!requested) {
      throw new Error(
        `PRÜFI: Curriculum day ${options.day} not found.`
      );
    }

    return requested;
  }


  /*
   * Current learner day.
   */

  if (learner.currentDay !== undefined) {

    const current =
      curriculum.find(
        (day) =>
          day.day === learner.currentDay
      );

    if (current) {
      return current;
    }
  }


  /*
   * Otherwise find the first incomplete day.
   */

  const completed =
    new Set(
      learner.completedDays ?? []
    );

  const incomplete =
    curriculum
      .filter(
        (day) =>
          !completed.has(day.day)
      )
      .sort(
        (a, b) =>
          a.day - b.day
      );

  if (incomplete.length > 0) {
    return incomplete[0];
  }


  /*
   * Curriculum exhausted.
   */

  return (
    [...curriculum]
      .sort(
        (a, b) =>
          a.day - b.day
      )[0]
  );
}


/* ============================================================
 * BASELINE EXERCISE SELECTION
 * ============================================================
 */

export function selectBaselineExercises(
  exercises: PrufiExercise[],
  options: PrufiSessionOptions = {}
): PrufiExercise[] {

  let candidates =
    exercises.filter(
      (exercise) =>
        exercise.baselineEligible !== false
    );


  /*
   * Prefer genuine baseline exercises.
   */

  const baseline =
    candidates.filter(
      (exercise) =>
        exercise.phase === "baseline"
    );

  if (baseline.length > 0) {
    candidates = baseline;
  }


  /*
   * Optional skill filtering.
   */

  if (options.skill) {

    const skillMatches =
      candidates.filter(
        (exercise) =>
          exercise.skill === options.skill
      );

    if (skillMatches.length > 0) {
      candidates = skillMatches;
    }
  }


  /*
   * Baseline should sample broadly rather than
   * concentrating entirely on one exercise type.
   */

  const selected: PrufiExercise[] = [];

  const byType =
    new Map<
      PrufiExerciseType,
      PrufiExercise[]
    >();

  for (const exercise of candidates) {

    const list =
      byType.get(
        exercise.type
      ) ?? [];

    list.push(exercise);

    byType.set(
      exercise.type,
      list
    );
  }


  for (const list of byType.values()) {

    const exercise =
      shuffle(list)[0];

    if (exercise) {
      selected.push(exercise);
    }
  }


  return selected.length > 0
    ? selected
    : candidates;
}


/* ============================================================
 * LEARNING EXERCISE SELECTION
 * ============================================================
 */

export function selectLearningExercises(
  exercises: PrufiExercise[],
  learner: PrufiLearnerState,
  options: PrufiSessionOptions = {}
): PrufiExercise[] {

  let candidates =
    [...exercises];


  /*
   * Remove baseline-only material.
   */

  candidates =
    candidates.filter(
      (exercise) =>
        exercise.phase !== "baseline"
    );


  /*
   * Explicit skill.
   */

  if (options.skill) {

    const matches =
      candidates.filter(
        (exercise) =>
          exercise.skill ===
          options.skill
      );

    if (matches.length > 0) {
      candidates = matches;
    }
  }


  /*
   * Explicit exercise type.
   */

  if (options.exerciseType) {

    const matches =
      candidates.filter(
        (exercise) =>
          exercise.type ===
          options.exerciseType
      );

    if (matches.length > 0) {
      candidates = matches;
    }
  }


  /*
   * Explicit difficulty.
   */

  if (options.difficulty) {

    const matches =
      candidates.filter(
        (exercise) =>
          exercise.difficulty ===
          options.difficulty
      );

    if (matches.length > 0) {
      candidates = matches;
    }
  }


  /*
   * Prioritise remediation.
   */

  if (
    learner.exercisesNeedingRemediation
      ?.length
  ) {

    const remediationIds =
      new Set(
        learner
          .exercisesNeedingRemediation
      );

    const remediation =
      candidates.filter(
        (exercise) =>
          remediationIds.has(
            exercise.id
          ) &&
          exercise.remediationEligible !== false
      );

    if (remediation.length > 0) {
      candidates = remediation;
    }
  }


  /*
   * Prioritise weak skills.
   */

  if (
    learner.weaknesses?.length
  ) {

    const weak =
      candidates.filter(
        (exercise) =>
          learner.weaknesses?.some(
            (weakness) =>
              exercise.skill ===
                weakness ||
              exercise.type ===
                weakness ||
              exercise.tags?.includes(
                weakness
              )
          )
      );

    if (weak.length > 0) {
      candidates = weak;
    }
  }


  /*
   * Avoid exercises already completed unless
   * repetition is explicitly allowed.
   */

  if (
    options.allowRepetition !== true
  ) {

    const completed =
      new Set(
        learner.completedExerciseIds ??
          []
      );

    const fresh =
      candidates.filter(
        (exercise) =>
          !completed.has(
            exercise.id
          )
      );

    if (fresh.length > 0) {
      candidates = fresh;
    }
  }


  /*
   * Respect prerequisites.
   */

  const completed =
    new Set(
      learner.completedExerciseIds ??
        []
    );

  const available =
    candidates.filter(
      (exercise) =>
        !exercise.prerequisites ||
        exercise.prerequisites.every(
          (id) =>
            completed.has(id)
        )
    );

  if (available.length > 0) {
    candidates = available;
  }


  return candidates;
}


/* ============================================================
 * EXERCISE SEQUENCE
 * ============================================================
 */

export function buildExerciseSequence(
  day: PrufiCurriculumDay,
  learner: PrufiLearnerState,
  options: PrufiSessionOptions = {}
): PrufiExercise[] {

  let exercises: PrufiExercise[];


  const mode =
    options.mode ??
    determineSessionMode(
      learner,
      options
    );


  if (mode === "baseline") {

    exercises =
      selectBaselineExercises(
        day.exercises,
        options
      );

  } else {

    exercises =
      selectLearningExercises(
        day.exercises,
        learner,
        options
      );
  }


  /*
   * Required exercises first.
   */

  exercises =
    [...exercises].sort(
      (a, b) => {

        if (
          a.required &&
          !b.required
        ) {
          return -1;
        }

        if (
          !a.required &&
          b.required
        ) {
          return 1;
        }

        return 0;
      }
    );


  /*
   * Curriculum phase ordering.
   */

  const phaseOrder:
    PrufiExercisePhase[] = [

    "baseline",
    "exposure",
    "teaching",
    "guided-practice",
    "independent-practice",
    "performance",
    "remediation",
    "recycling",
    "reflection",
  ];


  exercises.sort(
    (a, b) =>
      phaseOrder.indexOf(a.phase) -
      phaseOrder.indexOf(b.phase)
  );


  /*
   * Limit session size.
   */

  if (
    options.maxExercises !== undefined
  ) {

    exercises =
      exercises.slice(
        0,
        Math.max(
          options.maxExercises,
          1
        )
      );
  }


  return exercises;
}


/* ============================================================
 * CREATE SESSION
 * ============================================================
 */

export function createPrufiSession(
  curriculum: PrufiCurriculumDay[],
  learner: PrufiLearnerState,
  options: PrufiSessionOptions = {}
): PrufiSession {

  const day =
    selectCurriculumDay(
      curriculum,
      learner,
      options
    );


  const mode =
    determineSessionMode(
      learner,
      options
    );


  const exercises =
    buildExerciseSequence(
      day,
      learner,
      {
        ...options,
        mode,
      }
    );


  if (exercises.length === 0) {

    throw new Error(
      `PRÜFI: No exercises available for Day ${day.day}.`
    );
  }


  const exerciseStates =
    exercises.map(
      (exercise) => ({

        exerciseId:
          exercise.id,

        attempts: 0,

        completed: false,

      })
    );


  return {

    id:
      `prufi-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,

    createdAt:
      new Date().toISOString(),

    level:
      day.level,

    day:
      day.day,

    topic:
      day.topic,

    mode,

    status:
      "ready",

    currentExerciseIndex:
      0,

    exercises,

    exerciseStates,

    objectives:
      [...day.objectives],

    skills:
      [...day.skills],

    assessmentPolicy:
      DEFAULT_PRUFI_ASSESSMENT_POLICY,

    progressionPolicy:
      DEFAULT_PRUFI_PROGRESSION_POLICY,

    completionCriteria:
      DEFAULT_PRUFI_COMPLETION_CRITERIA,
  };
}


/* ============================================================
 * CURRENT EXERCISE
 * ============================================================
 */

export function getCurrentExercise(
  session: PrufiSession
): PrufiExercise | undefined {

  return session.exercises[
    session.currentExerciseIndex
  ];
}


/* ============================================================
 * RESPONSE DECISION
 * ============================================================
 */

export function decideNextExercise(
  analysis: PrufiResponseAnalysis,
  session: PrufiSession,
  currentState: PrufiExerciseState
): {
  decision: PrufiDecision;
  reason: string;
  instruction: string;
} {

  /*
   * Serious task failure.
   */

  if (
    analysis.score <
    session.assessmentPolicy
      .remediationScore
  ) {

    return {

      decision:
        "remediate",

      reason:
        "The learner has not yet demonstrated the target competence.",

      instruction:
        "Provide targeted remediation, simplify the demand if necessary, and give the learner another opportunity to demonstrate the same skill.",

    };
  }


  /*
   * Partial understanding.
   */

  if (
    analysis.score <
    session.progressionPolicy
      .minimumContinueScore
  ) {

    return {

      decision:
        "repeat",

      reason:
        "The learner demonstrated partial competence but needs another attempt.",

      instruction:
        "Give focused feedback and provide another opportunity to practise the same objective.",

    };
  }


  /*
   * Recycling.
   */

  if (
    analysis.recyclingNeeded
  ) {

    return {

      decision:
        "recycle",

      reason:
        "The learner may know the material but needs another retrieval opportunity.",

      instruction:
        "Schedule the relevant language or skill for later recycling without unnecessarily repeating the entire exercise.",

    };
  }


  /*
   * Strong performance.
   */

  if (
    analysis.score >=
    session.progressionPolicy
      .increaseDifficultyScore
  ) {

    return {

      decision:
        "increase-difficulty",

      reason:
        "The learner demonstrated strong performance on the current objective.",

      instruction:
        "Proceed to a more demanding exercise or performance condition while preserving the curriculum objective.",

    };
  }


  /*
   * Normal progression.
   */

  return {

    decision:
      "continue",

    reason:
      "The learner demonstrated sufficient competence to proceed.",

    instruction:
      "Continue with the next appropriate curriculum exercise.",

  };
}


/* ============================================================
 * APPLY RESPONSE
 * ============================================================
 */

export function applyResponse(
  session: PrufiSession,
  analysis: PrufiResponseAnalysis
): PrufiSession {

  const index =
    session.currentExerciseIndex;

  const exercise =
    session.exercises[index];

  if (!exercise) {
    return session;
  }


  const previous =
    session.exerciseStates[index];


  const decision =
    decideNextExercise(
      analysis,
      session,
      previous
    );


  const updatedState:
    PrufiExerciseState = {

    ...previous,

    attempts:
      previous.attempts + 1,

    completed:
      analysis.score >=
      session.assessmentPolicy
        .minimumPassScore,

    score:
      analysis.score,

    decision:
      decision.decision,

    feedback:
      analysis.feedback ?? [],

    errors: [
      ...(analysis.grammarErrors ?? []),
      ...(analysis.vocabularyErrors ?? []),
      ...(analysis.comprehensionErrors ?? []),
      ...(analysis.spellingErrors ?? []),
      ...(analysis.pronunciationErrors ?? []),
      ...(analysis.structuralErrors ?? []),
    ],

    strengths:
      analysis.strengths ?? [],

    needsRemediation:
      decision.decision ===
      "remediate",

    needsRecycling:
      decision.decision ===
      "recycle",
  };


  const states =
    [...session.exerciseStates];

  states[index] =
    updatedState;


  /*
   * Remediation keeps the learner on the current
   * objective.
   */

  if (
    decision.decision ===
      "remediate" ||
    decision.decision ===
      "repeat"
  ) {

    return {

      ...session,

      status:
        decision.decision ===
        "remediate"
          ? "needs-remediation"
          : "active",

      exerciseStates:
        states,

    };
  }


  /*
   * Continue / recycle / increase difficulty.
   */

  const nextIndex =
    index + 1;


  if (
    nextIndex >=
    session.exercises.length
  ) {

    return {

      ...session,

      status:
        "completed",

      exerciseStates:
        states,

      currentExerciseIndex:
        index,

    };
  }


  return {

    ...session,

    status:
      "active",

    exerciseStates:
      states,

    currentExerciseIndex:
      nextIndex,

  };
}


/* ============================================================
 * RETRY CURRENT EXERCISE
 * ============================================================
 */

export function retryCurrentExercise(
  session: PrufiSession
): PrufiSession {

  const index =
    session.currentExerciseIndex;

  const state =
    session.exerciseStates[index];

  if (!state) {
    return session;
  }


  return {

    ...session,

    status:
      "active",

    exerciseStates:
      session.exerciseStates.map(
        (item, itemIndex) =>
          itemIndex === index
            ? {
                ...item,
                completed: false,
                decision: undefined,
              }
            : item
      ),
  };
}


/* ============================================================
 * SKIP / ADVANCE
 * ============================================================
 */

export function advanceSession(
  session: PrufiSession
): PrufiSession {

  const nextIndex =
    session.currentExerciseIndex + 1;


  if (
    nextIndex >=
    session.exercises.length
  ) {

    return {

      ...session,

      status:
        "completed",

    };
  }


  return {

    ...session,

    status:
      "active",

    currentExerciseIndex:
      nextIndex,

  };
}


/* ============================================================
 * SESSION COMPLETION
 * ============================================================
 */

export interface PrufiSessionSummary {

  sessionId: string;

  day: number;

  topic: string;

  mode: PrufiSessionMode;

  exercisesCompleted: number;

  exercisesAttempted: number;

  averageScore: number;

  mastered: boolean;

  needsRemediation: string[];

  needsRecycling: string[];

  strengths: string[];

  weaknesses: string[];

  recommendedNextFocus: string[];
}


export function buildSessionSummary(
  session: PrufiSession
): PrufiSessionSummary {

  const states =
    session.exerciseStates;


  const attempted =
    states.filter(
      (state) =>
        state.attempts > 0
    );


  const completed =
    states.filter(
      (state) =>
        state.completed
    );


  const scores =
    attempted
      .map(
        (state) =>
          state.score
      )
      .filter(
        (
          score
        ): score is number =>
          score !== undefined
      );


  const averageScore =
    scores.length > 0
      ? scores.reduce(
          (sum, score) =>
            sum + score,
          0
        ) / scores.length
      : 0;


  const needsRemediation =
    states
      .filter(
        (state) =>
          state.needsRemediation
      )
      .map(
        (state) =>
          state.exerciseId
      );


  const needsRecycling =
    states
      .filter(
        (state) =>
          state.needsRecycling
      )
      .map(
        (state) =>
          state.exerciseId
      );


  const strengths =
    unique(
      states.flatMap(
        (state) =>
          state.strengths ?? []
      )
    );


  const weaknesses =
    unique(
      states.flatMap(
        (state) =>
          state.errors ?? []
      )
    );


  const mastered =
    averageScore >=
      session.completionCriteria
        .minimumAverageScore &&
    needsRemediation.length === 0;


  return {

    sessionId:
      session.id,

    day:
      session.day,

    topic:
      session.topic,

    mode:
      session.mode,

    exercisesCompleted:
      completed.length,

    exercisesAttempted:
      attempted.length,

    averageScore,

    mastered,

    needsRemediation,

    needsRecycling,

    strengths,

    weaknesses,

    recommendedNextFocus:
      weaknesses.slice(0, 5),

  };
}


/* ============================================================
 * LEARNER STATE UPDATE
 * ============================================================
 */

export function updateLearnerState(
  learner: PrufiLearnerState,
  session: PrufiSession
): PrufiLearnerState {

  const summary =
    buildSessionSummary(
      session
    );


  const completedExerciseIds =
    new Set(
      learner.completedExerciseIds ??
        []
    );


  for (
    const state of
    session.exerciseStates
  ) {

    if (
      state.completed
    ) {

      completedExerciseIds.add(
        state.exerciseId
      );
    }
  }


  const remediationIds =
    new Set(
      learner
        .exercisesNeedingRemediation ??
        []
    );


  for (
    const state of
    session.exerciseStates
  ) {

    if (
      state.needsRemediation
    ) {

      remediationIds.add(
        state.exerciseId
      );

    } else {

      remediationIds.delete(
        state.exerciseId
      );
    }
  }


  const recyclingIds =
    new Set(
      learner.recyclingIds ?? []
    );


  for (
    const state of
    session.exerciseStates
  ) {

    if (
      state.needsRecycling
    ) {

      recyclingIds.add(
        state.exerciseId
      );
    }
  }


  /*
   * Update skill mastery.
   */

  const mastery = {
    ...(learner.mastery ?? {}),
  };


  for (
    const exercise of
    session.exercises
  ) {

    const state =
      session.exerciseStates.find(
        (item) =>
          item.exerciseId ===
          exercise.id
      );


    if (
      !state ||
      state.score === undefined
    ) {
      continue;
    }


    const previous =
      mastery[exercise.skill] ??
      0;


    /*
     * Conservative mastery update.
     *
     * We do not instantly replace previous mastery
     * with one exercise score.
     */

    mastery[exercise.skill] =
      clamp(
        previous * 0.7 +
        state.score * 0.3
      );
  }


  const completedDays =
    new Set(
      learner.completedDays ?? []
    );


  if (
    summary.mastered
  ) {

    completedDays.add(
      session.day
    );
  }


  return {

    ...learner,

    currentDay:
      summary.mastered
        ? session.day + 1
        : learner.currentDay ??
          session.day,

    completedDays:
      [...completedDays]
        .sort(
          (a, b) =>
            a - b
        ),

    completedExerciseIds:
      [...completedExerciseIds],

    exercisesNeedingRemediation:
      [...remediationIds],

    recyclingIds:
      [...recyclingIds],

    mastery,

    recentScores: [
      summary.averageScore,
      ...(learner.recentScores ?? [])
    ].slice(0, 10),

    weaknesses:
      summary.weaknesses,

  };
}


/* ============================================================
 * SESSION COMPLETION VALIDATION
 * ============================================================
 */

export function validateSessionCompletion(
  session: PrufiSession
): string[] {

  const errors: string[] = [];


  if (
    session.exercises.length === 0
  ) {

    errors.push(
      "Session contains no exercises."
    );
  }


  const attempted =
    session.exerciseStates.filter(
      (state) =>
        state.attempts > 0
    );


  if (
    attempted.length <
    session.completionCriteria
      .minimumExercises
  ) {

    errors.push(
      "Minimum number of exercises has not been completed."
    );
  }


  if (
    session.completionCriteria
      .requiredExercisesMustBeCompleted
  ) {

    session.exercises.forEach(
      (exercise, index) => {

        if (
          exercise.required &&
          !session.exerciseStates[index]
            ?.completed
        ) {

          errors.push(
            `Required exercise "${exercise.id}" has not been completed.`
          );
        }
      }
    );
  }


  const scores =
    attempted
      .map(
        (state) =>
          state.score
      )
      .filter(
        (
          score
        ): score is number =>
          score !== undefined
      );


  if (
    scores.length > 0
  ) {

    const average =
      scores.reduce(
        (sum, score) =>
          sum + score,
        0
      ) / scores.length;


    if (
      average <
      session.completionCriteria
        .minimumAverageScore
    ) {

      errors.push(
        "Session average score is below the required threshold."
      );
    }
  }


  return errors;
}


/* ============================================================
 * SESSION VALIDATION
 * ============================================================
 */

export function validatePrufiSession(
  session: PrufiSession
): string[] {

  const errors: string[] = [];


  if (!session.id) {
    errors.push(
      "Session has no ID."
    );
  }


  if (!session.topic) {
    errors.push(
      "Session has no topic."
    );
  }


  if (!session.objectives.length) {
    errors.push(
      "Session has no objectives."
    );
  }


  if (!session.exercises.length) {
    errors.push(
      "Session has no exercises."
    );
  }


  if (
    session.exerciseStates.length !==
    session.exercises.length
  ) {

    errors.push(
      "Exercise state count does not match exercise count."
    );
  }


  session.exercises.forEach(
    (exercise) => {

      if (!exercise.id) {

        errors.push(
          "Exercise has no ID."
        );
      }


      if (!exercise.objective) {

        errors.push(
          `Exercise "${exercise.id}" has no objective.`
        );
      }


      if (!exercise.instructions) {

        errors.push(
          `Exercise "${exercise.id}" has no instructions.`
        );
      }
    }
  );


  return errors;
}


/* ============================================================
 * BASELINE RESULT
 * ============================================================
 */

export interface PrufiBaselineResult {

  completed: boolean;

  averageScore: number;

  skillScores: Partial<
    Record<PrufiSkill, number>
  >;

  strengths: string[];

  weaknesses: string[];

  recommendedFocus: PrufiSkill[];

  recommendedStartingPoint:
    | "continue"
    | "teach"
    | "remediate";
}


export function analyseBaseline(
  session: PrufiSession
): PrufiBaselineResult {

  const states =
    session.exerciseStates;


  const skillScores:
    Partial<
      Record<PrufiSkill, number>
    > = {};


  const skillGroups =
    new Map<
      PrufiSkill,
      number[]
    >();


  for (
    const exercise of
    session.exercises
  ) {

    const state =
      states.find(
        (item) =>
          item.exerciseId ===
          exercise.id
      );


    if (
      !state ||
      state.score === undefined
    ) {
      continue;
    }


    const values =
      skillGroups.get(
        exercise.skill
      ) ?? [];

    values.push(
      state.score
    );

    skillGroups.set(
      exercise.skill,
      values
    );
  }


  for (
    const [
      skill,
      scores
    ] of skillGroups
  ) {

    skillScores[skill] =
      scores.reduce(
        (sum, score) =>
          sum + score,
        0
      ) / scores.length;
  }


  const values =
    Object.values(
      skillScores
    );


  const averageScore =
    values.length > 0
      ? values.reduce(
          (sum, score) =>
            sum + score,
          0
        ) / values.length
      : 0;


  const strengths =
    Object.entries(
      skillScores
    )
      .filter(
        (
          [, score]
        ) =>
          score >= 0.80
      )
      .map(
        ([skill]) =>
          skill
      );


  const weaknesses =
    Object.entries(
      skillScores
    )
      .filter(
        (
          [, score]
        ) =>
          score < 0.60
      )
      .map(
        ([skill]) =>
          skill
      );


  const recommendedFocus =
    weaknesses as PrufiSkill[];


  let recommendedStartingPoint:
    PrufiBaselineResult[
      "recommendedStartingPoint"
    ];


  if (
    averageScore < 0.50
  ) {

    recommendedStartingPoint =
      "remediate";

  } else if (
    averageScore < 0.75
  ) {

    recommendedStartingPoint =
      "teach";

  } else {

    recommendedStartingPoint =
      "continue";
  }


  return {

    completed:
      states.every(
        (state) =>
          state.attempts > 0
      ),

    averageScore,

    skillScores,

    strengths,

    weaknesses,

    recommendedFocus,

    recommendedStartingPoint,

  };
}


/* ============================================================
 * DEFAULT EXPORT
 * ============================================================
 */

export const PRUFI_SESSION_ENGINE = {

  createSession:
    createPrufiSession,

  determineSessionMode,

  selectCurriculumDay,

  selectBaselineExercises,

  selectLearningExercises,

  buildExerciseSequence,

  getCurrentExercise,

  decideNextExercise,

  applyResponse,

  retryCurrentExercise,

  advanceSession,

  buildSessionSummary,

  updateLearnerState,

  analyseBaseline,

  validateSessionCompletion,

  validateSession:
  validatePrufiSession,

  config: {

    assessment:
      DEFAULT_PRUFI_ASSESSMENT_POLICY,

    progression:
      DEFAULT_PRUFI_PROGRESSION_POLICY,

    completion:
      DEFAULT_PRUFI_COMPLETION_CRITERIA,
  },
};