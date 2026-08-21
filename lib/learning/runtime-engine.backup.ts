/* /* /* /**
 * PRÜFI — RUNTIME ENGINE
 *
 * The runtime engine controls the learner's current position
 * inside a learning session.
 *
 * RESPONSIBILITIES
 *
 *   - initialize a session
 *   - restore an existing session
 *   - expose the current curriculum content
 *   - track the current exercise
 *   - accept learner responses
 *   - persist temporary runtime state
 *   - advance through curriculum content
 *   - complete a learning day
 *   - handle the PRÜFI → FLIESI choice
 *
 *
 * DOES NOT:
 *
 *   - evaluate German
 *   - score grammar
 *   - transcribe voice
 *   - analyse pronunciation
 *   - read images
 *   - determine adaptive difficulty
 *   - determine long-term learner progression
 *
 *
 * Those responsibilities belong to:
 *
 *   Response Engine
 *   Assessment Engine
 *   Learner State
 *   Progression Engine
 *
 *
 * IMPORTANT
 *
 * PRÜFI and FLIESI share the same runtime infrastructure.
 *
 * The Prisma LearningMode is converted into the domain-level
 * LearningTrack used by the learning engine.
 */


/* ============================================================
 * IMPORTS
 * ============================================================
 */

//import { Prisma } from "@prisma/client";

import { prisma } from "../db/prisma";
import { resolveCurriculum } from "./curriculum-resolver";

import type {
  Exercise,
  LearnerResponse,
  ExerciseResult,
  RuntimeExerciseState,
  LearningTrack,
  SessionCompletion,
  RuntimeContent,
} from "./exercise-types";


/* ============================================================
 * TYPES
 * ============================================================
 */

export type RuntimeStatus =
  | "READY"
  | "WAITING_FOR_RESPONSE"
  | "PROCESSING_RESPONSE"
  | "ASSESSING"
  | "FEEDBACK"
  | "COMPLETED";


export type RuntimePosition = {
  block: string;
  step: string;
};


export type RuntimeState = {
  position: RuntimePosition;

  status: RuntimeStatus;

  track: LearningTrack;

  exercise?: RuntimeExerciseState;

  /**
   * Position to return to after FLIESI practice.
   */
  returnPoint?: RuntimePosition;

  /**
   * Temporary session-specific information.
   *
   * This is NOT permanent learner state.
   */
  data?: Record<string, unknown>;

  completion?: SessionCompletion;
};


export type RuntimeResult = {
  sessionId: string;

  curriculumId: string;

  track: LearningTrack;

  block: string;

  step: string;

  status: RuntimeStatus;

  content: unknown;

  /**
   * Present only when the current content is an exercise.
   */
  exercise?: Exercise;

  /**
   * Index of the current learner-response exercise.
   */
  exerciseIndex: number;
};


/* ============================================================
 * INTERNAL TYPES
 * ============================================================
 */

type CurriculumObject =
  Record<string, unknown>;


/* ============================================================
 * INITIALIZE RUNTIME
 * ============================================================
 */

export async function initializeRuntime(
  sessionId: string
): Promise<RuntimeResult> {

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id: sessionId,
      },
    });


  if (!session) {
    throw new Error(
      "Learning session not found."
    );
  }


  /* ----------------------------------------------------------
   * Resolve curriculum
   * ----------------------------------------------------------
   */

  const curriculum =
    resolveCurriculum(
      session.level ?? "",
      session.day
    );


  /* ----------------------------------------------------------
   * Existing runtime
   * ----------------------------------------------------------
   *
   * If the learner returns to an existing session,
   * NEVER restart the curriculum.
   */

  if (
    session.currentBlock &&
    session.currentStep
  ) {

    return buildRuntimeResult(
      session,
      curriculum.curriculum,
      {
        block:
          session.currentBlock,

        step:
          session.currentStep,
      }
    );
  }


  /* ----------------------------------------------------------
   * Initial position
   * ----------------------------------------------------------
   */

  const position: RuntimePosition = {
    block: "welcome",
    step: "message",
  };


  const track =
    resolveLearningTrack(
      session.mode
    );


  const runtimeState: RuntimeState = {

    position,

    status:
      "WAITING_FOR_RESPONSE",

    track,

    data: {},
  };


  /* ----------------------------------------------------------
   * Persist
   * ----------------------------------------------------------
   */

  await prisma.learningSession.update({

    where: {
      id: session.id,
    },

    data: {

      currentExerciseIndex:
        0,

      currentBlock:
        position.block,

      currentStep:
        position.step,

      runtimeState:
        toPrismaJson(
          runtimeState
        ),
    },
  });


  /* ----------------------------------------------------------
   * Return initial content
   * ----------------------------------------------------------
   */

  return buildRuntimeResult(
    {
      ...session,

      currentExerciseIndex:
        0,

      currentBlock:
        position.block,

      currentStep:
        position.step,
    },

    curriculum.curriculum,

    position
  );
}


/* ============================================================
 * GET CURRENT RUNTIME
 * ============================================================
 */

export async function getRuntime(
  sessionId: string
): Promise<RuntimeResult> {

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id: sessionId,
      },
    });


  if (!session) {
    throw new Error(
      "Learning session not found."
    );
  }


  const curriculum =
    resolveCurriculum(
      session.level ?? "",
      session.day
    );


  const position: RuntimePosition = {

    block:
      session.currentBlock ??
      "welcome",

    step:
      session.currentStep ??
      "message",
  };


  return buildRuntimeResult(
    session,
    curriculum.curriculum,
    position
  );
}


/* ============================================================
 * SUBMIT RESPONSE
 * ============================================================
 *
 * IMPORTANT:
 *
 * This function does NOT evaluate the response.
 *
 * It verifies that the response belongs to the current
 * exercise and stores the response as temporary runtime data.
 *
 * The response is then ready for:
 *
 *   Response Engine
 *          ↓
 *   Assessment Engine
 *          ↓
 *   Progression Engine
 */

export async function submitResponse(
  response: LearnerResponse
): Promise<RuntimeResult> {

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id: response.sessionId,
      },
    });


  if (!session) {
    throw new Error(
      "Learning session not found."
    );
  }


  const curriculum =
    resolveCurriculum(
      session.level ?? "",
      session.day
    );


  const currentBlock =
    session.currentBlock ??
    "welcome";


  const currentStep =
    session.currentStep ??
    "message";


  const content =
    getBlockContent(
      curriculum.curriculum,
      currentBlock,
      currentStep
    );


  const exercise =
    extractExercise(
      content
    );


  /* ----------------------------------------------------------
   * The current runtime position must actually be an exercise.
   * ----------------------------------------------------------
   */

  if (!exercise) {

    throw new Error(
      `Current position ${currentBlock}.${currentStep} ` +
      `does not expect a learner response.`
    );
  }


  /* ----------------------------------------------------------
   * Verify exercise ID.
   * ----------------------------------------------------------
   */

  if (
    response.exerciseId !==
    exercise.id
  ) {

    throw new Error(
      `Response belongs to exercise "${response.exerciseId}" ` +
      `but the current exercise is "${exercise.id}".`
    );
  }


  /* ----------------------------------------------------------
   * Verify response type.
   * ----------------------------------------------------------
   */

  if (
    exercise.response &&
    exercise.response.type !==
      response.type
  ) {

    throw new Error(
      `Invalid response type "${response.type}". ` +
      `Expected "${exercise.response.type}".`
    );
  }


  /* ----------------------------------------------------------
   * Existing runtime state.
   * ----------------------------------------------------------
   */

  const existingState =
    readRuntimeState(
      session.runtimeState,
      session.mode
    );


  /* ----------------------------------------------------------
   * Store response.
   * ----------------------------------------------------------
   */

  const updatedState: RuntimeState = {

    ...existingState,

    position: {
      block:
        currentBlock,

      step:
        currentStep,
    },

    status:
      "PROCESSING_RESPONSE",

    track:
      resolveLearningTrack(
        session.mode
      ),

    exercise: {

      exerciseId:
        exercise.id,

      status:
        "PROCESSING_RESPONSE",

      attempt:
        response.attempt ?? 1,

      responseType:
        response.type,
    },

    data: {

      ...(existingState.data ?? {}),

      lastResponse: {

        exerciseId:
          response.exerciseId,

        type:
          response.type,

        value:
          response.value,

        submittedAt:
          response.submittedAt,

        attempt:
          response.attempt ?? 1,
      },
    },
  };


  await prisma.learningSession.update({

    where: {
      id: session.id,
    },

    data: {

      runtimeState:
        toPrismaJson(
          updatedState
        ),
    },
  });


  /* ----------------------------------------------------------
   * Do NOT advance yet.
   *
   * Assessment must decide what happens next.
   * ----------------------------------------------------------
   */

  return {

    sessionId:
      session.id,

    curriculumId:
      session.curriculumId,

    track:
      resolveLearningTrack(
        session.mode
      ),

    block:
      currentBlock,

    step:
      currentStep,

    status:
      "PROCESSING_RESPONSE",

    content,

    exercise,

    exerciseIndex:
      session.currentExerciseIndex,
  };
}


/* ============================================================
 * PROCESS EXERCISE RESULT
 * ============================================================
 *
 * This is the bridge between assessment/progression and
 * runtime.
 */

export async function processExerciseResult(
  sessionId: string,
  result: ExerciseResult
): Promise<RuntimeResult> {

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id: sessionId,
      },
    });


  if (!session) {
    throw new Error(
      "Learning session not found."
    );
  }


  /* ----------------------------------------------------------
   * Retry
   * ----------------------------------------------------------
   */

  if (
    result.nextAction ===
    "retry"
  ) {

    return updateRuntimeStatus(
      session,
      "WAITING_FOR_RESPONSE"
    );
  }


  /* ----------------------------------------------------------
   * Remediation
   * ----------------------------------------------------------
   *
   * Progression will eventually decide which remediation
   * exercise should be inserted.
   */

  if (
    result.nextAction ===
    "remediate"
  ) {

    return updateRuntimeStatus(
      session,
      "READY"
    );
  }


  /* ----------------------------------------------------------
   * Continue
   * ----------------------------------------------------------
   */

  return advanceRuntime(
    sessionId
  );
}


/* ============================================================
 * ADVANCE RUNTIME
 * ============================================================
 */

export async function advanceRuntime(
  sessionId: string
): Promise<RuntimeResult> {

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id: sessionId,
      },
    });


  if (!session) {
    throw new Error(
      "Learning session not found."
    );
  }


  const curriculum =
    resolveCurriculum(
      session.level ?? "",
      session.day
    );


  const currentPosition: RuntimePosition = {

    block:
      session.currentBlock ??
      "welcome",

    step:
      session.currentStep ??
      "message",
  };


  const next =
    getNextPosition(
      curriculum.curriculum,
      currentPosition.block,
      currentPosition.step
    );


  /* ----------------------------------------------------------
   * Day finished.
   * ----------------------------------------------------------
   */

  if (next === null) {

    return completeDay(
      session.id,
      curriculum.curriculum
    );
  }


  /* ----------------------------------------------------------
   * Determine whether the NEXT item is actually an exercise.
   *
   * Messages and instructions do not increment the exercise
   * counter.
   * ----------------------------------------------------------
   */

  const nextContent =
    getBlockContent(
      curriculum.curriculum,
      next.block,
      next.step
    );


  const nextExercise =
    extractExercise(
      nextContent
    );


  const nextIndex =
    nextExercise
      ? session.currentExerciseIndex + 1
      : session.currentExerciseIndex;


  const runtimeState: RuntimeState = {

    position:
      next,

    status:
      "WAITING_FOR_RESPONSE",

    track:
      resolveLearningTrack(
        session.mode
      ),

    data:
      readRuntimeState(
        session.runtimeState,
        session.mode
      ).data,
  };


  /* ----------------------------------------------------------
   * Persist.
   * ----------------------------------------------------------
   */

  await prisma.learningSession.update({

    where: {
      id: session.id,
    },

    data: {

      currentExerciseIndex:
        nextIndex,

      currentBlock:
        next.block,

      currentStep:
        next.step,

      runtimeState:
        toPrismaJson(
          runtimeState
        ),
    },
  });


  return buildRuntimeResult(
    {
      ...session,

      currentExerciseIndex:
        nextIndex,

      currentBlock:
        next.block,

      currentStep:
        next.step,
    },

    curriculum.curriculum,

    next
  );
}


/* ============================================================
 * GET NEXT POSITION
 * ============================================================
 *
 * Runtime follows the declared curriculum order.
 *
 * Adaptive progression will later be able to override this
 * through the progression engine.
 */

function getNextPosition(
  curriculum: unknown,
  currentBlock: string,
  currentStep: string
): RuntimePosition | null {

  const data =
    validateCurriculum(
      curriculum
    );


  const blockNames =
    Object.keys(data);


  const blockIndex =
    blockNames.indexOf(
      currentBlock
    );


  if (
    blockIndex === -1
  ) {

    throw new Error(
      `Curriculum block "${currentBlock}" not found.`
    );
  }


  const blockData =
    data[currentBlock];


  if (
    typeof blockData !== "object" ||
    blockData === null
  ) {

    throw new Error(
      `Invalid curriculum block "${currentBlock}".`
    );
  }


  const block =
    blockData as CurriculumObject;


  /* ----------------------------------------------------------
   * Simple message block.
   * ----------------------------------------------------------
   */

  if (
    currentStep === "message" &&
    "type" in block &&
    "message" in block
  ) {

    return getNextBlock(
      data,
      blockNames,
      blockIndex
    );
  }


  /* ----------------------------------------------------------
   * Normal multi-step block.
   * ----------------------------------------------------------
   */

  const stepNames =
    Object.keys(block);


  const stepIndex =
    stepNames.indexOf(
      currentStep
    );


  if (
    stepIndex === -1
  ) {

    throw new Error(
      `Step "${currentStep}" not found in "${currentBlock}".`
    );
  }


  /* ----------------------------------------------------------
   * Next step.
   * ----------------------------------------------------------
   */

  const nextStep =
    stepNames[
      stepIndex + 1
    ];


  if (nextStep) {

    return {

      block:
        currentBlock,

      step:
        nextStep,
    };
  }


  /* ----------------------------------------------------------
   * Block finished.
   * ----------------------------------------------------------
   */

  return getNextBlock(
    data,
    blockNames,
    blockIndex
  );
}


/* ============================================================
 * GET NEXT BLOCK
 * ============================================================
 */

function getNextBlock(
  data: CurriculumObject,
  blockNames: string[],
  currentBlockIndex: number
): RuntimePosition | null {

  const nextBlock =
    blockNames[
      currentBlockIndex + 1
    ];


  if (!nextBlock) {
    return null;
  }


  return {

    block:
      nextBlock,

    step:
      getInitialStep(
        data[nextBlock]
      ),
  };
}


/* ============================================================
 * GET INITIAL STEP
 * ============================================================
 */

function getInitialStep(
  blockData: unknown
): string {

  if (
    typeof blockData !== "object" ||
    blockData === null
  ) {

    throw new Error(
      "Invalid curriculum block."
    );
  }


  const block =
    blockData as CurriculumObject;


  /* ----------------------------------------------------------
   * Message block.
   * ----------------------------------------------------------
   */

  if (
    "type" in block &&
    "message" in block
  ) {

    return "message";
  }


  const keys =
    Object.keys(block);


  if (
    keys.length === 0
  ) {

    throw new Error(
      "Curriculum block contains no steps."
    );
  }


  return keys[0];
}


/* ============================================================
 * GET BLOCK CONTENT
 * ============================================================
 */

function getBlockContent(
  curriculum: unknown,
  block: string,
  step: string
): unknown {

  const data =
    validateCurriculum(
      curriculum
    );


  const blockData =
    data[block];


  if (
    typeof blockData !== "object" ||
    blockData === null
  ) {

    throw new Error(
      `Curriculum block "${block}" not found.`
    );
  }


  const blockObject =
    blockData as CurriculumObject;


  /* ----------------------------------------------------------
   * Simple message.
   * ----------------------------------------------------------
   */

  if (
    step === "message" &&
    "type" in blockObject &&
    "message" in blockObject
  ) {

    return blockObject;
  }


  if (
    !(step in blockObject)
  ) {

    throw new Error(
      `Step "${step}" not found in block "${block}".`
    );
  }


  return blockObject[step];
}


/* ============================================================
 * EXTRACT EXERCISE
 * ============================================================
 *
 * A curriculum item can be:
 *
 *   - a message
 *   - an instruction
 *   - an exercise
 *   - another curriculum object
 *
 * Only an object with an id + exercise type is treated as
 * an actual Exercise.
 */

function extractExercise(
  content: unknown
): Exercise | undefined {

  if (
    typeof content !== "object" ||
    content === null
  ) {

    return undefined;
  }


  const data =
    content as Record<string, unknown>;


  if (
    typeof data.id !== "string"
  ) {

    return undefined;
  }


  if (
    typeof data.type !== "string"
  ) {

    return undefined;
  }


  /*
   * Message and instruction are content, not exercises.
   */

  if (
    data.type === "message" ||
    data.type === "instruction"
  ) {

    return undefined;
  }


  return data as Exercise;
}


/* ============================================================
 * BUILD RUNTIME RESULT
 * ============================================================
 */

function buildRuntimeResult(
  session: {
    id: string;

    curriculumId: string;

    currentExerciseIndex: number;

    currentBlock: string | null;

    currentStep: string | null;

    mode: unknown;
  },

  curriculum: unknown,

  position: RuntimePosition
): RuntimeResult {

  const content =
    getBlockContent(
      curriculum,
      position.block,
      position.step
    );


  const exercise =
    extractExercise(
      content
    );


  /*
   * Runtime status:
   *
   *   exercise → WAITING_FOR_RESPONSE
   *   message/instruction → READY
   */

  const status: RuntimeStatus =
    exercise
      ? "WAITING_FOR_RESPONSE"
      : "READY";


  return {

    sessionId:
      session.id,

    curriculumId:
      session.curriculumId,

    track:
      resolveLearningTrack(
        session.mode
      ),

    block:
      position.block,

    step:
      position.step,

    status,

    content,

    ...(exercise
      ? { exercise }
      : {}),

    exerciseIndex:
      session.currentExerciseIndex,
  };
}


/* ============================================================
 * UPDATE RUNTIME STATUS
 * ============================================================
 */

async function updateRuntimeStatus(
  session: {
    id: string;

    curriculumId: string;

    currentExerciseIndex: number;

    currentBlock: string | null;

    currentStep: string | null;

    mode: unknown;

    runtimeState: unknown;
  },

  status: RuntimeStatus
): Promise<RuntimeResult> {

  const existing =
    readRuntimeState(
      session.runtimeState,
      session.mode
    );


  const updatedState: RuntimeState = {

    ...existing,

    status,

    position: {

      block:
        session.currentBlock ??
        "welcome",

      step:
        session.currentStep ??
        "message",
    },

    track:
      resolveLearningTrack(
        session.mode
      ),
  };


  await prisma.learningSession.update({

    where: {
      id: session.id,
    },

    data: {

      runtimeState:
        toPrismaJson(
          updatedState
        ),
    },
  });


  return getRuntime(
    session.id
  );
}


/* ============================================================
 * COMPLETE DAY
 * ============================================================
 *
 * IMPORTANT:
 *
 * Finishing the curriculum does NOT immediately mark the
 * database session as COMPLETED.
 *
 * The learner still needs to choose:
 *
 *   → Continue with PRÜFI
 *   → Practice with FLIESI
 *
 * Therefore the runtime state becomes COMPLETED while the
 * LearningSession itself remains IN_PROGRESS.
 */

async function completeDay(
  sessionId: string,
  curriculum: unknown
): Promise<RuntimeResult> {

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id: sessionId,
      },
    });


  if (!session) {
    throw new Error(
      "Learning session not found."
    );
  }


  const completion =
    getSessionCompletion(
      curriculum
    );


  const runtimeState: RuntimeState = {

    position: {

      block:
        "completion",

      step:
        "message",
    },

    status:
      "COMPLETED",

    track:
      resolveLearningTrack(
        session.mode
      ),

    completion,
  };


  await prisma.learningSession.update({

    where: {
      id: sessionId,
    },

    data: {

      currentBlock:
        "completion",

      currentStep:
        "message",

      runtimeState:
        toPrismaJson(
          runtimeState
        ),

      /*
       * Do NOT set:
       *
       * status: "COMPLETED"
       *
       * yet.
       */
    },
  });


  return {

    sessionId,

    curriculumId:
      session.curriculumId,

    track:
      resolveLearningTrack(
        session.mode
      ),

    block:
      "completion",

    step:
      "message",

    status:
      "COMPLETED",

    content:
      completion,

    exerciseIndex:
      session.currentExerciseIndex,
  };
}


/* ============================================================
 * SESSION COMPLETION CONFIGURATION
 * ============================================================
 */

function getSessionCompletion(
  curriculum: unknown
): SessionCompletion {

  const data =
    validateCurriculum(
      curriculum
    );


  const completion =
    data["completion"];


  if (
    typeof completion === "object" &&
    completion !== null
  ) {

    const completionData =
      completion as CurriculumObject;


    if (
      "sessionCompletion" in
      completionData
    ) {

      return completionData
        .sessionCompletion as SessionCompletion;
    }
  }


  /*
   * Safe default.
   */

  return {

    enabled:
      true,

    message:
      "Tag abgeschlossen. Was möchtest du als Nächstes machen?",

    choices: [

      {
        type:
          "continue_prufi",

        target:
          "next_day",
      },

      {
        type:
          "practice_fliesi",

        returnTo:
          "next_day",
      },
    ],
  };
}


/* ============================================================
 * CHOOSE COMPLETION PATH
 * ============================================================
 *
 * Called after the learner has finished a PRÜFI day.
 */

export async function chooseCompletionPath(
  sessionId: string,

  choice:
    | "continue_prufi"
    | "practice_fliesi"
): Promise<RuntimeResult> {

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id: sessionId,
      },
    });


  if (!session) {
    throw new Error(
      "Learning session not found."
    );
  }


  /* ----------------------------------------------------------
   * FLIESI
   * ----------------------------------------------------------
   */

  if (
    choice ===
    "practice_fliesi"
  ) {

    const currentPosition:
      RuntimePosition = {

      block:
        session.currentBlock ??
        "completion",

      step:
        session.currentStep ??
        "message",
    };


    const existing =
      readRuntimeState(
        session.runtimeState,
        session.mode
      );


    const updatedState: RuntimeState = {

      ...existing,

      status:
        "COMPLETED",

      track:
        "FLIESI",

      returnPoint:
        currentPosition,
    };


    await prisma.learningSession.update({

      where: {
        id: sessionId,
      },

      data: {

        runtimeState:
          toPrismaJson(
            updatedState
          ),
      },
    });


    return {

      sessionId,

      curriculumId:
        session.curriculumId,

      track:
        "FLIESI",

      block:
        "fliesi",

      step:
        "start",

      status:
        "READY",

      content: {

        kind:
          "track-switch",

        target:
          "FLIESI",

        returnPoint:
          currentPosition,
      },

      exerciseIndex:
        session.currentExerciseIndex,
    };
  }


  /* ----------------------------------------------------------
   * CONTINUE PRÜFI
   * ----------------------------------------------------------
   *
   * The progression engine will determine the actual next
   * curriculum day.
   */

  return {

    sessionId,

    curriculumId:
      session.curriculumId,

    track:
      "PRUFI",

    block:
      "progression",

    step:
      "next",

    status:
      "READY",

    content: {

      kind:
        "continue-prufi",

      action:
        "resolve-next-day",
    },

    exerciseIndex:
      session.currentExerciseIndex,
  };
}


/* ============================================================
 * LEARNING TRACK ADAPTER
 * ============================================================
 *
 * We intentionally do NOT import LearningMode from Prisma
 * into exercise-types.ts.
 *
 * The database owns LearningMode.
 * The learning domain owns LearningTrack.
 *
 * This function is the boundary between the two.
 */

function resolveLearningTrack(
  mode: unknown
): LearningTrack {

  const value =
    String(mode)
      .toUpperCase();


  if (
    value === "FLIESI" ||
    value.includes("FLIESI")
  ) {

    return "FLIESI";
  }


  return "PRUFI";
}


/* ============================================================
 * READ RUNTIME STATE
 * ============================================================
 */

function readRuntimeState(
  value: unknown,
  mode: unknown
): RuntimeState {

  if (
    typeof value !== "object" ||
    value === null
  ) {

    return {

      position: {

        block:
          "welcome",

        step:
          "message",
      },

      status:
        "READY",

      track:
        resolveLearningTrack(
          mode
        ),

      data: {},
    };
  }


  const state =
    value as Record<string, unknown>;


  return {

    position:
      isRuntimePosition(
        state.position
      )
        ? state.position
        : {
            block:
              "welcome",

            step:
              "message",
          },

    status:
      isRuntimeStatus(
        state.status
      )
        ? state.status
        : "READY",

    track:
      isLearningTrack(
        state.track
      )
        ? state.track
        : resolveLearningTrack(
            mode
          ),

    exercise:
      state.exercise as
        | RuntimeExerciseState
        | undefined,

    returnPoint:
      isRuntimePosition(
        state.returnPoint
      )
        ? state.returnPoint
        : undefined,

    data:
      isRecord(
        state.data
      )
        ? state.data
        : {},

    completion:
      state.completion as
        | SessionCompletion
        | undefined,
  };
}


/* ============================================================
 * PRISMA JSON ADAPTER
 * ============================================================
 *
 * Prisma's Json field does not accept arbitrary
 * Record<string, unknown>.
 *
 * This explicit conversion gives Prisma a valid JSON value.
 */

function toPrismaJson(
  value: unknown
): any {
  return JSON.parse(
    JSON.stringify(value)
  );
}

/* ============================================================
 * TYPE HELPERS
 * ============================================================
 */

function isRecord(
  value: unknown
): value is Record<string, unknown> {

  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}


function isRuntimePosition(
  value: unknown
): value is RuntimePosition {

  if (
    !isRecord(value)
  ) {

    return false;
  }


  return (
    typeof value.block === "string" &&
    typeof value.step === "string"
  );
}


function isLearningTrack(
  value: unknown
): value is LearningTrack {

  return (
    value === "PRUFI" ||
    value === "FLIESI"
  );
}


function isRuntimeStatus(
  value: unknown
): value is RuntimeStatus {

  return (
    value === "READY" ||
    value === "WAITING_FOR_RESPONSE" ||
    value === "PROCESSING_RESPONSE" ||
    value === "ASSESSING" ||
    value === "FEEDBACK" ||
    value === "COMPLETED"
  );
}


/* ============================================================
 * CURRICULUM VALIDATION
 * ============================================================
 */

function validateCurriculum(
  curriculum: unknown
): CurriculumObject {

  if (
    typeof curriculum !== "object" ||
    curriculum === null
  ) {

    throw new Error(
      "Invalid curriculum structure."
    );
  }


  return curriculum as CurriculumObject;
} 