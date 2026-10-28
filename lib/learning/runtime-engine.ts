/**
 * PRÜFI — RUNTIME ENGINE
 *
 * RESPONSIBILITY
 *
 * The runtime engine controls WHERE the learner currently is
 * inside a learning session.
 *
 * It does NOT:
 *
 *   - evaluate German
 *   - score grammar
 *   - analyse pronunciation
 *   - transcribe audio
 *   - decide adaptive difficulty
 *   - decide long-term progression
 *
 * Those responsibilities belong to:
 *
 *   Response Processing
 *   Assessment Engine
 *   Learner State
 *   Progression Engine
 *
 *
 * IMPORTANT CURRICULUM CONTRACT
 *
 * A top-level curriculum property is a RUNTIME BLOCK.
 *
 * Example:
 *
 *   warmup: {
 *     type: "practice",
 *     title: "...",
 *     questions: [...],
 *     responseType: "text"
 *   }
 *
 * "type", "title", "questions", etc. are NOT runtime steps.
 *
 * The entire `warmup` object is one runtime unit.
 *
 *
 * RUNTIME FLOW
 *
 *   Curriculum Block
 *        ↓
 *   Runtime
 *        ↓
 *   Exercise / Teaching Content
 *        ↓
 *   Learner Response
 *        ↓
 *   Assessment
 *        ↓
 *   Progression
 *        ↓
 *   Runtime
 *
 *
 * PRÜFI / FLIESI
 *
 * Both tracks use the same runtime infrastructure.
 *
 * The current session track determines which learning
 * experience is active.
 */

import { prisma } from "../db/prisma";
import { resolveCurriculum } from "./curriculum-resolver";

import type {
  Exercise,
  LearnerResponse,
  ExerciseResult,
  RuntimeExerciseState,
  LearningTrack,
  SessionCompletion,
} from "./exercise-types";

type PrismaJsonValue =
  | string
  | number
  | boolean
  | null
  | PrismaJsonValue[]
  | {
      [key: string]: PrismaJsonValue;
    };

function toPrismaJson(
  value: unknown
): PrismaJsonValue {
  if (value === null) {
    return null;
  }

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map(toPrismaJson);
  }

  if (typeof value === "object") {
    const result: {
      [key: string]: PrismaJsonValue;
    } = {};

    for (const [key, item] of Object.entries(value)) {
      result[key] = toPrismaJson(item);
    }

    return result;
  }

  return null;
}

/* ============================================================
 * TYPES
 * ============================================================
 */

function isExerciseType(
  value: unknown
): value is Exercise["type"] {
  return (
    value === "message" ||
    value === "instruction" ||
    value === "choice" ||
    value === "multi-select" ||
    value === "true-false" ||
    value === "short-answer" ||
    value === "reading" ||
    value === "listening" ||
    value === "writing" ||
    value === "speaking" ||
    value === "dialogue" ||
    value === "conversation" ||
    value === "grammar" ||
    value === "vocabulary" ||
    value === "paraphrase" ||
    value === "rewrite" ||
    value === "adaptive"
  );
}

function isResponseType(
  value: unknown
): value is NonNullable<Exercise["response"]>["type"] {
  return (
    value === "none" ||
    value === "choice" ||
    value === "multi-select" ||
    value === "true-false" ||
    value === "text" ||
    value === "voice" ||
    value === "image"
  );
}

export type RuntimeStatus =
  | "READY"
  | "WAITING_FOR_RESPONSE"
  | "PROCESSING_RESPONSE"
  | "ASSESSING"
  | "FEEDBACK"
  | "COMPLETED";


export type RuntimePosition = {
  block: string;

  /**
   * Runtime blocks are atomic curriculum units.
   *
   * `exercise` is used for exercise/content blocks.
   * `message` is used for simple teaching/message blocks.
   */
  step: string;
};


export type RuntimeState = {

  position: RuntimePosition;

  status: RuntimeStatus;

  track: LearningTrack;

  exercise?: RuntimeExerciseState;

  /**
   * Temporary return point when entering FLIESI.
   */
  returnPoint?: RuntimePosition;

  /**
   * Temporary curriculum/session data.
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

  exercise?: Exercise;

  exerciseIndex: number;
};


/* ============================================================
 * INTERNAL TYPES
 * ============================================================
 */

type CurriculumObject =
  Record<string, unknown>;


type SessionRecord = {
  id: string;

  learnerId?: string;

  curriculumId: string;

  currentExerciseIndex: number;

  currentBlock: string | null;

  currentStep: string | null;

  mode: unknown;

  runtimeState: unknown;
};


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


  const curriculum =
    resolveCurriculum(
      session.level ?? "",
      session.day
    );


  /* ----------------------------------------------------------
   * Existing runtime position
   * ----------------------------------------------------------
   */

    if (
    session.currentBlock &&
    session.currentStep &&
    blockExists(
      curriculum.curriculum,
      session.currentBlock
    )
  ) {
    const storedPosition: RuntimePosition = {
      block: session.currentBlock,
      step: session.currentStep,
    };

    const runtimeBlock =
      getCurriculumBlock(
        curriculum.curriculum,
        storedPosition.block
      );

    const normalizedStep =
      isMessageBlock(runtimeBlock)
        ? "message"
        : "exercise";

    const normalizedPosition: RuntimePosition = {
      block: storedPosition.block,
      step: normalizedStep,
    };

    const existingState =
      readRuntimeState(
        session.runtimeState
      );

    /*
     * Persist the normalized runtime position whenever
     * the stored session position is from the previous
     * runtime representation.
     */
    if (
      storedPosition.step !==
      normalizedPosition.step
    ) {
      const runtimeState: RuntimeState = {
        ...existingState,

        position:
          normalizedPosition,

        status:
          "WAITING_FOR_RESPONSE",

        track:
          resolveLearningTrack(
            session.mode
          ),
      };

      const updatedSession =
        await prisma.learningSession.update({
          where: {
            id: session.id,
          },

          data: {
            currentBlock:
              normalizedPosition.block,

            currentStep:
              normalizedPosition.step,

            runtimeState:
              toPrismaJson(
                runtimeState
              ),
          },
        });

      return await buildRuntimeResult(
        updatedSession,
        curriculum.curriculum,
        normalizedPosition
      );
    }

    return await buildRuntimeResult(
      session,
      curriculum.curriculum,
      normalizedPosition
    );
  }


  /* ----------------------------------------------------------
   * Initial position
   * ----------------------------------------------------------
   */

  const position =
    getInitialPosition(
      curriculum.curriculum
    );


  const track =
    resolveLearningTrack(
      session.mode
    );


  const runtimeState:
    RuntimeState = {

    position,

    status:
      "WAITING_FOR_RESPONSE",

    track,

    data: {},
  };


  await prisma.learningSession.update({

    where: {
      id:
        session.id,
    },

    data: {

      currentExerciseIndex:
        0,

      currentBlock:
        position.block,

      currentStep:
        position.step,

      runtimeState: toPrismaJson(runtimeState),
    },
  });


  return await buildRuntimeResult(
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


  const position =
    session.currentBlock &&
    session.currentStep

      ? {
          block:
            session.currentBlock,

          step:
            session.currentStep,
        }

      : getInitialPosition(
          curriculum.curriculum
        );


  return await buildRuntimeResult(
    session,
    curriculum.curriculum,
    position
  );
}


/* ============================================================
 * SUBMIT RESPONSE
 * ============================================================
 *
 * Runtime validates that the learner is answering the
 * currently active exercise.
 *
 * Runtime does NOT evaluate the answer.
 */

export async function submitResponse(
  response: LearnerResponse
): Promise<RuntimeResult> {

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id:
          response.sessionId,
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


  const currentPosition:
    RuntimePosition = {

    block:
      session.currentBlock ??
      getInitialPosition(
        curriculum.curriculum
      ).block,

    step:
      session.currentStep ??
      "exercise",
  };


  const content =
    filterLessonContent(
      getBlockContent(
        curriculum.curriculum,
        currentPosition.block,
        currentPosition.step
      ),
      readSelections(session.runtimeState)
    );


  const exercise =
    normalizeExercise(
      content,
      currentPosition.block,
      currentPosition.step
    );


  /* ----------------------------------------------------------
   * Verify exercise
   * ----------------------------------------------------------
   */

  if (
    response.exerciseId !==
    exercise.id
  ) {

    throw new Error(
      `Response belongs to "${response.exerciseId}" ` +
      `but current exercise is "${exercise.id}".`
    );
  }


  /* ----------------------------------------------------------
   * Verify response type
   * ----------------------------------------------------------
   */

  if (
    exercise.response &&
    exercise.response.type !==
      "none" &&
    exercise.response.type !==
      response.type
  ) {

    throw new Error(
      `Invalid response type "${response.type}". ` +
      `Expected "${exercise.response.type}".`
    );
  }


  const existingState =
    readRuntimeState(
      session.runtimeState
    );


  const updatedState:
    RuntimeState = {

    ...existingState,

    position:
      currentPosition,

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
      id:
        session.id,
    },

    data: {
  runtimeState:
    toPrismaJson(updatedState),
},
  });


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
      currentPosition.block,

    step:
      currentPosition.step,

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
 */

export async function processExerciseResult(
  sessionId: string,
  result: ExerciseResult
): Promise<RuntimeResult> {

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id:
          sessionId,
      },
    });


  if (!session) {
    throw new Error(
      "Learning session not found."
    );
  }


  switch (result.nextAction) {

    case "retry":

      return setRuntimeStatus(
        session,
        "WAITING_FOR_RESPONSE"
      );


    case "remediate":

      /*
       * Progression determines the remediation.
       *
       * Runtime simply becomes ready for the
       * newly selected curriculum position.
       */

      return setRuntimeStatus(
        session,
        "READY"
      );


    case "continue":

    case "increase_challenge":

    case "decrease_challenge":

      return advanceRuntime(
        sessionId
      );


    case "complete_block":

      return advanceRuntime(
        sessionId
      );


    default:

      return advanceRuntime(
        sessionId
      );
  }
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
        id:
          sessionId,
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


  const currentPosition:
    RuntimePosition = {

    block:
      session.currentBlock ??
      getInitialPosition(
        curriculum.curriculum
      ).block,

    step:
      session.currentStep ??
      "exercise",
  };


  const next =
    getNextPosition(
      curriculum.curriculum,
      currentPosition.block,
      readSelections(
        session.runtimeState
      )
    );


  /* ----------------------------------------------------------
   * Curriculum complete
   * ----------------------------------------------------------
   */

  if (!next) {

    return completeSession(
      session.id,
      curriculum.curriculum
    );
  }


  const nextIndex =
    session.currentExerciseIndex + 1;


  const runtimeState:
    RuntimeState = {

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
        session.runtimeState
      ).data,
  };


  await prisma.learningSession.update({

    where: {
      id:
        session.id,
    },

    data: {

      currentExerciseIndex:
        nextIndex,

      currentBlock:
        next.block,

      currentStep:
        next.step,

      runtimeState: toPrismaJson(runtimeState),
    },
  });


  return await buildRuntimeResult(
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
 * GET INITIAL POSITION
 * ============================================================
 *
 * The first meaningful top-level curriculum block is used.
 *
 * Metadata such as:
 *
 *   id
 *   meta
 *
 * is not treated as runtime content.
 */

function getInitialPosition(
  curriculum: unknown
): RuntimePosition {

  const data =
    validateCurriculum(
      curriculum
    );


  const blockNames =
    getRuntimeBlockNames(
      data
    );


  if (
    blockNames.length === 0
  ) {

    throw new Error(
      "Curriculum contains no runtime blocks."
    );
  }


  const firstBlock =
    blockNames[0];


  return {

    block:
      firstBlock,

    step:
      getBlockStep(
        data[firstBlock]
      ),
  };
}


export function readSelections(
  runtimeState: unknown
): Record<string, string[]> {
  const data = readRuntimeState(runtimeState).data ?? {};
  const selections: Record<string, string[]> = {};

  for (const [key, value] of Object.entries(data)) {
    if (
      Array.isArray(value) &&
      value.every((item) => typeof item === "string")
    ) {
      selections[key] = value;
    }
  }

  return selections;
}

function isSelectionEmpty(
  selections: Record<string, string[]>,
  key: string
): boolean {
  const value = selections[key];
  return !Array.isArray(value) || value.length === 0;
}

function shouldSkipBlock(
  blockData: unknown,
  selections: Record<string, string[]>
): boolean {
  if (
    typeof blockData !== "object" ||
    blockData === null
  ) {
    return false;
  }

  const gate = (blockData as { gate?: unknown }).gate;

  if (
    typeof gate !== "object" ||
    gate === null
  ) {
    return false;
  }

  const rule = gate as {
    requires?: unknown;
    requiresAny?: unknown;
    onlyWhenEmpty?: unknown;
  };

  if (Array.isArray(rule.requires)) {
    const keys = rule.requires.filter(
      (item): item is string => typeof item === "string"
    );

    if (keys.some((key) => isSelectionEmpty(selections, key))) {
      return true;
    }
  }

  if (Array.isArray(rule.requiresAny)) {
    const keys = rule.requiresAny.filter(
      (item): item is string => typeof item === "string"
    );

    if (
      keys.length > 0 &&
      keys.every((key) => isSelectionEmpty(selections, key))
    ) {
      return true;
    }
  }

  if (Array.isArray(rule.onlyWhenEmpty)) {
    const keys = rule.onlyWhenEmpty.filter(
      (item): item is string => typeof item === "string"
    );

    if (keys.some((key) => !isSelectionEmpty(selections, key))) {
      return true;
    }
  }

  return false;
}

function selectedSet(
  selections: Record<string, string[]>,
  keys: string[]
): Set<string> {
  const result = new Set<string>();

  for (const key of keys) {
    for (const item of selections[key] ?? []) {
      result.add(item);
    }
  }

  return result;
}

function asObject(
  value: unknown
): Record<string, unknown> | null {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value)
  ) {
    return null;
  }

  return value as Record<string, unknown>;
}

function glossLine(
  gloss: unknown,
  supportLanguage: string
): string {
  const record = asObject(gloss);

  if (!record) {
    return "";
  }

  const preferred = record[supportLanguage];
  const english = record.en;
  const text =
    typeof preferred === "string"
      ? preferred
      : typeof english === "string"
        ? english
        : "";

  return text;
}

function supportLabel(
  supportLanguage: string
): string {
  switch (supportLanguage) {
    case "fr":
      return "Französisch";
    case "es":
      return "Spanisch";
    case "tr":
      return "Türkisch";
    case "ar":
      return "Arabisch";
    default:
      return "Englisch";
  }
}

function personalizeBlock(
  content: unknown,
  curriculum: unknown,
  selections: Record<string, string[]>,
  supportLanguage: string
): unknown {
  const block = asObject(content);

  if (!block) {
    return content;
  }

  const kind = block.kind;

  if (kind === "glossary") {
    const selectionKey =
      typeof block.selectionKey === "string"
        ? block.selectionKey
        : "";
    const chosen = new Set(selections[selectionKey] ?? []);
    const items = Array.isArray(block.items) ? block.items : [];
    const lines = items.flatMap((item) => {
      const record = asObject(item);

      if (!record || typeof record.id !== "string") {
        return [];
      }

      if (!chosen.has(record.id)) {
        return [];
      }

      const title =
        typeof record.title === "string"
          ? record.title
          : record.id;
      const direct = glossLine(record.gloss, supportLanguage);
      const past = glossLine(record.past, supportLanguage);
      const synonyms = Array.isArray(record.germanSynonyms)
        ? record.germanSynonyms.filter(
            (entry): entry is string => typeof entry === "string"
          )
        : [];

      const parts = [
        title,
        direct
          ? `${supportLabel(supportLanguage)}: ${direct}`
          : "",
        past
          ? `Vergangenheit, ${supportLabel(supportLanguage)}: ${past}`
          : "",
        synonyms.length > 0
          ? `Auf Deutsch auch: ${synonyms.join(", ")}`
          : "",
      ].filter((part) => part.length > 0);

      return [parts.join("\n")];
    });

    return {
      ...block,
      message:
        lines.join("\n\n") ||
        "Für diese Auswahl gibt es nichts Neues zu zeigen.",
    };
  }

  if (kind === "answer-key") {
    const source =
      typeof block.source === "string" ? block.source : "";
    const curriculumRecord = asObject(curriculum);
    const sourceBlock = asObject(curriculumRecord?.[source]);
    const exercise = asObject(sourceBlock?.exercise);
    const exerciseContent = asObject(exercise?.content);
    const questions = Array.isArray(exerciseContent?.questions)
      ? exerciseContent.questions
      : [];
    const filter = asObject(exercise?.selectionFilter);
    const filterKeys = Array.isArray(filter?.anyOf)
      ? filter.anyOf.filter(
          (item): item is string => typeof item === "string"
        )
      : [];
    const allowed =
      filterKeys.length > 0
        ? selectedSet(selections, filterKeys)
        : null;

    const lines = questions.flatMap((question) => {
      const record = asObject(question);

      if (!record || typeof record.correctAnswer !== "string") {
        if (
          record &&
          Array.isArray(record.correctAnswer)
        ) {
          const itemId =
            typeof record.itemId === "string" ? record.itemId : "";

          if (allowed && itemId && !allowed.has(itemId)) {
            return [];
          }

          const prompt =
            typeof record.question === "string"
              ? record.question
              : "Auswahl";
          const answers = record.correctAnswer.filter(
            (item): item is string => typeof item === "string"
          );

          return [
            `${prompt}\nPassend: ${answers.join(", ")}`,
          ];
        }

        return [];
      }

      const itemId =
        typeof record.itemId === "string" ? record.itemId : "";

      if (allowed && itemId && !allowed.has(itemId)) {
        return [];
      }

      const prompt =
        typeof record.question === "string"
          ? record.question
          : "Frage";
      const explanation =
        typeof record.explanation === "string"
          ? `\n${record.explanation}`
          : "";

      return [
        `${prompt}\nPassend: ${record.correctAnswer}${explanation}`,
      ];
    });

    return {
      ...block,
      type: "message",
      message: lines.join("\n\n"),
    };
  }

  return filterLessonContent(content, selections);
}

export function filterLessonContent(
  content: unknown,
  selections: Record<string, string[]>
): unknown {
  const block = asObject(content);
  const exercise = asObject(block?.exercise);

  if (!block || !exercise) {
    return content;
  }

  const filter = asObject(exercise.selectionFilter);
  const exerciseContent = asObject(exercise.content);
  const questions = Array.isArray(exerciseContent?.questions)
    ? exerciseContent.questions
    : null;

  if (!filter || !exerciseContent || !questions) {
    return content;
  }

  const filterKeys = Array.isArray(filter.anyOf)
    ? filter.anyOf.filter(
        (item): item is string => typeof item === "string"
      )
    : [];
  const allowed = selectedSet(selections, filterKeys);
  const visible = questions.filter((question) => {
    const record = asObject(question);
    const itemId =
      record && typeof record.itemId === "string"
        ? record.itemId
        : "";

    if (!itemId) {
      return true;
    }

    return allowed.has(itemId);
  });

  return {
    ...block,
    exercise: {
      ...exercise,
      content: {
        ...exerciseContent,
        questions: visible,
      },
    },
  };
}

function stripAnswerKeys(
  content: unknown
): unknown {
  const block = asObject(content);
  const exercise = asObject(block?.exercise);
  const exerciseContent = asObject(exercise?.content);

  if (!block || !exercise || !exerciseContent) {
    return content;
  }

  if (!Array.isArray(exerciseContent.questions)) {
    return content;
  }

  return {
    ...block,
    exercise: {
      ...exercise,
      content: {
        ...exerciseContent,
        questions: exerciseContent.questions.map((question) => {
          const record = asObject(question);

          if (!record) {
            return question;
          }

          const {
            correctAnswer: _correctAnswer,
            explanation: _explanation,
            ...rest
          } = record;

          return rest;
        }),
      },
    },
  };
}

export async function rememberLearnerSelection(
  sessionId: string,
  exercise: {
    selectionKey?: string;
  },
  value: unknown
): Promise<void> {
  if (typeof exercise.selectionKey !== "string") {
    return;
  }

  const picked: string[] = [];

  if (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  ) {
    for (const entry of Object.values(value)) {
      if (
        Array.isArray(entry) &&
        entry.every((item) => typeof item === "string")
      ) {
        picked.push(...entry);
      }
    }
  }

  const familiar = picked.some((item) =>
    item.startsWith("Ich kenne alle")
  );

  const session = await prisma.learningSession.findUnique({
    where: { id: sessionId },
  });

  if (!session) {
    return;
  }

  const existing = readRuntimeState(session.runtimeState);

  await prisma.learningSession.update({
    where: { id: sessionId },
    data: {
      runtimeState: toPrismaJson({
        ...existing,
        data: {
          ...(existing.data ?? {}),
          [exercise.selectionKey]: familiar ? [] : picked,
        },
      }),
    },
  });
}

async function supportLanguageFor(
  session: SessionRecord
): Promise<string> {
  if (!session.learnerId) {
    return "en";
  }

  const profile = await prisma.learnerProfile.findUnique({
    where: { id: session.learnerId },
    select: { supportLanguage: true },
  });

  const code = profile?.supportLanguage;

  if (
    code === "en" ||
    code === "fr" ||
    code === "es" ||
    code === "tr" ||
    code === "ar"
  ) {
    return code;
  }

  return "en";
}

/* ============================================================
 * DETERMINE NEXT POSITION
 * ============================================================
 *
 * IMPORTANT:
 *
 * Runtime traversal happens between TOP-LEVEL blocks.
 *
 * Properties inside an exercise block are never interpreted
 * as runtime steps.
 */

function getNextPosition(
  curriculum: unknown,
  currentBlock: string,
  selections: Record<string, string[]> = {}
): RuntimePosition | null {

  const data =
    validateCurriculum(
      curriculum
    );


  const blockNames =
    getRuntimeBlockNames(
      data
    );


  const currentIndex =
    blockNames.indexOf(
      currentBlock
    );


  if (
    currentIndex === -1
  ) {

    throw new Error(
      `Curriculum block "${currentBlock}" not found.`
    );
  }


  for (
    let index = currentIndex + 1;
    index < blockNames.length;
    index += 1
  ) {
    const nextBlock = blockNames[index];

    if (
      shouldSkipBlock(
        data[nextBlock],
        selections
      )
    ) {
      continue;
    }

    return {
      block: nextBlock,
      step: getBlockStep(
        data[nextBlock]
      ),
    };
  }

  return null;
}


/* ============================================================
 * GET RUNTIME BLOCK NAMES
 * ============================================================
 *
 * Only top-level curriculum blocks belong to runtime.
 *
 * Curriculum metadata is excluded.
 */

function getRuntimeBlockNames(
  curriculum: CurriculumObject
): string[] {

  const excluded =
    new Set([
      "id",
      "meta",
      "metadata",
      "version",
      "level",
      "day",
      "curriculumId",
      "completion",
    ]);


  return Object.keys(
    curriculum
  ).filter(
    (key) =>
      !excluded.has(key)
  );
}


/* ============================================================
 * GET BLOCK STEP
 * ============================================================
 *
 * Every top-level block is atomic.
 *
 * Teaching/message block:
 *
 *   step = message
 *
 * Exercise block:
 *
 *   step = exercise
 */

function getBlockStep(
  blockData: unknown
): string {

  if (
    isMessageBlock(
      blockData
    )
  ) {

    return "message";
  }


  return "exercise";
}


/* ============================================================
 * GET BLOCK CONTENT
 * ============================================================
 *
 * The entire top-level block is returned.
 */

function blockExists(
  curriculum: unknown,
  block: string
): boolean {
  if (
    typeof curriculum !== "object" ||
    curriculum === null
  ) {
    return false;
  }

  return block in (curriculum as CurriculumObject);
}

function getCurriculumBlock(
  curriculum: unknown,
  block: string
): unknown {

  const data =
    validateCurriculum(
      curriculum
    );

  if (
    !(block in data)
  ) {
    throw new Error(
      `Curriculum block "${block}" not found.`
    );
  }

  return data[block];
}

function getBlockContent(
  curriculum: unknown,
  block: string,
  _step: string
): unknown {

  const data =
    validateCurriculum(
      curriculum
    );


  if (
    !(block in data)
  ) {

    throw new Error(
      `Curriculum block "${block}" not found.`
    );
  }


  return data[block];
}


/* ============================================================
 * MESSAGE BLOCK DETECTION
 * ============================================================
 */

function isMessageBlock(
  value: unknown
): boolean {

  if (
    typeof value !== "object" ||
    value === null
  ) {

    return false;
  }


  const data =
    value as Record<string, unknown>;


  /*
   * A curriculum teaching/message block has a message.
   */

  if (
    typeof data.message === "string"
  ) {

    return true;
  }


  return false;
}


/* ============================================================
 * NORMALIZE EXERCISE
 * ============================================================
 *
 * Converts the curriculum block into the Exercise contract.
 *
 * Existing curriculum structures are supported without forcing
 * the curriculum file to duplicate runtime metadata.
 */

function normalizeExercise(
  content: unknown,
  block: string,
  step: string
): Exercise {

  if (
    typeof content === "object" &&
    content !== null
  ) {

    const data =
      content as Record<string, unknown>;

      
    // Handle curriculum blocks that wrap the exercise
    // in a nested `exercise` property.
    const nestedExercise = data.exercise;

    if (
      typeof nestedExercise === "object" &&
      nestedExercise !== null
    ) {
      const nestedData =
        nestedExercise as Record<string, unknown>;

      if (
        typeof nestedData.id === "string" &&
        typeof nestedData.type === "string"
      ) {
        return nestedData as unknown as Exercise;
      }
    }



    /*
     * Already conforms to Exercise contract.
     */

    if (
      typeof data.id === "string" &&
      typeof data.type === "string"
    ) {

      return data as Exercise;
    }
  }


  /*
   * Existing curriculum block.
   */

  if (
    typeof content === "object" &&
    content !== null
  ) {

    const data =
      content as Record<string, unknown>;


    const responseType =
      getResponseType(
        data
      );


    return {
  id:
    block,

  type:
    isExerciseType(data.type)
      ? data.type
      : "instruction",

      title:
        typeof data.title === "string"
          ? data.title
          : block,

      content,

      response: {

        type:
          responseType,

        required:
          responseType !== "none",
      },
    };
  }


  /*
   * Fallback.
   */

  return {

    id:
      `${block}.${step}`,

    type:
      "message",

    title:
      block,

    content,

    response: {

      type:
        "none",

      required:
        false,
    },
  };
}


/* ============================================================
 * GET RESPONSE TYPE
 * ============================================================
 */

function getResponseType(
  data: Record<string, unknown>
): NonNullable<Exercise["response"]>["type"] {

  if (
    isResponseType(
      data.responseType
    )
  ) {
    return data.responseType;
  }


  if (
    typeof data.response === "object" &&
    data.response !== null
  ) {

    const response =
      data.response as Record<string, unknown>;

    if (
      isResponseType(
        response.type
      )
    ) {
      return response.type;
    }
  }


  if (
    typeof data.message === "string"
  ) {
    return "none";
  }
if (
  Array.isArray(data.questions) &&
  data.questions.length > 0
) {
  return "text";
}

  return "none";
}

/* ============================================================
 * BUILD RUNTIME RESULT
 * ============================================================
 */

async function buildRuntimeResult(
  session: SessionRecord,
  curriculum: unknown,
  position: RuntimePosition
): Promise<RuntimeResult> {

  const rawContent =
    getBlockContent(
      curriculum,
      position.block,
      position.step
    );

  const content =
    stripAnswerKeys(
      personalizeBlock(
        rawContent,
        curriculum,
        readSelections(session.runtimeState),
        await supportLanguageFor(session)
      )
    );


  const messageBlock =
    isMessageBlock(
      content
    );


  const exercise =
    messageBlock
      ? undefined
      : normalizeExercise(
          content,
          position.block,
          position.step
        );


  const state =
    readRuntimeState(
      session.runtimeState
    );


  /*
   * Persisted COMPLETED state must remain completed.
   */

  const status =
    state.status === "COMPLETED"
      ? "COMPLETED"
      : messageBlock
        ? "READY"
        : "WAITING_FOR_RESPONSE";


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

    exercise,

    exerciseIndex:
      session.currentExerciseIndex,
  };
}


/* ============================================================
 * SET RUNTIME STATUS
 * ============================================================
 */

async function setRuntimeStatus(
  session: SessionRecord,
  status: RuntimeStatus
): Promise<RuntimeResult> {

  const existing =
    readRuntimeState(
      session.runtimeState
    );


  const runtimeState:
    RuntimeState = {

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
      id:
        session.id,
    },

    data: {
      runtimeState: toPrismaJson(runtimeState),
    },
  });


  return getRuntime(
    session.id
  );
}


export async function recoverFromAssessmentFailure(
  sessionId: string
): Promise<RuntimeResult> {
  const session = await prisma.learningSession.findUnique({
    where: {
      id: sessionId,
    },
  });

  if (!session) {
    throw new Error("Learning session not found.");
  }

  return setRuntimeStatus(
    session,
    "WAITING_FOR_RESPONSE"
  );
}


/* ============================================================
 * COMPLETE SESSION
 * ============================================================
 */

async function completeSession(
  sessionId: string,
  curriculum: unknown
): Promise<RuntimeResult> {

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id:
          sessionId,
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


  const runtimeState:
    RuntimeState = {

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
      id:
        sessionId,
    },

    data: {

      status:
        "COMPLETED",

      completedAt:
        new Date(),

      currentBlock:
        "completion",

      currentStep:
        "message",

      runtimeState: toPrismaJson(runtimeState),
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
 * SESSION COMPLETION
 * ============================================================
 *
 * Preserves the PRÜFI → FLIESI architecture.
 */

function getSessionCompletion(
  curriculum: unknown
): SessionCompletion {

  if (
    typeof curriculum === "object" &&
    curriculum !== null
  ) {

    const data =
      curriculum as CurriculumObject;


    const completion =
      data.completion;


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
  }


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
        id:
          sessionId,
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
        session.runtimeState
      );


    const runtimeState:
      RuntimeState = {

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
        id:
          sessionId,
      },

      data: {
       runtimeState: toPrismaJson(runtimeState),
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

        type:
          "message",

        title:
          "Weiter mit FLIESI",

        message:
          "Du kannst das heutige Deutsch jetzt im Gespräch mit FLIESI verwenden. Dein Platz in PRÜFI bleibt gespeichert. Das Gespräch selbst wird als Nächstes angebunden.",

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
   * The progression engine determines the actual next day.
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

      type:
        "message",

      title:
        "Weiter mit PRÜFI",

      message:
        "Tag 2 ist der nächste PRÜFI-Tag. Er wird als Nächstes aufgebaut. Dein Abschluss von Tag 1 bleibt gespeichert.",
    },

    exerciseIndex:
      session.currentExerciseIndex,
  };
}


/* ============================================================
 * LEARNING TRACK
 * ============================================================
 */

function resolveLearningTrack(
  mode: unknown
): LearningTrack {

  const value =
    String(mode)
      .toUpperCase();


  if (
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
  value: unknown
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
        "PRUFI",

      data: {},
    };
  }


  return value as RuntimeState;
}


/* ============================================================
 * VALIDATE CURRICULUM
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