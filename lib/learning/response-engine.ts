/**

 * PRÜFI — RESPONSE ENGINE

 *

 * RESPONSIBILITY

 *

 * The response engine converts raw learner responses into

 * normalized, assessable response data.

 *

 *

 * FLOW

 *

 *   Learner

 *      ↓

 *   Runtime

 *      ↓

 *   Response Engine

 *      ↓

 *   Normalized Response

 *      ↓

 *   Assessment Engine

 *      ↓

 *   Exercise Result

 *      ↓

 *   Progression

 *

 *

 * DOES NOT:

 *

 *   - decide CEFR level

 *   - decide whether grammar is weak/strong

 *   - decide progression

 *   - decide adaptive difficulty

 *   - generate final learner-state conclusions

 *

 *

 * IT DOES:

 *

 *   - validate response modality

 *   - normalize text

 *   - validate choices

 *   - prepare image responses

 *   - prepare voice responses

 *   - create processing instructions

 *   - persist the learner attempt

 *   - return structured evidence for assessment

 *

 *

 * IMPORTANT

 *

 * The actual AI/OCR/STT providers are intentionally isolated.

 *

 * The Response Engine should not know whether transcription

 * comes from OpenAI, another provider, or a local service.

 */

/* ============================================================

 * IMPORTS

 * ============================================================

 */

import { prisma } from "../db/prisma";

import { resolveCurriculum } from "./curriculum-resolver";
import {
  filterLessonContent,
  readSelections,
} from "./runtime-engine";

import { Prisma } from "../../src/generated/prisma/client";

import {
  isStructuredComprehensionExercise,
} from "./exercise-types";

import type {

  Exercise,

  LearnerResponse,

  ResponseType,

  ResponseProcessing,

  ExerciseResult,

  DiagnosticSignal,

} from "./exercise-types";

/* ============================================================

 * TYPES

 * ============================================================

 */

export type ResponseEngineStatus =

  | "RECEIVED"

  | "VALIDATED"

  | "PROCESSING"

  | "PROCESSED"

  | "FAILED";

export type NormalizedResponse = {

  sessionId: string;

  exerciseId: string;

  type: ResponseType;

  /**

   * Original value supplied by the learner.

   *

   * Kept because the original submission should never

   * be silently destroyed.

   */

  rawValue: unknown;

  /**

   * Normalized value used by downstream processing.

   */

  value: unknown;

  /**

   * Processing instructions required by the response type.

   */

  processing: ResponseProcessing;

  submittedAt: string;

  attempt: number;

};

export type ResponseEngineResult = {
  status: ResponseEngineStatus;
  response: NormalizedResponse;
  exercise: Exercise;

  /** ID of the exact persisted attempt created for this response. */
  attemptId: string;

  /**
   * Information produced before formal assessment.
   */
  processed?: {
    transcript?: string;
    extractedText?: string;
    normalizedText?: string;
  };

  /**
   * Signals that the Assessment Engine should inspect.
   */
  assessmentSignals: DiagnosticSignal[];
};

/* ============================================================

 * RESPONSE PROCESSING MAP

 * ============================================================

 */

const RESPONSE_PROCESSING: Record<

  ResponseType,

  ResponseProcessing["processors"]

> = {

  none: [],

  choice: [

    "choice_validation",

  ],

  "multi-select": [

    "choice_validation",

  ],

  "true-false": [

    "choice_validation",

  ],

  text: [

    "text_normalization",

  ],

  voice: [

    "quality_check",

    "speech_to_text",

    "speech_analysis",

    "fluency_analysis",

    "pronunciation_analysis",

  ],

  image: [

    "image_quality_check",

    "vision_text_extraction",

    "language_analysis",

  ],

};

/* ============================================================

 * PROCESS RESPONSE

 * ============================================================

 *

 * Main entry point.

 *

 * This function:

 *

 *   1. retrieves the session

 *   2. resolves curriculum

 *   3. retrieves current exercise

 *   4. validates response

 *   5. normalizes response

 *   6. persists attempt

 *   7. returns assessment-ready data

 *

 * It does NOT perform the final assessment.

 */

export async function processResponse(
  response: LearnerResponse
): Promise<ResponseEngineResult> {
  const session = await prisma.learningSession.findUnique({
    where: {
      id: response.sessionId,
    },
  });

  if (!session) {
    throw new Error("Learning session not found.");
  }

  const curriculum = resolveCurriculum(
    session.level ?? "",
    session.day
  );

  const currentBlock = session.currentBlock ?? "welcome";
  const currentStep = session.currentStep ?? "message";

  const content = getBlockContent(
    curriculum.curriculum,
    currentBlock,
    currentStep
  );

  const exercise = extractExercise(content, currentBlock);

  if (!exercise) {
    throw new Error(
      `Current position ${currentBlock}.${currentStep} ` +
        "does not contain a learner exercise."
    );
  }

  validateResponse(response, exercise);

  const normalized = normalizeResponse(response, exercise);

  const processing: ResponseProcessing = {
    type: response.type,
    processors: getProcessingPipeline(response.type, exercise),
  };

  normalized.processing = processing;

  // Attempt numbering is assigned by the server during persistence.
  const persisted = await persistAttempt(
    session.id,
    exercise,
    normalized
  );

  normalized.attempt = persisted.attemptNumber;

  const assessmentSignals = getAssessmentSignals(exercise);

  return {
    status: "VALIDATED",
    response: normalized,
    exercise,
    attemptId: persisted.attemptId,
    assessmentSignals,
  };
}

/* ============================================================

 * VALIDATE RESPONSE

 * ============================================================

 */

function validateResponse(

  response: LearnerResponse,

  exercise: Exercise

): void {

  /* ----------------------------------------------------------

   * Exercise ID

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

   * Response type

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

   * Required response

   * ----------------------------------------------------------

   */

  if (

    exercise.response?.required &&

    isEmptyResponse(

      response.value

    )

  ) {

    throw new Error(

      `Exercise "${exercise.id}" requires a response.`

    );

  }

  /* ----------------------------------------------------------

   * Type-specific validation

   * ----------------------------------------------------------

   */

   /* ----------------------------------------------------------

   * Structured reading response

   * ----------------------------------------------------------

   *

   * A reading exercise may contain several questions

   * with different answer types.

   *

   * The overall response remains a LearnerResponse,

   * but its value is an object containing the individual

   * question answers.

   * ----------------------------------------------------------

   */

  if (

    isStructuredComprehensionExercise(exercise)

  ) {

    validateReadingResponse(

      response.value,

      exercise

    );

    return;

  }

  /* ----------------------------------------------------------

   * Standard type-specific validation

   * ----------------------------------------------------------

   */

  switch (

    response.type

  ) {

    case "text":

      validateTextResponse(

        response.value

      );

      break;

    case "choice":

      validateChoiceResponse(

        response.value

      );

      break;

    case "multi-select":

      validateMultiSelectResponse(

        response.value

      );

      break;

    case "true-false":

      validateBooleanResponse(

        response.value

      );

      break;

    case "voice":

      validateMediaReference(

        response.value,

        "voice"

      );

      break;

    case "image":

      validateMediaReference(

        response.value,

        "image"

      );

      break;

    case "none":

      break;

  }

}

/* ============================================================

 * READING RESPONSE VALIDATION

 * ============================================================

 */

function validateReadingResponse(

  value: unknown,

  exercise: Exercise

): void {

  if (!isRecord(value)) {

    throw new Error(

      "Reading response must be an object."

    );

  }

  const content =

    exercise.content;

  if (

    !isRecord(content) ||

    !Array.isArray(content.questions)

  ) {

    throw new Error(

      `Reading exercise "${exercise.id}" ` +

      "does not contain valid questions."

    );

  }

  for (

    const question

    of content.questions

  ) {

    if (

      !isRecord(question) ||

      typeof question.id !== "string"

    ) {

      continue;

    }

    const answer =

      value[question.id];

    if (

      isEmptyResponse(answer)

    ) {

      throw new Error(

        `Reading question "${question.id}" ` +

        "requires a response."

      );

    }

    switch (question.type) {

      case "multiple-choice":

        validateChoiceResponse(

          answer

        );

        break;

      case "short-answer":

        validateTextResponse(

          answer

        );

        break;

      case "true-false":

        validateBooleanResponse(

          answer

        );

        break;

      case "multi-select":

        validateMultiSelectResponse(

          answer

        );

        break;

    }

  }

}

/* ============================================================

 * NORMALIZE RESPONSE

 * ============================================================

 */

/* ============================================================

 * NORMALIZE READING VALUE

 * ============================================================

 *

 * Reading responses contain one answer per question.

 *

 * Each answer is normalized according to its question type.

 * ============================================================

 */

function normalizeReadingValue(

  value: unknown

): unknown {

  if (!isRecord(value)) {

    return value;

  }

  const normalized: Record<

    string,

    unknown

  > = {};

  for (

    const [questionId, answer]

    of Object.entries(value)

  ) {

    if (

      typeof answer === "string"

    ) {

      normalized[questionId] =

        answer.trim();

      continue;

    }

    if (

      Array.isArray(answer)

    ) {

      normalized[questionId] =

        answer

          .filter(

            (

              item

            ): item is string =>

              typeof item === "string"

          )

          .map(

            item =>

              item.trim()

          );

      continue;

    }

    normalized[questionId] =

      answer;

  }

  return normalized;

}

function normalizeResponse(

  response: LearnerResponse,

  exercise: Exercise

): NormalizedResponse {

  return {

    sessionId:

      response.sessionId,

    exerciseId:

      exercise.id,

    type:

      response.type,

    rawValue:

      response.value,

    value:

  isStructuredComprehensionExercise(exercise)

    ? normalizeReadingValue(

        response.value

      )

    : normalizeValue(

        response.type,

        response.value

      ),

    processing: {

      type:

        response.type,

      processors:

        getProcessingPipeline(

          response.type,

          exercise

        ),

    },

    submittedAt:

      response.submittedAt,

    attempt:

      response.attempt ?? 1,

  };

}

/* ============================================================

 * NORMALIZE VALUE

 * ============================================================

 */

function normalizeValue(

  type: ResponseType,

  value: unknown

): unknown {

  switch (type) {

    case "text":

      if (

        typeof value !== "string"

      ) {

        return value;

      }

      return normalizeText(

        value

      );

    case "choice":

      if (

        typeof value !== "string"

      ) {

        return value;

      }

      return value.trim();

    case "multi-select":

      if (

        !Array.isArray(value)

      ) {

        return value;

      }

      return value

        .filter(

          (

            item

          ): item is string =>

            typeof item === "string"

        )

        .map(

          item =>

            item.trim()

        );

    case "true-false":

      return value;

    case "voice":

      /*

       * Do not transform audio references.

       *

       * The media processor owns the actual file.

       */

      return value;

    case "image":

      /*

       * Do not transform image references.

       *

       * Vision/OCR owns the actual file.

       */

      return value;

    case "none":

      return null;

  }

}

/* ============================================================

 * TEXT NORMALIZATION

 * ============================================================

 */

function normalizeText(

  text: string

): string {

  return text

    /*

     * Normalize Unicode.

     */

    .normalize("NFC")

    /*

     * Normalize whitespace.

     */

    .replace(

      /\s+/g,

      " "

    )

    /*

     * Remove accidental leading/trailing spaces.

     */

    .trim();

}

/* ============================================================

 * PROCESSING PIPELINE

 * ============================================================

 */

function getProcessingPipeline(

  type: ResponseType,

  exercise: Exercise

): ResponseProcessing["processors"] {

  const base =

    RESPONSE_PROCESSING[type];

  /*

   * Exercise-specific processing can later extend this.

   */

  if (

    type === "voice" &&

    exercise.response?.voice

  ) {

    return [

      ...base,

    ];

  }

  if (

    type === "image" &&

    exercise.response?.image

  ) {

    return [

      ...base,

    ];

  }

  return [

    ...base,

  ];

}

/* ============================================================

 * ASSESSMENT SIGNALS

 * ============================================================

 */

function getAssessmentSignals(

  exercise: Exercise

): DiagnosticSignal[] {

  return (

    exercise.assessment?.signals ??

    []

  );

}

/* ============================================================

 * TEXT VALIDATION

 * ============================================================

 */

function validateTextResponse(

  value: unknown

): void {

  if (

    typeof value !== "string"

  ) {

    throw new Error(

      "Text response must be a string."

    );

  }

  if (

    value.trim().length === 0

  ) {

    throw new Error(

      "Text response cannot be empty."

    );

  }

}

/* ============================================================

 * CHOICE VALIDATION

 * ============================================================

 */

function validateChoiceResponse(

  value: unknown

): void {

  if (

    typeof value !== "string"

  ) {

    throw new Error(

      "Choice response must be a string."

    );

  }

  if (

    value.trim().length === 0

  ) {

    throw new Error(

      "Choice response cannot be empty."

    );

  }

}

/* ============================================================

 * MULTI-SELECT VALIDATION

 * ============================================================

 */

function validateMultiSelectResponse(

  value: unknown

): void {

  if (

    !Array.isArray(value)

  ) {

    throw new Error(

      "Multi-select response must be an array."

    );

  }

  for (

    const item of value

  ) {

    if (

      typeof item !== "string"

    ) {

      throw new Error(

        "Every multi-select value must be a string."

      );

    }

  }

}

/* ============================================================

 * BOOLEAN VALIDATION

 * ============================================================

 */

function validateBooleanResponse(

  value: unknown

): void {

  if (

    typeof value !== "boolean"

  ) {

    throw new Error(

      "True/false response must be boolean."

    );

  }

}

/* ============================================================

 * MEDIA VALIDATION

 * ============================================================

 *

 * At this stage we only validate that a media reference

 * exists.

 *

 * Actual file validation belongs to the media layer.

 */

function validateMediaReference(

  value: unknown,

  type: "voice" | "image"

): void {

  if (

    typeof value !== "string" &&

    !isRecord(value)

  ) {

    throw new Error(

      `${type} response must contain a media reference.`

    );

  }

}

/* ============================================================

 * EMPTY RESPONSE

 * ============================================================

 */

function isEmptyResponse(

  value: unknown

): boolean {

  if (

    value === null ||

    value === undefined

  ) {

    return true;

  }

  if (

    typeof value === "string"

  ) {

    return value.trim().length === 0;

  }

  if (

    Array.isArray(value)

  ) {

    return value.length === 0;

  }

  return false;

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

  if (

    typeof curriculum !== "object" ||

    curriculum === null

  ) {

    throw new Error(

      "Invalid curriculum structure."

    );

  }

  const data =

    curriculum as Record<

      string,

      unknown

    >;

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

    blockData as Record<

      string,

      unknown

    >;

  /*

   * ----------------------------------------------------------

   * MESSAGE BLOCK

   * ----------------------------------------------------------

   *

   * Example:

   *

   * welcome: {

   *   type: "message",

   *   message: "..."

   * }

   *

   * Runtime position:

   *

   *   welcome / message

   *

   * ----------------------------------------------------------

   */

  if (

    step === "message" &&

    typeof blockObject.message ===

      "string"

  ) {

    return blockObject;

  }

  /*

   * ----------------------------------------------------------

   * ATOMIC EXERCISE BLOCK

   * ----------------------------------------------------------

   *

   * Example:

   *

   * warmup: {

   *   type: "practice",

   *   title: "...",

   *   questions: [...]

   * }

   *

   * Runtime position:

   *

   *   warmup / exercise

   *

   * The block itself is the exercise.

   * There is no blockObject.exercise property.

   * ----------------------------------------------------------

   */

  if (

    step === "exercise"

  ) {

    return blockObject;

  }

  /*

   * ----------------------------------------------------------

   * NESTED STEP BLOCK

   * ----------------------------------------------------------

   *

   * Keep support for curriculum structures that genuinely

   * contain nested steps.

   * ----------------------------------------------------------

   */

  if (

    step in blockObject

  ) {

    return blockObject[step];

  }

  throw new Error(

    `Step "${step}" not found in "${block}".`

  );

}

/* ============================================================

 * EXTRACT EXERCISE

 * ============================================================

 */

function extractExercise(

  content: unknown,

  block: string

): Exercise | undefined {

  if (

    typeof content !== "object" ||

    content === null

  ) {

    return undefined;

  }

  const data =

    content as Record<

      string,

      unknown

    >;

  // Support curriculum blocks that wrap the learner

  // exercise inside an `exercise` property.

  const nestedExercise = data.exercise;

  if (

    typeof nestedExercise === "object" &&

    nestedExercise !== null

  ) {

    const nestedData =

      nestedExercise as Record<string, unknown>;

    if (

      typeof nestedData.id === "string" &&

      typeof nestedData.type === "string" &&

      nestedData.type !== "message" &&

      nestedData.type !== "instruction"

    ) {

      return nestedData as unknown as Exercise;

    }

  }

  /*

   * ----------------------------------------------------------

   * FORMAL EXERCISE

   * ----------------------------------------------------------

   */

  if (

    typeof data.id === "string" &&

    typeof data.type === "string"

  ) {

    if (

      data.type === "message" ||

      data.type === "instruction"

    ) {

      return undefined;

    }

    return data as Exercise;

  }

  /*

   * ----------------------------------------------------------

   * ATOMIC CURRICULUM EXERCISE

   * ----------------------------------------------------------

   *

   * The curriculum block itself is the exercise.

   *

   * Example:

   *

   * warmup: {

   *   type: "practice",

   *   ...

   * }

   */

  if (

    typeof data.type === "string" &&

    data.type !== "message" &&

    data.type !== "teaching" &&

    data.type !== "instruction"

  ) {

    return {

      id: block,

      type: "instruction",

      title:

        typeof data.title === "string"

          ? data.title

          : block,

      content,

      response: {

        type:

          typeof data.responseType === "string"

            ? data.responseType

            : "text",

        required: true,

      },

    } as Exercise;

  }

  return undefined;

}

export async function getExerciseForSession(
  sessionId: string
): Promise<Exercise> {
  const session = await prisma.learningSession.findUnique({
    where: { id: sessionId },
  });

  if (!session) {
    throw new Error("Learning session not found.");
  }

  const resolved = resolveCurriculum(
    session.level ?? "",
    session.day
  );

  const currentBlock = session.currentBlock ?? "welcome";
  const currentStep = session.currentStep ?? "message";

  const content = filterLessonContent(
    getBlockContent(
      resolved.curriculum,
      currentBlock,
      currentStep
    ),
    readSelections(session.runtimeState)
  );

  const exercise = extractExercise(content, currentBlock);

  if (!exercise) {
    throw new Error(
      `No exercise found at ${currentBlock}/${currentStep}.`
    );
  }

  return exercise;
}

/* ============================================================

 * PERSIST ATTEMPT

 * ============================================================

 *

 * IMPORTANT

 *

 * This is intentionally isolated because your Prisma

 * ExerciseAttempt model may still evolve.

 *

 * Once that model is finalized, this function becomes the

 * single place that maps the domain response into Prisma.

 */

async function persistAttempt(
  sessionId: string,
  exercise: Exercise,
  normalized: NormalizedResponse
): Promise<{
  attemptId: string;
  attemptNumber: number;
}> {
  const session = await prisma.learningSession.findUnique({
    where: {
      id: sessionId,
    },
    select: {
      id: true,
      learnerId: true,
    },
  });

  if (!session) {
    throw new Error("Learning session not found.");
  }

  // Ignore any attempt number supplied by the client.
  // This count-based approach is server-authoritative, but is not
  // concurrency-safe until an idempotency/uniqueness mechanism is added.
  const previousAttempts = await prisma.exerciseAttempt.count({
    where: {
      sessionId: session.id,
      exerciseId: exercise.id,
    },
  });

  const attemptNumber = previousAttempts + 1;

  const answer = {
    type: normalized.type,
    value: normalized.value,
    rawValue: normalized.rawValue,
    submittedAt: normalized.submittedAt,
    attempt: attemptNumber,
  } as Prisma.InputJsonObject;

  const attempt = await prisma.exerciseAttempt.create({
    data: {
      learnerId: session.learnerId,
      sessionId: session.id,
      exerciseId: exercise.id,
      answer,
      status: "SUBMITTED",
      submittedAt: new Date(normalized.submittedAt),
    },
    select: {
      id: true,
    },
  });

  return {
    attemptId: attempt.id,
    attemptNumber,
  };
}

/* ============================================================

 * PROCESS TEXT RESPONSE

 * ============================================================

 *

 * Convenience function for typed text answers.

 *

 * Useful for:

 *

 *   - grammar

 *   - vocabulary

 *   - reading comprehension

 *   - paraphrasing

 *   - rewriting

 *   - writing

 */

export async function processTextResponse(

  response: LearnerResponse

): Promise<ResponseEngineResult> {

  if (

    response.type !== "text"

  ) {

    throw new Error(

      "processTextResponse requires a text response."

    );

  }

  return processResponse(

    response

  );

}

/* ============================================================

 * PROCESS VOICE RESPONSE

 * ============================================================

 *

 * Convenience boundary for voice-note processing.

 *

 * IMPORTANT:

 *

 * This function does NOT transcribe the audio itself.

 *

 * The future media/AI provider will consume the processing

 * instructions generated here.

 */

export async function processVoiceResponse(

  response: LearnerResponse

): Promise<ResponseEngineResult> {

  if (

    response.type !== "voice"

  ) {

    throw new Error(

      "processVoiceResponse requires a voice response."

    );

  }

  return processResponse(

    response

  );

}

/* ============================================================

 * PROCESS IMAGE RESPONSE

 * ============================================================

 *

 * Convenience boundary for photographed/screenshot answers.

 *

 * The image itself is NOT interpreted here.

 *

 * The response processor / vision service will later perform:

 *

 *   image quality

 *       ↓

 *   text extraction

 *       ↓

 *   normalization

 *       ↓

 *   language assessment

 */

export async function processImageResponse(

  response: LearnerResponse

): Promise<ResponseEngineResult> {

  if (

    response.type !== "image"

  ) {

    throw new Error(

      "processImageResponse requires an image response."

    );

  }

  return processResponse(

    response

  );

}

/* ============================================================

 * PROCESS CHOICE RESPONSE

 * ============================================================

 */

export async function processChoiceResponse(

  response: LearnerResponse

): Promise<ResponseEngineResult> {

  if (

    response.type !== "choice" &&

    response.type !== "multi-select" &&

    response.type !== "true-false"

  ) {

    throw new Error(

      "processChoiceResponse requires a choice response."

    );

  }

  return processResponse(

    response

  );

}

/* ============================================================

 * HELPERS

 * ============================================================

 */

function isRecord(

  value: unknown

): value is Record<

  string,

  unknown

> {

  return (

    typeof value === "object" &&

    value !== null &&

    !Array.isArray(value)

  );

}
