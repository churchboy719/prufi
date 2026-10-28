/**
 * PRÜFI — EXERCISE CONTRACT
 *
 * This file defines the common language between:
 *
 *   curriculum
 *        ↓
 *   runtime
 *        ↓
 *   learner response
 *        ↓
 *   response processing
 *        ↓
 *   assessment
 *        ↓
 *   learner state
 *        ↓
 *   progression
 *
 * It contains NO Prisma types.
 * It contains NO database logic.
 * It contains NO lesson content.
 *
 * Lesson content belongs in:
 *
 *   curriculum/b2/day-01.ts
 *   curriculum/b2/day-02.ts
 *   ...
 *
 *
 * PRODUCT PRINCIPLE
 *
 * PRÜFI and FLIESI share the same underlying learner-state
 * architecture but use different learning experiences.
 *
 * PRÜFI:
 *   structured
 *   goal-oriented
 *   exam-focused
 *   progression-driven
 *
 * FLIESI:
 *   conversational
 *   fluency-oriented
 *   spontaneous
 *   confidence-building
 */


/* ============================================================
 * LEARNING TRACK
 * ============================================================
 */

export type LearningTrack =
  | "PRUFI"
  | "FLIESI";


/* ============================================================
 * EXERCISE TYPE
 * ============================================================
 *
 * What kind of interaction is being presented?
 */

export type ExerciseType =

  // Content / guidance
  | "message"
  | "instruction"

  // Recognition / comprehension
  | "choice"
  | "multi-select"
  | "true-false"
  | "short-answer"

  // Receptive skills
  | "reading"
  | "listening"

  // Productive skills
  | "writing"
  | "speaking"

  // Interaction
  | "dialogue"
  | "conversation"

  // Language systems
  | "grammar"
  | "vocabulary"
  | "paraphrase"
  | "rewrite"

  // Adaptive
  | "adaptive";


/* ============================================================
 * RESPONSE TYPE
 * ============================================================
 *
 * What can the learner actually send back?
 */

export type ResponseType =

  // No learner response
  | "none"

  // UI responses
  | "choice"
  | "multi-select"
  | "true-false"

  // Written response
  | "text"

  // Spoken response
  | "voice"

  // Image / photographed writing
  | "image";


/* ============================================================
 * CONTENT TYPE
 * ============================================================
 *
 * What does the learner receive?
 */

export type ContentType =
  | "text"
  | "audio"
  | "image"
  | "video"
  | "mixed";


/* ============================================================
 * DIFFICULTY
 * ============================================================
 */

export type ExerciseDifficulty =
  | "scaffolded"
  | "standard"
  | "challenging";


/* ============================================================
 * LEARNING SKILL
 * ============================================================
 */

export type LearningSkill =

  // Core skills
  | "lesen"
  | "hören"
  | "schreiben"
  | "sprechen"

  // Language systems
  | "grammatik"
  | "wortschatz"

  // Communication
  | "comprehension"
  | "argumentation"
  | "cohesion"
  | "fluency"
  | "pronunciation"
  | "spontaneity"
  | "interaction"

  // Exam-related
  | "task_completion"
  | "presentation"
  | "transfer";


/* ============================================================
 * DIAGNOSTIC SIGNAL
 * ============================================================
 *
 * Evidence that an exercise can generate about the learner.
 */

export type DiagnosticSignal =

  // Grammar
  | "grammar_accuracy"
  | "grammar_control"
  | "connector_control"

  // Vocabulary
  | "lexical_range"
  | "lexical_accuracy"
  | "lexical_comprehension"

  // Reading
  | "reading_comprehension"
  | "reading_detail"
  | "reading_inference"

  // Listening
  | "listening_comprehension"
  | "listening_detail"
  | "listening_inference"

  // Writing
  | "written_production"
  | "written_fluency"
  | "text_structure"

  // Speaking
  | "spoken_fluency"
  | "speech_rate"
  | "pausing"
  | "pronunciation"
  | "self_correction"

  // Communication
  | "argumentation"
  | "cohesion"
  | "spontaneity"
  | "interaction"

  // General
  | "task_completion"
  | "transfer"
  | "confidence";


/* ============================================================
 * PERFORMANCE LEVEL
 * ============================================================
 */

export type PerformanceLevel =
  | "weak"
  | "developing"
  | "secure"
  | "strong";


/* ============================================================
 * ADAPTIVE REQUIREMENT
 * ============================================================
 */

export type AdaptiveRequirement = {

  /**
   * Learner-state signal.
   *
   * Example:
   *
   * "connector_control"
   */

  signal: DiagnosticSignal;

  /**
   * Exercise is preferred when the learner is at this level.
   */

  when:
    | "weak"
    | "developing"
    | "secure"
    | "strong";

  /**
   * Optional amount of previous evidence required.
   */

  minimumEvidence?: number;
};


/* ============================================================
 * ADAPTIVE CONFIGURATION
 * ============================================================
 */

export type AdaptiveConfig = {

  /**
   * Whether adaptive behaviour is enabled.
   */

  enabled: boolean;

  /**
   * Learner-state signals this exercise can target.
   */

  targets?: DiagnosticSignal[];

  /**
   * When this exercise should be preferred.
   */

  preferredWhen?: AdaptiveRequirement[];

  /**
   * When this exercise should generally be avoided.
   */

  avoidWhen?: AdaptiveRequirement[];

  /**
   * Whether progression may insert this dynamically.
   */

  dynamic?: boolean;
};


/* ============================================================
 * AUDIO CONFIGURATION
 * ============================================================
 *
 * Used for:
 *
 *   - listening exercises
 *   - dialogues
 *   - mini lectures
 *   - conversational audio
 *   - TTS-generated content
 */

export type AudioConfig = {

  /**
   * Audio source.
   *
   * This may eventually be:
   *
   *   - generated audio ID
   *   - storage URL
   *   - media asset reference
   */

  source: string;

  /**
   * Original script used to create the audio.
   */

  script?: string;

  playback?: {

    allowPlay?: boolean;

    allowPause?: boolean;

    allowReplay?: boolean;

    maxReplays?: number;

    /**
     * Whether transcript becomes available after the
     * listening activity is completed.
     */

    showTranscriptAfterCompletion?: boolean;
  };
};


/* ============================================================
 * IMAGE INPUT CONFIGURATION
 * ============================================================
 *
 * Used when the learner submits:
 *
 *   - handwritten writing
 *   - photographed writing
 *   - screenshots
 *   - image-based answers
 */

export type ImageInputConfig = {

  enabled: boolean;

  acceptedFormats?: (
    | "jpg"
    | "jpeg"
    | "png"
    | "webp"
  )[];

  maxImages?: number;

  processing: (

    | "quality_check"
    | "vision"
    | "text_extraction"
    | "text_normalization"
    | "language_assessment"

  )[];

  /**
   * Image quality must not automatically become a
   * language score.
   */

  evaluateLanguageOnly?: boolean;
};


/* ============================================================
 * VOICE INPUT CONFIGURATION
 * ============================================================
 *
 * Used for:
 *
 *   - speaking
 *   - voice-note answers
 *   - conversations
 *   - pronunciation
 *   - fluency assessment
 */

export type VoiceInputConfig = {

  enabled: boolean;

  minDurationSeconds?: number;

  maxDurationSeconds?: number;

  processing: (

    | "quality_check"
    | "speech_to_text"
    | "language_analysis"
    | "fluency_analysis"
    | "pronunciation_analysis"

  )[];

  /**
   * Learner can listen to their recording before submitting.
   */

  allowPreview?: boolean;

  /**
   * Learner can record again.
   */

  allowRetry?: boolean;

  maxAttempts?: number;
};


/* ============================================================
 * EXERCISE RESPONSE CONTRACT
 * ============================================================
 */

export type ExerciseResponseContract = {

  type: ResponseType;

  required: boolean;

  text?: {

    minCharacters?: number;

    maxCharacters?: number;

    minWords?: number;

    maxWords?: number;
  };

  voice?: VoiceInputConfig;

  image?: ImageInputConfig;
};


/* ============================================================
 * EXERCISE ASSESSMENT CONTRACT
 * ============================================================
 */

export type ExerciseAssessment = {

  /**
   * What learner abilities can this exercise provide evidence
   * about?
   */

  signals: DiagnosticSignal[];

  /**
   * Whether the exercise has a formal score.
   */

  scored?: boolean;

  /**
   * Maximum score where applicable.
   */

  maxScore?: number;

  /**
   * Whether evidence should influence learner state.
   */

  contributesToLearnerState?: boolean;
};


/* ============================================================
 * FEEDBACK CONFIGURATION
 * ============================================================
 */

export type ExerciseFeedbackConfig = {

  enabled: boolean;

  style?:
    | "minimal"
    | "focused"
    | "detailed";

  allowRetry?: boolean;

  /**
   * Prevent overwhelming the learner with corrections.
   */

  maxCorrections?: number;
};


/* ============================================================
 * EXERCISE TRANSITION
 * ============================================================
 *
 * The assessment/progression layer can use these to decide
 * what happens after an exercise.
 */

export type ExerciseTransition = {

  on:
    | "complete"
    | "correct"
    | "incorrect"
    | "strong"
    | "weak"
    | "retry";

  action:
    | "continue"
    | "retry"
    | "remediate"
    | "increase_challenge"
    | "decrease_challenge"
    | "complete_block"
    | "end_session";

  target?: string;
};


/* ============================================================
 * EXERCISE
 * ============================================================
 *
 * CENTRAL EXERCISE CONTRACT
 */

export type Exercise = {

  /**
   * Stable identifier.
   */

  id: string;

  /**
   * Exercise category.
   */

  type: ExerciseType;

  /**
   * Primary learning track.
   */

  track?: LearningTrack;

  /**
   * Human-readable title.
   */

  title?: string;

  /**
   * Learner-facing instruction.
   */

  instruction?: string;

  /**
   * Actual learner-facing content.
   */

  content?: unknown;

  /**
   * Media/content presented to learner.
   */

  contentType?: ContentType;

  /**
   * Base difficulty before adaptation.
   */

  difficulty?: ExerciseDifficulty;

  /**
   * Expected response.
   */

  response?: ExerciseResponseContract;

  /**
   * What the exercise measures.
   */

  assessment?: ExerciseAssessment;

  /**
   * Feedback behaviour.
   */

  feedback?: ExerciseFeedbackConfig;

  /**
   * Adaptive behaviour.
   */

  adaptive?: AdaptiveConfig;

  /**
   * Possible result-driven transitions.
   */

  transitions?: ExerciseTransition[];
};


/* ============================================================
 * RUNTIME CONTENT
 * ============================================================
 *
 * IMPORTANT
 *
 * Not everything inside a curriculum is an exercise.
 *
 * A welcome message or instruction should not increment
 * currentExerciseIndex.
 */

export type RuntimeContent =

  | {

      kind: "message";

      content: unknown;

      /**
       * Usually false.
       *
       * The client normally controls when the learner
       * continues.
       */

      autoAdvance?: boolean;
    }

  | {

      kind: "instruction";

      content: unknown;

      autoAdvance?: boolean;
    }

  | {

      kind: "exercise";

      exercise: Exercise;
    }

  | {

      kind: "completion";

      completion: SessionCompletion;
    };


/* ============================================================
 * LEARNER RESPONSE
 * ============================================================
 */

export type LearnerResponse = {

  /**
   * Learning session.
   */

  sessionId: string;

  /**
   * Exercise being answered.
   */

  exerciseId: string;

  /**
   * Response modality.
   */

  type: ResponseType;

  /**
   * Actual learner response.
   *
   * Examples:
   *
   * text:
   *   "Ich denke, dass..."
   *
   * choice:
   *   "option-2"
   *
   * image:
   *   uploaded file reference
   *
   * voice:
   *   uploaded audio reference
   */

  value: unknown;

  /**
   * Submission timestamp.
   */

  submittedAt: string;

  /**
   * Attempt number.
   */

  attempt?: number;
};


/* ============================================================
 * RESPONSE PROCESSING
 * ============================================================
 *
 * Defines what the response-processing layer needs to do.
 */

export type ResponseProcessor =
  | "choice_validation"
  | "text_normalization"
  | "quality_check"
  | "speech_to_text"
  | "speech_analysis"
  | "fluency_analysis"
  | "pronunciation_analysis"
  | "image_quality_check"
  | "vision_text_extraction"
  | "language_analysis";


export type ResponseProcessing = {
  type: ResponseType;

  processors: ResponseProcessor[];
};


/* ============================================================
 * EXERCISE RESULT
 * ============================================================
 *
 * Produced after response processing + assessment.
 */

export type ExerciseResult = {

  exerciseId: string;

  responseType: ResponseType;

  /**
   * Did the learner complete the task?
   */

  completed: boolean;

  /**
   * Objective correctness where applicable.
   */

  correct?: boolean;

  /**
   * Numeric score where appropriate.
   */

  score?: number;

  /**
   * Evidence generated from the response.
   */

  evidence: ExerciseEvidence[];

  /**
   * Processed response.
   *
   * Voice:
   *   transcript
   *
   * Image:
   *   extractedText
   */

  processed?: {

    transcript?: string;

    extractedText?: string;
  };

  /**
   * Learner-facing feedback.
   */

  feedback?: string;

    /**
   * Whether the response was successfully evaluated.
   */
  assessmentStatus?:
    | "assessed"
    | "pending"
    | "unavailable"
    | "invalid";

  /**
   * Which assessment method produced the result.
   */
  assessmentMethod?:
    | "deterministic"
    | "ai";

  /**
   * Recommended next runtime action.
   */

  nextAction:
    | "continue"
    | "retry"
    | "remediate"
    | "increase_challenge"
    | "decrease_challenge"
    | "complete_block";
};


/* ============================================================
 * EXERCISE EVIDENCE
 * ============================================================
 */

export type ExerciseEvidence = {

  /**
   * Learner ability being observed.
   */

  signal: DiagnosticSignal;

  /**
   * Current observed performance.
   */

  performance: PerformanceLevel;

  /**
   * Confidence in the observation.
   *
   * This is NOT the learner's CEFR score.
   */

  confidence?: number;

  /**
   * Internal explanation.
   */

  note?: string;
};


/* ============================================================
 * SESSION COMPLETION CHOICES
 * ============================================================
 *
 * IMPORTANT:
 *
 * At the end of a PRÜFI day the learner chooses:
 *
 *   → Continue to the next PRÜFI day
 *
 * OR
 *
 *   → Practise with FLIESI
 *
 * The PRÜFI position is preserved.
 */


/* ------------------------------------------------------------
 * Continue PRÜFI
 * ------------------------------------------------------------
 */

export type ContinuePrufiChoice = {

  type: "continue_prufi";

  target:
    | "next_day"
    | string;
};


/* ------------------------------------------------------------
 * Practice FLIESI
 * ------------------------------------------------------------
 */

export type PracticeFliesiChoice = {

  type: "practice_fliesi";

  returnTo:
    | "next_day"
    | string;
};


export type SessionCompletionChoice =
  | ContinuePrufiChoice
  | PracticeFliesiChoice;


/* ============================================================
 * SESSION COMPLETION
 * ============================================================
 */

export type SessionCompletion = {

  enabled: boolean;

  message: string;

  choices: SessionCompletionChoice[];
};


/* ============================================================
 * RUNTIME EXERCISE STATE
 * ============================================================
 */

export type RuntimeExerciseState = {

  exerciseId: string;

  status:
    | "READY"
    | "WAITING_FOR_RESPONSE"
    | "PROCESSING_RESPONSE"
    | "ASSESSING"
    | "FEEDBACK"
    | "COMPLETED";

  attempt: number;

  responseType: ResponseType;
};


/* ============================================================
 * SPECIALIZED EXERCISE TYPES
 * ============================================================
 */

export type TextExercise =
  Exercise & {

    type:
      | "short-answer"
      | "writing"
      | "paraphrase"
      | "rewrite";

    response:
      ExerciseResponseContract & {

        type: "text";
      };
  };


export type VoiceExercise =
  Exercise & {

    type:
      | "speaking"
      | "conversation"
      | "dialogue";

    response:
      ExerciseResponseContract & {

        type: "voice";

        voice:
          VoiceInputConfig;
      };
  };


export type ImageExercise =
  Exercise & {

    type:
      "writing";

    response:
      ExerciseResponseContract & {

        type: "image";

        image:
          ImageInputConfig;
      };
  };


/* ============================================================
 * TYPE GUARDS
 * ============================================================
 */

export function isVoiceResponse(
  response: LearnerResponse
): boolean {

  return response.type === "voice";
}


export function isImageResponse(
  response: LearnerResponse
): boolean {

  return response.type === "image";
}


export function isTextResponse(
  response: LearnerResponse
): boolean {

  return response.type === "text";
}


/* ============================================================
 * EXERCISE TYPE GUARDS
 * ============================================================
 */

export function isExercise(
  content: RuntimeContent
): content is {
  kind: "exercise";
  exercise: Exercise;
} {

  return content.kind === "exercise";
}


export function isMessage(
  content: RuntimeContent
): content is {
  kind: "message";
  content: unknown;
} {

  return content.kind === "message";
}


export function isInstruction(
  content: RuntimeContent
): content is {
  kind: "instruction";
  content: unknown;
} {

  return content.kind === "instruction";
}


export function isCompletion(
  content: RuntimeContent
): content is {
  kind: "completion";
  completion: SessionCompletion;
} {

  return content.kind === "completion";
}

/**
 * Reading and listening tasks that collect one answer per question.
 * The response value is an object keyed by question id.
 */
export function isStructuredComprehensionExercise(
  exercise: { type?: string | null }
): boolean {
  return (
    exercise.type === "reading" ||
    exercise.type === "listening"
  );
}

