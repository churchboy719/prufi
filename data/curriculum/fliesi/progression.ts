/**
 * PRÜFI — FLIESI
 * Fluency Progression System
 *
 * FLIESI does NOT progress through:
 *
 *   Day 1 → Day 2 → Day 3 → ...
 *
 * Instead, progression is based on demonstrated ability.
 *
 * A learner can be:
 *
 *   B2 in grammar
 *   B1 in spoken automaticity
 *   B2 in vocabulary
 *   A2 in pragmatic flexibility
 *
 * at the same time.
 *
 * Therefore FLIESI tracks multiple dimensions independently.
 *
 * The purpose of this file is to answer:
 *
 *   "What should FLIESI practise next?"
 *
 * rather than:
 *
 *   "What lesson comes next?"
 */


/* ============================================================
 * CORE TYPES
 * ============================================================
 */

export type FliesiProgressionDimension =
  | "comprehension"
  | "retrieval"
  | "spoken-automaticity"
  | "vocabulary"
  | "grammar-in-use"
  | "prepositions"
  | "verb-usage"
  | "tense-control"
  | "modal-verbs"
  | "sentence-building"
  | "naturalness"
  | "pragmatics"
  | "register"
  | "conversation"
  | "interaction"
  | "narration"
  | "fluency"
  | "pronunciation";


export type FliesiProgressionStage =
  | "encounter"
  | "recognition"
  | "controlled"
  | "retrievable"
  | "spontaneous"
  | "natural"
  | "automatic";


export type FliesiProgressionTrend =
  | "improving"
  | "stable"
  | "declining"
  | "inconsistent"
  | "insufficient-data";


export type FliesiMasteryStatus =
  | "new"
  | "developing"
  | "functional"
  | "strong"
  | "automatic";


export type FliesiPracticePriority =
  | "critical"
  | "high"
  | "medium"
  | "low"
  | "maintenance";


/* ============================================================
 * STAGE DEFINITIONS
 * ============================================================
 */

export interface FliesiStageDefinition {

  stage: FliesiProgressionStage;

  name: string;

  description: string;

  learnerCan: string[];

  typicalEvidence: string[];

  nextGoal: string;

  recommendedPractice: string[];
}


export const FLIESI_PROGRESSION_STAGES:
  FliesiStageDefinition[] = [

  {
    stage: "encounter",

    name: "Encounter",

    description:
      "The learner has been exposed to the language but has not yet demonstrated reliable understanding or use.",

    learnerCan: [
      "Recognise that the expression is familiar.",
      "Understand some examples with support.",
    ],

    typicalEvidence: [
      "Recognition without production.",
      "Heavy dependence on prompts.",
    ],

    nextGoal:
      "Move from exposure to reliable recognition.",

    recommendedPractice: [
      "short exposure",
      "contextual examples",
      "listening",
      "meaning recognition",
    ],
  },


  {
    stage: "recognition",

    name: "Recognition",

    description:
      "The learner understands the language when it appears in familiar contexts.",

    learnerCan: [
      "Understand the target when encountered.",
      "Identify its basic meaning.",
    ],

    typicalEvidence: [
      "Correct interpretation.",
      "Recognition in listening or reading.",
    ],

    nextGoal:
      "Retrieve the language without being shown the answer.",

    recommendedPractice: [
      "retrieval",
      "short responses",
      "contextual questions",
      "listening discrimination",
    ],
  },


  {
    stage: "controlled",

    name: "Controlled Use",

    description:
      "The learner can produce the language when the communicative situation provides enough support.",

    learnerCan: [
      "Produce the target with prompting.",
      "Use the structure in familiar situations.",
    ],

    typicalEvidence: [
      "Correct answers after a cue.",
      "Successful completion of structured tasks.",
    ],

    nextGoal:
      "Reduce dependence on prompts.",

    recommendedPractice: [
      "guided conversation",
      "sentence completion",
      "structured roleplay",
      "prompt reduction",
    ],
  },


  {
    stage: "retrievable",

    name: "Retrievable",

    description:
      "The learner can access the language when needed without requiring an explicit prompt.",

    learnerCan: [
      "Retrieve useful expressions independently.",
      "Use familiar language in relevant situations.",
    ],

    typicalEvidence: [
      "Correct spontaneous recall.",
      "Successful use after a short pause.",
    ],

    nextGoal:
      "Increase speed and reduce hesitation.",

    recommendedPractice: [
      "rapid retrieval",
      "voice responses",
      "short spontaneous answers",
      "recycling",
    ],
  },


  {
    stage: "spontaneous",

    name: "Spontaneous",

    description:
      "The learner can produce the language without consciously constructing every component.",

    learnerCan: [
      "Respond without preparation.",
      "Use the target during unpredictable conversation.",
    ],

    typicalEvidence: [
      "Unprompted production.",
      "Successful use during follow-up questions.",
    ],

    nextGoal:
      "Make production increasingly natural and effortless.",

    recommendedPractice: [
      "free conversation",
      "unexpected questions",
      "roleplay",
      "voice notes",
    ],
  },


  {
    stage: "natural",

    name: "Natural",

    description:
      "The learner communicates effectively while choosing expressions appropriate to context, relationship and register.",

    learnerCan: [
      "Adapt language to the situation.",
      "Use natural conversational expressions.",
      "Repair communication smoothly.",
    ],

    typicalEvidence: [
      "Appropriate register.",
      "Natural phrasing.",
      "Effective conversational repair.",
    ],

    nextGoal:
      "Develop consistent automaticity across situations.",

    recommendedPractice: [
      "pragmatics",
      "register switching",
      "free conversation",
      "complex situations",
    ],
  },


  {
    stage: "automatic",

    name: "Automatic",

    description:
      "The learner can access and use the language rapidly and naturally while focusing primarily on meaning rather than form.",

    learnerCan: [
      "Speak with little conscious construction.",
      "Handle unexpected conversational turns.",
      "Adapt language naturally.",
    ],

    typicalEvidence: [
      "Low hesitation.",
      "Stable performance across contexts.",
      "Natural spontaneous use.",
    ],

    nextGoal:
      "Maintain automaticity and expand range.",

    recommendedPractice: [
      "maintenance",
      "advanced conversation",
      "new domains",
      "register variation",
      "complex narration",
    ],
  },
];


/* ============================================================
 * DIMENSION STATE
 * ============================================================
 */

export interface FliesiDimensionState {

  dimension: FliesiProgressionDimension;

  stage: FliesiProgressionStage;

  score: number;

  confidence: number;

  trend: FliesiProgressionTrend;

  status: FliesiMasteryStatus;

  evidenceCount: number;

  lastPractisedAt?: string;

  lastImprovedAt?: string;

  needsRecycling: boolean;

  priority: FliesiPracticePriority;
}


/* ============================================================
 * EVIDENCE
 * ============================================================
 */

export interface FliesiProgressionEvidence {

  id: string;

  sessionId: string;

  timestamp: string;

  dimension: FliesiProgressionDimension;

  /**
   * 0–1 performance estimate.
   */
  score: number;

  /**
   * How reliable the observation is.
   */
  confidence: number;

  /**
   * Whether the language was produced
   * spontaneously or with support.
   */
  productionMode:
    | "recognition"
    | "prompted"
    | "controlled"
    | "spontaneous";

  /**
   * Whether the learner communicated
   * successfully.
   */
  communicatedMeaning: boolean;

  /**
   * Optional source.
   */
  source:
    | "text"
    | "audio"
    | "voice"
    | "roleplay"
    | "conversation";

  /**
   * Optional language item involved.
   */
  targetId?: string;

  notes?: string;
}


/* ============================================================
 * LEARNER PROGRESSION STATE
 * ============================================================
 */

export interface FliesiProgressionState {

  learnerId?: string;

  dimensions:
    Partial<
      Record<
        FliesiProgressionDimension,
        FliesiDimensionState
      >
    >;

  evidence: FliesiProgressionEvidence[];

  totalSessions: number;

  totalVoiceSessions: number;

  totalSpokenMinutes: number;

  lastSessionAt?: string;

  overallTrend: FliesiProgressionTrend;
}


/* ============================================================
 * DEFAULT DIMENSIONS
 * ============================================================
 */

export const FLIESI_CORE_DIMENSIONS:
  FliesiProgressionDimension[] = [

  "comprehension",

  "retrieval",

  "spoken-automaticity",

  "vocabulary",

  "grammar-in-use",

  "prepositions",

  "verb-usage",

  "tense-control",

  "modal-verbs",

  "sentence-building",

  "naturalness",

  "pragmatics",

  "register",

  "conversation",

  "interaction",

  "narration",

  "fluency",

  "pronunciation",
];


/* ============================================================
 * SCORE → STAGE
 * ============================================================
 *
 * Scores are not CEFR levels.
 *
 * They represent development inside FLIESI.
 * ============================================================
 */

export function scoreToStage(
  score: number
): FliesiProgressionStage {

  if (score < 0.15) {
    return "encounter";
  }

  if (score < 0.30) {
    return "recognition";
  }

  if (score < 0.45) {
    return "controlled";
  }

  if (score < 0.60) {
    return "retrievable";
  }

  if (score < 0.75) {
    return "spontaneous";
  }

  if (score < 0.90) {
    return "natural";
  }

  return "automatic";
}


/* ============================================================
 * STAGE → SCORE RANGE
 * ============================================================
 */

export function getStageRange(
  stage: FliesiProgressionStage
): {
  min: number;
  max: number;
} {

  switch (stage) {

    case "encounter":
      return {
        min: 0,
        max: 0.149,
      };

    case "recognition":
      return {
        min: 0.15,
        max: 0.299,
      };

    case "controlled":
      return {
        min: 0.30,
        max: 0.449,
      };

    case "retrievable":
      return {
        min: 0.45,
        max: 0.599,
      };

    case "spontaneous":
      return {
        min: 0.60,
        max: 0.749,
      };

    case "natural":
      return {
        min: 0.75,
        max: 0.899,
      };

    case "automatic":
      return {
        min: 0.90,
        max: 1,
      };
  }
}


/* ============================================================
 * MASTERY STATUS
 * ============================================================
 */

export function scoreToMastery(
  score: number
): FliesiMasteryStatus {

  if (score < 0.30) {
    return "new";
  }

  if (score < 0.50) {
    return "developing";
  }

  if (score < 0.70) {
    return "functional";
  }

  if (score < 0.90) {
    return "strong";
  }

  return "automatic";
}


/* ============================================================
 * PRIORITY
 * ============================================================
 */

export function calculatePriority(
  state: FliesiDimensionState
): FliesiPracticePriority {

  if (
    state.score < 0.30 &&
    state.evidenceCount > 0
  ) {
    return "critical";
  }

  if (
    state.score < 0.50
  ) {
    return "high";
  }

  if (
    state.score < 0.70
  ) {
    return "medium";
  }

  if (
    state.score < 0.90
  ) {
    return "low";
  }

  return "maintenance";
}


/* ============================================================
 * TREND CALCULATION
 * ============================================================
 */

export function calculateTrend(
  evidence: FliesiProgressionEvidence[]
): FliesiProgressionTrend {

  if (evidence.length < 3) {
    return "insufficient-data";
  }


  const sorted = [
    ...evidence,
  ].sort(
    (a, b) =>
      new Date(a.timestamp).getTime() -
      new Date(b.timestamp).getTime()
  );


  const recent =
    sorted.slice(-3);


  const first =
    recent[0].score;

  const last =
    recent[recent.length - 1].score;


  const difference =
    last - first;


  if (difference >= 0.10) {
    return "improving";
  }


  if (difference <= -0.10) {
    return "declining";
  }


  const scores =
    recent.map(
      (item) => item.score
    );


  const max =
    Math.max(...scores);

  const min =
    Math.min(...scores);


  if (
    max - min >= 0.25
  ) {
    return "inconsistent";
  }


  return "stable";
}


/* ============================================================
 * CREATE EMPTY PROGRESSION STATE
 * ============================================================
 */

export function createInitialProgressionState(
  learnerId?: string
): FliesiProgressionState {

  return {

    learnerId,

    dimensions: {},

    evidence: [],

    totalSessions: 0,

    totalVoiceSessions: 0,

    totalSpokenMinutes: 0,

    overallTrend:
      "insufficient-data",
  };
}


/* ============================================================
 * UPDATE DIMENSION
 * ============================================================
 */

export function updateDimension(
  current:
    | FliesiDimensionState
    | undefined,
  evidence: FliesiProgressionEvidence
): FliesiDimensionState {

  if (!current) {

    const stage =
      scoreToStage(
        evidence.score
      );

    const status =
      scoreToMastery(
        evidence.score
      );

    const state: FliesiDimensionState = {

      dimension:
        evidence.dimension,

      stage,

      score:
        evidence.score,

      confidence:
        evidence.confidence,

      trend:
        "insufficient-data",

      status,

      evidenceCount: 1,

      lastPractisedAt:
        evidence.timestamp,

      lastImprovedAt:
        evidence.score >= 0.60
          ? evidence.timestamp
          : undefined,

      needsRecycling:
        evidence.score < 0.60,

      priority:
        "medium",
    };

    state.priority =
      calculatePriority(
        state
      );

    return state;
  }


  /*
   * Weighted update.
   *
   * New evidence matters more than old evidence,
   * but old performance is not discarded.
   */

  const learningRate =
    evidence.confidence >= 0.8
      ? 0.35
      : 0.20;


  const newScore =
    current.score +
    (
      evidence.score -
      current.score
    ) *
    learningRate;


  const score =
    Math.max(
      0,
      Math.min(
        1,
        newScore
      )
    );


  const stage =
    scoreToStage(score);

  const status =
    scoreToMastery(score);


  const previousScore =
    current.score;


  const improved =
    score >
    previousScore + 0.03;


  const nextState:
    FliesiDimensionState = {

    ...current,

    stage,

    score,

    confidence:
      (
        current.confidence *
        0.7
      ) +
      (
        evidence.confidence *
        0.3
      ),

    trend:
      "stable",

    status,

    evidenceCount:
      current.evidenceCount + 1,

    lastPractisedAt:
      evidence.timestamp,

    lastImprovedAt:
      improved
        ? evidence.timestamp
        : current.lastImprovedAt,

    needsRecycling:
      score < 0.60,

    priority:
      "medium",
  };


  nextState.priority =
    calculatePriority(
      nextState
    );


  return nextState;
}


/* ============================================================
 * ADD EVIDENCE
 * ============================================================
 */

export function addProgressionEvidence(
  state: FliesiProgressionState,
  evidence: FliesiProgressionEvidence
): FliesiProgressionState {

  const current =
    state.dimensions[
      evidence.dimension
    ];


  const updated =
    updateDimension(
      current,
      evidence
    );


  const dimensionEvidence =
    state.evidence.filter(
      (item) =>
        item.dimension ===
        evidence.dimension
    );


  const trend =
    calculateTrend([
    ...dimensionEvidence,
    evidence,
  ]);


  updated.trend =
    trend;


  return {

    ...state,

    dimensions: {

      ...state.dimensions,

      [evidence.dimension]:
        updated,
    },

    evidence: [
      ...state.evidence,
      evidence,
    ],
  };
}


/* ============================================================
 * SESSION-LEVEL UPDATE
 * ============================================================
 */

export interface FliesiSessionProgressInput {

  sessionId: string;

  timestamp?: string;

  source:
    | "text"
    | "audio"
    | "voice"
    | "roleplay"
    | "conversation";

  spokenMinutes?: number;

  evidence:
    FliesiProgressionEvidence[];
}


export function updateProgressionFromSession(
  state: FliesiProgressionState,
  input: FliesiSessionProgressInput
): FliesiProgressionState {

  let nextState = {
    ...state,
  };


  for (
    const evidence
    of input.evidence
  ) {

    nextState =
      addProgressionEvidence(
        nextState,
        evidence
      );
  }


  const timestamp =
    input.timestamp ??
    new Date().toISOString();


  nextState.totalSessions += 1;

  nextState.lastSessionAt =
    timestamp;


  if (
    input.source === "voice" ||
    input.source === "conversation" ||
    input.source === "roleplay"
  ) {

    nextState.totalVoiceSessions += 1;
  }


  nextState.totalSpokenMinutes +=
    input.spokenMinutes ?? 0;


  nextState.overallTrend =
    calculateOverallTrend(
      nextState
    );


  return nextState;
}


/* ============================================================
 * OVERALL TREND
 * ============================================================
 */

export function calculateOverallTrend(
  state: FliesiProgressionState
): FliesiProgressionTrend {

  const trends =
    Object.values(
      state.dimensions
    )
      .map(
        (dimension) =>
          dimension?.trend
      )
      .filter(
        (
          trend
        ): trend is FliesiProgressionTrend =>
          Boolean(trend)
      );


  if (trends.length === 0) {
    return "insufficient-data";
  }


  const improving =
    trends.filter(
      (trend) =>
        trend === "improving"
    ).length;


  const declining =
    trends.filter(
      (trend) =>
        trend === "declining"
    ).length;


  const inconsistent =
    trends.filter(
      (trend) =>
        trend === "inconsistent"
    ).length;


  if (
    improving >
    declining &&
    improving >
    inconsistent
  ) {

    return "improving";
  }


  if (
    declining >
    improving
  ) {

    return "declining";
  }


  if (
    inconsistent >=
    Math.ceil(
      trends.length / 2
    )
  ) {

    return "inconsistent";
  }


  return "stable";
}


/* ============================================================
 * NEXT PRACTICE TARGET
 * ============================================================
 */

export interface FliesiPracticeTarget {

  dimension:
    FliesiProgressionDimension;

  stage:
    FliesiProgressionStage;

  priority:
    FliesiPracticePriority;

  reason: string;

  recommendedActions: string[];

  recyclingRequired: boolean;
}


const RECOMMENDED_ACTIONS:
  Record<
    FliesiProgressionDimension,
    string[]
  > = {

  comprehension: [
    "listening",
    "contextual input",
    "short spoken exchanges",
  ],

  retrieval: [
    "retrieval practice",
    "short spontaneous responses",
    "recycling",
  ],

  "spoken-automaticity": [
    "voice notes",
    "rapid responses",
    "free conversation",
  ],

  vocabulary: [
    "contextual vocabulary",
    "retrieval",
    "reformulation",
  ],

  "grammar-in-use": [
    "guided conversation",
    "reformulation",
    "spontaneous production",
  ],

  prepositions: [
    "location descriptions",
    "verb-preposition practice",
    "movement descriptions",
  ],

  "verb-usage": [
    "verb chunks",
    "contextual production",
    "conversation",
  ],

  "tense-control": [
    "narration",
    "past-event retelling",
    "future planning",
  ],

  "modal-verbs": [
    "requests",
    "possibility",
    "obligation",
    "advice",
  ],

  "sentence-building": [
    "sentence expansion",
    "connectors",
    "spoken reformulation",
  ],

  naturalness: [
    "native-like reformulation",
    "collocations",
    "conversation",
  ],

  pragmatics: [
    "modal particles",
    "fillers",
    "conversation repair",
  ],

  register: [
    "register switching",
    "formal versus casual reformulation",
  ],

  conversation: [
    "free conversation",
    "follow-up questions",
    "topic changes",
  ],

  interaction: [
    "roleplay",
    "negotiation",
    "problem-solving",
  ],

  narration: [
    "storytelling",
    "event retelling",
    "sequencing",
  ],

  fluency: [
    "extended speaking",
    "voice notes",
    "free conversation",
  ],

  pronunciation: [
    "voice practice",
    "shadowing",
    "repeat-and-reproduce",
  ],
};


export function getNextPracticeTargets(
  state: FliesiProgressionState,
  limit = 3
): FliesiPracticeTarget[] {

  const available =
    Object.values(
      state.dimensions
    )
      .filter(
        (
          dimension
        ): dimension is FliesiDimensionState =>
          Boolean(dimension)
      );


  /*
   * If there is not enough evidence,
   * prioritise foundational spoken skills.
   */

  if (available.length === 0) {

  const foundationalDimensions:
    FliesiProgressionDimension[] = [
      "spoken-automaticity",
      "retrieval",
      "conversation",
    ];

  return foundationalDimensions.map(
    (
      dimension: FliesiProgressionDimension
    ): FliesiPracticeTarget => ({

      dimension,

      stage:
        "encounter",

      priority:
        "medium",

      reason:
        "There is not enough FLIESI evidence yet.",

      recommendedActions:
        RECOMMENDED_ACTIONS[
          dimension
        ],

      recyclingRequired:
        false,
    })
  );
}


  return available
    .sort(
      (a, b) => {

        const priorityValue: Record<
          FliesiPracticePriority,
          number
        > = {

          critical: 5,

          high: 4,

          medium: 3,

          low: 2,

          maintenance: 1,
        };


        return (
          priorityValue[
            b.priority
          ] -
          priorityValue[
            a.priority
          ]
        );
      }
    )
    .slice(0, limit)
    .map(
      (
        dimension
      ) => ({

        dimension:
          dimension.dimension,

        stage:
          dimension.stage,

        priority:
          dimension.priority,

        reason:
          buildPracticeReason(
            dimension
          ),

        recommendedActions:
          RECOMMENDED_ACTIONS[
            dimension.dimension
          ],

        recyclingRequired:
          dimension.needsRecycling,
      })
    );
}


/* ============================================================
 * PRACTICE REASON
 * ============================================================
 */

function buildPracticeReason(
  state: FliesiDimensionState
): string {

  if (
    state.trend === "declining"
  ) {

    return (
      "Recent performance suggests this skill needs reinforcement."
    );
  }


  if (
    state.trend === "inconsistent"
  ) {

    return (
      "Performance varies across interactions, so the skill needs more varied practice."
    );
  }


  if (
    state.needsRecycling
  ) {

    return (
      "The learner has not yet demonstrated reliable independent use."
    );
  }


  if (
    state.stage === "spontaneous"
  ) {

    return (
      "The learner can use this skill spontaneously and should now develop naturalness and automaticity."
    );
  }


  if (
    state.stage === "natural"
  ) {

    return (
      "The learner is using the skill naturally and should maintain it across new situations."
    );
  }


  return (
    "This skill is still developing and should receive further contextual practice."
  );
}


/* ============================================================
 * RECYCLE DECISION
 * ============================================================
 */

export function shouldRecycle(
  state:
    | FliesiDimensionState
    | undefined
): boolean {

  if (!state) {
    return true;
  }


  if (
    state.needsRecycling
  ) {
    return true;
  }


  if (
    state.trend === "declining"
  ) {
    return true;
  }


  if (
    state.trend === "inconsistent"
  ) {
    return true;
  }


  return false;
}


/* ============================================================
 * PROGRESSION CHECK
 * ============================================================
 */

export interface FliesiProgressionCheck {

  dimension:
    FliesiProgressionDimension;

  previousStage:
    | FliesiProgressionStage
    | undefined;

  currentStage:
    FliesiProgressionStage;

  advanced: boolean;

  regressed: boolean;

  maintained: boolean;

  message: string;
}


export function checkProgression(
  previous:
    | FliesiDimensionState
    | undefined,
  current:
    FliesiDimensionState
): FliesiProgressionCheck {

  if (!previous) {

    return {

      dimension:
        current.dimension,

      previousStage:
        undefined,

      currentStage:
        current.stage,

      advanced:
        false,

      regressed:
        false,

      maintained:
        true,

      message:
        "FLIESI has established the first baseline for this skill.",
    };
  }


  const stageOrder: Record<
    FliesiProgressionStage,
    number
  > = {

    encounter: 0,

    recognition: 1,

    controlled: 2,

    retrievable: 3,

    spontaneous: 4,

    natural: 5,

    automatic: 6,
  };


  const previousValue =
    stageOrder[
      previous.stage
    ];

  const currentValue =
    stageOrder[
      current.stage
    ];


  const advanced =
    currentValue >
    previousValue;


  const regressed =
    currentValue <
    previousValue;


  return {

    dimension:
      current.dimension,

    previousStage:
      previous.stage,

    currentStage:
      current.stage,

    advanced,

    regressed,

    maintained:
      !advanced &&
      !regressed,

    message:
      advanced
        ? `The learner progressed from ${previous.stage} to ${current.stage}.`
        : regressed
          ? `Performance currently appears lower than the previous stage.`
          : `The learner is maintaining the current stage.`,
  };
}


/* ============================================================
 * FLUENCY PROFILE
 * ============================================================
 */

export interface FliesiFluencyProfile {

  strongestDimensions:
    FliesiProgressionDimension[];

  weakestDimensions:
    FliesiProgressionDimension[];

  automaticDimensions:
    FliesiProgressionDimension[];

  developingDimensions:
    FliesiProgressionDimension[];

  inconsistentDimensions:
    FliesiProgressionDimension[];

  recommendedFocus:
    FliesiProgressionDimension[];
}


export function buildFluencyProfile(
  state: FliesiProgressionState
): FliesiFluencyProfile {

  const dimensions =
    Object.values(
      state.dimensions
    )
      .filter(
        (
          dimension
        ): dimension is FliesiDimensionState =>
          Boolean(dimension)
      );


  const sorted =
    [...dimensions].sort(
      (a, b) =>
        b.score - a.score
    );


  return {

    strongestDimensions:
      sorted
        .slice(0, 3)
        .map(
          (item) =>
            item.dimension
        ),

    weakestDimensions:
      [...sorted]
        .reverse()
        .slice(0, 3)
        .map(
          (item) =>
            item.dimension
        ),

    automaticDimensions:
      dimensions
        .filter(
          (item) =>
            item.stage ===
            "automatic"
        )
        .map(
          (item) =>
            item.dimension
        ),

    developingDimensions:
      dimensions
        .filter(
          (item) =>
            item.stage !==
              "natural" &&
            item.stage !==
              "automatic"
        )
        .map(
          (item) =>
            item.dimension
        ),

    inconsistentDimensions:
      dimensions
        .filter(
          (item) =>
            item.trend ===
            "inconsistent"
        )
        .map(
          (item) =>
            item.dimension
        ),

    recommendedFocus:
      getNextPracticeTargets(
        state,
        3
      ).map(
        (item) =>
          item.dimension
      ),
  };
}


/* ============================================================
 * PROGRESSION PRINCIPLES
 * ============================================================
 */

export const FLIESI_PROGRESSION_RULES = [

  "FLIESI progression is ability-based, not day-based.",

  "Do not advance a learner merely because they completed a session.",

  "Advance a skill when repeated evidence demonstrates improved independent performance.",

  "Do not require perfect grammar before recognising improved fluency.",

  "Communication success is distinct from grammatical perfection.",

  "A learner may progress at different speeds across different dimensions.",

  "Spoken automaticity should be measured separately from written accuracy.",

  "Naturalness should be measured separately from grammatical correctness.",

  "Pragmatic competence should be measured separately from vocabulary size.",

  "A skill that is strong in one situation should be tested in varied situations before being considered automatic.",

  "Declining performance should trigger recycling rather than punishment.",

  "Inconsistent performance should trigger varied contextual practice.",

  "Automatic skills should move into maintenance rather than disappear permanently.",

  "Recycling is a normal part of fluency development.",

  "Previously learned language should periodically return in new contexts.",

  "The learner should not be told that every recycled item is a weakness.",

  "FLIESI should prioritise the learner's highest-value communication needs.",

  "Voice practice should increase when spoken automaticity or hesitation becomes a priority.",

  "Progression should influence session generation rather than dictate a fixed lesson sequence.",
];


/* ============================================================
 * MASTER EXPORT
 * ============================================================
 */

export const FLIESI_PROGRESSION = {

  stages:
    FLIESI_PROGRESSION_STAGES,

  dimensions:
    FLIESI_CORE_DIMENSIONS,

  rules:
    FLIESI_PROGRESSION_RULES,

  createInitialState:
    createInitialProgressionState,

  addEvidence:
    addProgressionEvidence,

  updateFromSession:
    updateProgressionFromSession,

  getNextPracticeTargets,

  shouldRecycle,

  checkProgression,

  buildFluencyProfile,

  scoreToStage,

  scoreToMastery,

  calculateTrend,
};