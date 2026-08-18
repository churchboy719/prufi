"use client";

import { useMemo, useState } from "react";

export type ExerciseType =
  | "multiple-choice"
  | "single-choice"
  | "text"
  | "writing"
  | "speaking"
  | "audio"
  | "matching"
  | "ordering";

export interface ExerciseOption {
  id: string;
  label: string;
  explanation?: string;
}

export interface ExerciseData {
  id: string;
  type: ExerciseType;

  title?: string;
  instruction: string;

  /**
   * Optional supporting content.
   *
   * Example:
   * - reading passage
   * - sentence
   * - vocabulary item
   * - listening transcript
   */
  content?: string;

  options?: ExerciseOption[];

  placeholder?: string;

  /**
   * Number of words expected for writing tasks.
   */
  minWords?: number;

  maxWords?: number;

  /**
   * Optional time target in seconds.
   */
  timeLimit?: number;

  /**
   * Used later by the session engine.
   */
  metadata?: Record<string, unknown>;
}

export interface ExerciseResponse {
  exerciseId: string;

  type: ExerciseType;

  value:
    | string
    | string[]
    | null;

  submittedAt: string;
}

interface ExercisePageProps {
  exercise: ExerciseData;

  /**
   * Called when the learner submits an answer.
   *
   * The parent session engine decides what happens next.
   */
  onSubmit?: (
    response: ExerciseResponse
  ) => void;

  /**
   * Optional callback for requesting another attempt.
   */
  onRetry?: () => void;

  /**
   * Whether the exercise is currently being evaluated.
   */
  isSubmitting?: boolean;

  /**
   * Optional feedback returned by the session engine.
   */
  feedback?: {
    correct?: boolean;

    message?: string;

    explanation?: string;

    correctAnswer?: string;

    suggestions?: string[];
  };
}


/* ============================================================
 * HELPERS
 * ============================================================
 */

function countWords(
  value: string
): number {
  return value
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .length;
}


/* ============================================================
 * EXERCISE PAGE
 * ============================================================
 */

export default function ExercisePage({
  exercise,
  onSubmit,
  onRetry,
  isSubmitting = false,
  feedback,
}: ExercisePageProps) {

  const [
    textValue,
    setTextValue,
  ] = useState("");

  const [
    selectedValues,
    setSelectedValues,
  ] = useState<string[]>([]);


  const wordCount = useMemo(
    () =>
      countWords(
        textValue
      ),
    [textValue]
  );


  const canSubmit = useMemo(() => {

    switch (exercise.type) {

      case "text":
      case "writing":
      case "speaking":
        return textValue.trim().length > 0;

      case "single-choice":
        return selectedValues.length === 1;

      case "multiple-choice":
        return selectedValues.length > 0;

      case "audio":
        return textValue.trim().length > 0;

      case "matching":
      case "ordering":
        return selectedValues.length > 0;

      default:
        return false;
    }

  }, [
    exercise.type,
    textValue,
    selectedValues,
  ]);


  function submit() {

    if (!canSubmit || isSubmitting) {
      return;
    }


    let value:
      | string
      | string[]
      | null = null;


    switch (exercise.type) {

      case "text":
      case "writing":
      case "speaking":
      case "audio":
        value = textValue;
        break;

      case "single-choice":
      case "multiple-choice":
      case "matching":
      case "ordering":
        value = selectedValues;
        break;

      default:
        value = null;
    }


    const response: ExerciseResponse = {

      exerciseId:
        exercise.id,

      type:
        exercise.type,

      value,

      submittedAt:
        new Date().toISOString(),
    };


    onSubmit?.(
      response
    );
  }


  function toggleOption(
    optionId: string
  ) {

    if (
      exercise.type ===
      "single-choice"
    ) {

      setSelectedValues([
        optionId,
      ]);

      return;
    }


    setSelectedValues(
      (current) =>
        current.includes(
          optionId
        )
          ? current.filter(
              (id) =>
                id !== optionId
            )
          : [
              ...current,
              optionId,
            ]
    );
  }


  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6">

      {/* ======================================================
          HEADER
          ======================================================
      */}

      <section className="mb-6">

        {exercise.title && (
          <h1 className="text-xl font-semibold">
            {exercise.title}
          </h1>
        )}

        <p className="mt-2 text-base leading-7">
          {exercise.instruction}
        </p>

      </section>


      {/* ======================================================
          SUPPORTING CONTENT
          ======================================================
      */}

      {exercise.content && (
        <section
          className="
            mb-6
            rounded-xl
            border
            p-4
            leading-7
          "
        >
          <p className="whitespace-pre-wrap">
            {exercise.content}
          </p>
        </section>
      )}


      {/* ======================================================
          EXERCISE
          ======================================================
      */}

      <section>

        {/* ----------------------------------------------------
            CHOICE EXERCISES
            ----------------------------------------------------
        */}

        {(
          exercise.type ===
            "single-choice" ||
          exercise.type ===
            "multiple-choice"
        ) && (

          <div className="space-y-3">

            {exercise.options?.map(
              (option) => {

                const selected =
                  selectedValues.includes(
                    option.id
                  );

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      toggleOption(
                        option.id
                      )
                    }
                    disabled={
                      isSubmitting
                    }
                    className={`
                      w-full
                      rounded-xl
                      border
                      px-4
                      py-3
                      text-left
                      transition
                      ${
                        selected
                          ? "border-current bg-[var(--viz-accent-bg)]"
                          : ""
                      }
                    `}
                  >

                    <span className="font-medium">
                      {option.label}
                    </span>

                  </button>
                );
              }
            )}

          </div>
        )}


        {/* ----------------------------------------------------
            TEXT / WRITING
            ----------------------------------------------------
        */}

        {(
          exercise.type ===
            "text" ||
          exercise.type ===
            "writing"
        ) && (

          <div>

            <label
              htmlFor={
                `exercise-${exercise.id}`
              }
              className="sr-only"
            >
              Deine Antwort
            </label>

            <textarea
              id={
                `exercise-${exercise.id}`
              }
              value={
                textValue
              }
              onChange={(event) =>
                setTextValue(
                  event.target.value
                )
              }
              placeholder={
                exercise.placeholder ??
                "Schreibe deine Antwort ..."
              }
              disabled={
                isSubmitting
              }
              rows={
                exercise.type ===
                "writing"
                  ? 10
                  : 5
              }
              className="
                w-full
                rounded-xl
                border
                px-4
                py-3
                text-base
                leading-7
              "
            />

            {exercise.type ===
              "writing" && (

              <div className="mt-2 flex justify-between text-sm">

                <span>
                  {wordCount} Wörter
                </span>

                {exercise.minWords && (
                  <span>
                    Ziel:
                    {" "}
                    {exercise.minWords}
                    {exercise.maxWords
                      ? `–${exercise.maxWords}`
                      : "+"}
                  </span>
                )}

              </div>
            )}

          </div>
        )}


        {/* ----------------------------------------------------
            SPEAKING
            ----------------------------------------------------
        */}

        {exercise.type ===
          "speaking" && (

          <div className="space-y-4">

            <div
              className="
                rounded-xl
                border
                p-5
                text-center
              "
            >

              <div className="mb-3 text-3xl">
                🎙️
              </div>

              <p className="font-medium">
                Sprich deine Antwort.
              </p>

              <p className="mt-1 text-sm">
                In der ersten Web-Version
                kannst du deine Antwort
                zunächst als Text eingeben.
              </p>

            </div>

            <textarea
              id={
                `speaking-${exercise.id}`
              }
              value={
                textValue
              }
              onChange={(event) =>
                setTextValue(
                  event.target.value
                )
              }
              placeholder={
                exercise.placeholder ??
                "Was würdest du sagen?"
              }
              disabled={
                isSubmitting
              }
              rows={7}
              className="
                w-full
                rounded-xl
                border
                px-4
                py-3
                text-base
                leading-7
              "
            />

          </div>
        )}


        {/* ----------------------------------------------------
            AUDIO
            ----------------------------------------------------
        */}

        {exercise.type ===
          "audio" && (

          <div className="space-y-4">

            <div
              className="
                rounded-xl
                border
                p-5
              "
            >

              <p className="font-medium">
                🎧 Hörübung
              </p>

              <p className="mt-1 text-sm">
                Die Audio-Wiedergabe wird
                später mit dem Audio-System
                verbunden.
              </p>

            </div>

            <textarea
              value={
                textValue
              }
              onChange={(event) =>
                setTextValue(
                  event.target.value
                )
              }
              placeholder={
                exercise.placeholder ??
                "Schreibe deine Antwort ..."
              }
              disabled={
                isSubmitting
              }
              rows={5}
              className="
                w-full
                rounded-xl
                border
                px-4
                py-3
                text-base
                leading-7
              "
            />

          </div>
        )}


        {/* ----------------------------------------------------
            MATCHING / ORDERING
            ----------------------------------------------------
        */}

        {(
          exercise.type ===
            "matching" ||
          exercise.type ===
            "ordering"
        ) && (

          <div className="space-y-3">

            {exercise.options?.map(
              (option) => {

                const selected =
                  selectedValues.includes(
                    option.id
                  );

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      toggleOption(
                        option.id
                      )
                    }
                    disabled={
                      isSubmitting
                    }
                    className={`
                      w-full
                      rounded-xl
                      border
                      px-4
                      py-3
                      text-left
                      ${
                        selected
                          ? "border-current bg-[var(--viz-accent-bg)]"
                          : ""
                      }
                    `}
                  >
                    {option.label}
                  </button>
                );
              }
            )}

          </div>
        )}

      </section>


      {/* ======================================================
          FEEDBACK
          ======================================================
      */}

      {feedback && (

        <section
          aria-live="polite"
          className="
            mt-6
            rounded-xl
            border
            p-4
          "
        >

          {feedback.correct !==
            undefined && (

            <p className="font-medium">
              {feedback.correct
                ? "✓ Sehr gut!"
                : "Noch einmal versuchen."}
            </p>
          )}

          {feedback.message && (
            <p className="mt-2 leading-7">
              {feedback.message}
            </p>
          )}

          {feedback.explanation && (
            <p className="mt-3 leading-7">
              {feedback.explanation}
            </p>
          )}

          {feedback.correctAnswer && (
            <p className="mt-3">
              <strong>
                Richtige Antwort:
              </strong>
              {" "}
              {feedback.correctAnswer}
            </p>
          )}

          {feedback.suggestions &&
            feedback.suggestions.length >
              0 && (

            <ul className="mt-3 list-disc pl-5">

              {feedback.suggestions.map(
                (
                  suggestion,
                  index
                ) => (
                  <li
                    key={index}
                  >
                    {suggestion}
                  </li>
                )
              )}

            </ul>
          )}

        </section>
      )}


      {/* ======================================================
          ACTION
          ======================================================
      */}

      <div className="mt-6 flex gap-3">

        {feedback &&
          onRetry && (

          <button
            type="button"
            onClick={
              onRetry
            }
            className="
              rounded-xl
              border
              px-5
              py-3
              font-medium
            "
          >
            Noch einmal
          </button>
        )}

        <button
          type="button"
          onClick={
            submit
          }
          disabled={
            !canSubmit ||
            isSubmitting
          }
          className="
            ml-auto
            rounded-xl
            bg-[var(--viz-accent)]
            px-5
            py-3
            font-medium
            text-[var(--viz-accent-text)]
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {isSubmitting
            ? "Wird geprüft ..."
            : "Antwort senden"}
        </button>

      </div>

    </main>
  );
}