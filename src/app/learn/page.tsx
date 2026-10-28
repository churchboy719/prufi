
"use client";

import { useEffect, useState } from "react";
import VoiceRecorder from "../../../component/learning/VoiceRecorder";
import ListeningPlayer from "../../../component/learning/ListeningPlayer";


type RuntimeData = {
  status?: string;
  state?: string;
  currentBlock?: string;
  currentStep?: string;
  currentExerciseId?: string;
  exerciseId?: string;
  currentContent?: unknown;
  content?: unknown;
  exercise?: unknown;
  [key: string]: unknown;
};

type SessionData = {
  id: string;
  level?: string;
  day?: number;
  currentBlock?: string;
  currentExerciseId?: string;
};

type AssessmentData = {
  completed?: boolean;
  correct?: boolean;
  score?: number;
  nextAction?: string;
  feedback?: string | string[];
  assessmentStatus?: "assessed" | "pending" | "unavailable" | "invalid";
  assessmentMethod?: "deterministic" | "ai";
};

type ApiResult = {
  success: boolean;
  error?: string;
  attemptId?: string;
  session?: SessionData;
  runtime?: RuntimeData;
  assessment?: AssessmentData | null;
};

function asRecord(
  value: unknown
): Record<string, unknown> | null {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value)
  ) {
    return null;
  }

  return value as Record<string, unknown>;
}

function getFeedbackItems(
  feedback: AssessmentData["feedback"]
): string[] {
  if (typeof feedback === "string") {
    return feedback.trim() ? [feedback] : [];
  }

  if (Array.isArray(feedback)) {
    return feedback.filter(
      (item): item is string =>
        typeof item === "string" && item.trim().length > 0
    );
  }

  return [];
}

function getPublicError(
  status: number,
  message?: string
): string {
  if (status >= 500) {
    return (
      "PRÜFI konnte deine Anfrage gerade nicht verarbeiten. " +
      "Bitte versuche es gleich erneut."
    );
  }

  if (status === 401) return "Bitte melde dich erneut an.";

  if (status === 403) {
    return "Du hast keinen Zugriff auf diese Lerneinheit.";
  }

  if (status === 404) {
    return "Die Lerneinheit wurde nicht gefunden.";
  }

  if (status === 409) {
    return (
      "Diese Lerneinheit ist nicht mehr aktiv. " +
      "Bitte lade die Seite neu."
    );
  }

  if (
    message &&
    [
      "Not authenticated.",
      "Session ID is required.",
      "Learning session not found.",
      "This learning session is no longer active.",
    ].includes(message)
  ) {
    return message;
  }

  return (
    "Deine Anfrage konnte nicht verarbeitet werden. " +
    "Bitte versuche es erneut."
  );
}

export default function LearnPage() {
  const [session, setSession] = useState<SessionData | null>(null);
  const [runtime, setRuntime] = useState<RuntimeData | null>(null);

  const [answer, setAnswer] = useState("");
  const [readingAnswers, setReadingAnswers] =
    useState<Record<string, string | string[]>>({});

  const [voiceRecording, setVoiceRecording] = useState<Blob | null>(null);
  const [voiceDuration, setVoiceDuration] = useState(0);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState<string[]>([]);
  const [isRetry, setIsRetry] = useState(false);

  const [savedAttemptId, setSavedAttemptId] = useState<string | null>(null);
const [assessmentUnavailable, setAssessmentUnavailable] = useState(false);


  useEffect(() => {
    let cancelled = false;

    async function startSession() {
      try {
        const response = await fetch("/api/learning/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = (await response.json()) as ApiResult;

        if (data.error === "Onboarding is required.") {
          window.location.href = "/onboarding";
          return;
        }

        if (!response.ok || !data.success) {
          throw new Error(
            getPublicError(response.status, data.error)
          );
        }

        if (!cancelled) {
          setSession(data.session ?? null);
          setRuntime(data.runtime ?? null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Die Lerneinheit konnte nicht geladen werden."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void startSession();

    return () => {
      cancelled = true;
    };
  }, []);

  const runtimeObject = asRecord(runtime);

  const content =
    asRecord(runtimeObject?.currentContent) ??
    asRecord(runtimeObject?.content) ??
    asRecord(runtimeObject?.exercise) ??
    runtimeObject;

  const exercise = asRecord(content?.exercise) ?? content;

  const contentType = String(
    content?.type ?? exercise?.type ?? ""
  );

  const title = String(
    content?.title ?? exercise?.title ?? "Deutsch lernen"
  );

  const instruction = String(
    content?.instruction ??
      content?.message ??
      exercise?.instruction ??
      "Bearbeite die aktuelle Aufgabe."
  );

  const currentBlock = String(
    runtimeObject?.block ??
      runtimeObject?.currentBlock ??
      session?.currentBlock ??
      "Aktuelle Einheit"
  );

  const endChoices = Array.isArray(content?.choices)
    ? content.choices.filter(
        (choice): choice is { type?: string } =>
          Boolean(choice) && typeof choice === "object"
      )
    : [];

  const isCompletion = endChoices.length > 0;

  const messageAudio = asRecord(content?.audio);
  const messageScript =
    typeof messageAudio?.script === "string"
      ? messageAudio.script
      : "";

  const isMessage =
    isCompletion ||
    contentType === "message" ||
    contentType === "instruction" ||
    contentType === "teaching";

  const exerciseId = String(
    exercise?.id ??
      runtimeObject?.currentExerciseId ??
      runtimeObject?.exerciseId ??
      session?.currentExerciseId ??
      ""
  );

  const responseConfig = asRecord(exercise?.response);
  const voiceConfig = asRecord(responseConfig?.voice);

  const responseType = String(responseConfig?.type ?? "text");
  const isReading = exercise?.type === "reading";
  const isListening = exercise?.type === "listening";
  const isStructured = isReading || isListening;
  const isVoice = responseType === "voice";

  const exerciseContent = asRecord(exercise?.content);

  const readingText =
    typeof exerciseContent?.text === "string"
      ? exerciseContent.text
      : "";

  const audioConfig = asRecord(exerciseContent?.audio);
  const listeningScript =
    typeof audioConfig?.script === "string"
      ? audioConfig.script
      : "";
  const playbackConfig = asRecord(audioConfig?.playback);
  const maxReplays = Number(playbackConfig?.maxReplays ?? 3);

  const readingQuestions = Array.isArray(
    exerciseContent?.questions
  )
    ? exerciseContent.questions
        .map(asRecord)
        .filter(
          (question): question is Record<string, unknown> =>
            question !== null && typeof question.id === "string"
        )
    : [];

  const allReadingQuestionsAnswered =
    readingQuestions.length > 0 &&
    readingQuestions.every((question) => {
      const value = readingAnswers[String(question.id)];

      if (question.type === "multi-select") {
        return Array.isArray(value) && value.length > 0;
      }

      return typeof value === "string" && value.trim().length > 0;
    });

 
  async function sendAction(
    action: "CONTINUE" | "SUBMIT_RESPONSE"
  ) {
    if (!session || submitting) return;

    if (action === "SUBMIT_RESPONSE" && !exerciseId) {
      setError(
        "Die aktuelle Aufgabe konnte nicht eindeutig erkannt werden. Bitte lade die Seite neu."
      );
      return;
    }

    if (
      action === "SUBMIT_RESPONSE" &&
      isVoice &&
      !voiceRecording
    ) {
      setError("Bitte nimm zuerst deine Antwort auf.");
      return;
    }

    setSubmitting(true);
    setError("");
    setFeedback([]);
    setIsRetry(false);

    try {
      const url = `/api/learning/session/${session.id}/respond`;

      let response: Response;

      if (action === "SUBMIT_RESPONSE" && isVoice) {
        const formData = new FormData();

        formData.append("action", "SUBMIT_RESPONSE");
        formData.append("exerciseId", exerciseId);
        formData.append("type", "voice");
        formData.append(
          "durationSeconds",
          String(voiceDuration)
        );
        formData.append(
          "audio",
          voiceRecording as Blob,
          `prufi-${Date.now()}.webm`
        );

        response = await fetch(url, {
          method: "POST",
          body: formData,
        });
      } else {
        const payload =
          action === "CONTINUE"
            ? { action }
            : {
                action,
                exerciseId,
                type: responseType,
                value: isStructured
                  ? readingAnswers
                  : answer.trim(),
                attempt: 1,
              };

        response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
      }

      const data = (await response.json()) as ApiResult;

      if (!response.ok || !data.success) {
        throw new Error(
          getPublicError(response.status, data.error)
        );
      }

      if (data.runtime) {
        setRuntime(data.runtime);
      }

      if (action === "CONTINUE") {
        setAnswer("");
        setReadingAnswers({});
        setVoiceRecording(null);
        setVoiceDuration(0);
        setFeedback([
          "Du kannst mit der nächsten Einheit fortfahren.",
        ]);
        return;
      }

      const assessment = data.assessment ?? null;

      const unavailable =
        assessment?.assessmentStatus === "unavailable";

      const pending =
        assessment?.assessmentStatus === "pending";

      const needsRetry =
        !unavailable &&
        !pending &&
        (
          assessment?.completed === false ||
          assessment?.nextAction === "retry"
        );

      setAssessmentUnavailable(unavailable);
      setSavedAttemptId(
        unavailable ? data.attemptId ?? null : null
      );
      setIsRetry(needsRetry);

      const assessmentFeedback = getFeedbackItems(
        assessment?.feedback
      );

      setFeedback(
        assessmentFeedback.length > 0
          ? assessmentFeedback
          : pending
            ? [
                "Deine Aufnahme wurde gespeichert. Die Sprachbewertung steht noch aus.",
              ]
            : unavailable
              ? [
                  "Deine Antwort wurde gespeichert, aber noch nicht bewertet. Du kannst die Bewertung erneut versuchen.",
                ]
              : needsRetry
                ? [
                    "Bitte lies die Aufgabe noch einmal und versuche es erneut.",
                  ]
                : ["Deine Antwort wurde ausgewertet."]
      );

      // Do not clear the recording while its assessment is pending.
      if (!unavailable && !pending && !needsRetry) {
        setAnswer("");
        setReadingAnswers({});
        setVoiceRecording(null);
        setVoiceDuration(0);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Deine Antwort konnte gerade nicht verarbeitet werden."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function choosePath(
    choice: "continue_prufi" | "practice_fliesi"
  ) {
    if (!session || submitting) return;

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        `/api/learning/session/${session.id}/respond`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "SELECT_PATH",
            choice,
          }),
        }
      );
      const data = (await response.json()) as ApiResult;

      if (!response.ok || !data.success) {
        throw new Error(getPublicError(response.status, data.error));
      }

      if (data.runtime) {
        setRuntime(data.runtime);
      }

      setFeedback([]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Die Auswahl konnte nicht gespeichert werden."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function retryAssessment() {
  if (!session || !savedAttemptId || submitting) return;

  setSubmitting(true);
  setError("");
  setFeedback([]);

  try {
    const response = await fetch(
      `/api/learning/session/${session.id}/respond`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "RETRY_ASSESSMENT",
          attemptId: savedAttemptId,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        getPublicError(response.status, data.error)
      );
    }

    if (data.runtime) {
      setRuntime(data.runtime);
    }

    const assessment = data.assessment ?? null;

    const unavailable =
      assessment?.assessmentStatus === "unavailable";

    setAssessmentUnavailable(unavailable);

    if (unavailable) {
      setFeedback(getFeedbackItems(assessment.feedback));
      return;
    }

   const needsRetry =
  assessment?.completed === false ||
  assessment?.nextAction === "retry";

setSavedAttemptId(null);
setIsRetry(needsRetry);
setFeedback(getFeedbackItems(assessment?.feedback));

if (!needsRetry) {
  setAnswer("");
  setReadingAnswers({});
}
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Die Bewertung konnte nicht erneut gestartet werden."
    );
  } finally {
    setSubmitting(false);
  }
}



  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <p className="text-slate-600">
          Deine Lernsession wird geladen …
        </p>
      </main>
    );
  }

  if (!session || (error && !runtime)) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <section className="w-full max-w-xl rounded-2xl border border-red-200 bg-white p-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Lernen momentan nicht möglich
          </h1>

          <p className="mt-3 text-red-700">
            {error || "Die Lerneinheit konnte nicht geladen werden."}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-lg bg-slate-900 px-5 py-3 font-medium text-white"
          >
            Erneut versuchen
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8">
          <a
            href="/"
            className="text-sm text-slate-500 hover:text-slate-900"
          >
            ← Zur Startseite
          </a>

          <p className="mt-6 text-sm font-medium text-slate-500">
            PRÜFI · {session.level ?? "Deutsch"} · Tag{" "}
            {session.day ?? 1}
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Deine Lerneinheit
          </h1>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm text-slate-500">
            Abschnitt: {currentBlock}
          </p>

          <h2 className="mt-3 text-2xl font-semibold text-slate-900">
            {title}
          </h2>

          <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-700">
            {instruction}
          </p>

          {isMessage && messageScript && (
            <ListeningPlayer
              key={currentBlock}
              script={messageScript}
              maxReplays={3}
            />
          )}

          {!isMessage && isStructured && (
            <div className="mt-6 space-y-6">
              {isListening && listeningScript && (
                <ListeningPlayer
                  key={exerciseId}
                  script={listeningScript}
                  maxReplays={Number.isFinite(maxReplays) ? maxReplays : 3}
                />
              )}

              {readingText && (
                <article className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="mb-3 font-semibold text-slate-900">
                    Lesetext
                  </h3>
                  <div className="whitespace-pre-wrap leading-8 text-slate-800">
                    {readingText}
                  </div>
                </article>
              )}

              {readingQuestions.map((question, index) => {
                const questionId = String(question.id);
                const questionType = String(question.type ?? "");
                const questionText = String(question.question ?? "");

                const options = Array.isArray(question.options)
                  ? question.options.filter(
                      (option): option is string =>
                        typeof option === "string"
                    )
                  : [];

                return (
                  <fieldset
                    key={questionId}
                    className="mb-6"
                    disabled={submitting}
                  >
                    <legend className="mb-3 font-semibold text-slate-900">
                      {index + 1}. {questionText}
                    </legend>

                    {questionType === "multi-select" ? (
                      <div className="space-y-3">
                        {options.map((option) => {
                          const selectedValues = readingAnswers[questionId];
                          const selected =
                            Array.isArray(selectedValues) &&
                            selectedValues.includes(option);

                          return (
                            <label
                              key={option}
                              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                                selected
                                  ? "border-slate-900 bg-slate-50"
                                  : "border-slate-200 bg-white hover:bg-slate-50"
                              }`}
                            >
                              <input
                                type="checkbox"
                                value={option}
                                checked={selected}
                                onChange={() =>
                                  setReadingAnswers((previous) => {
                                    const existing = previous[questionId];
                                    const current = Array.isArray(existing)
                                      ? existing
                                      : [];

                                    const next = current.includes(option)
                                      ? current.filter((item) => item !== option)
                                      : [...current, option];

                                    return {
                                      ...previous,
                                      [questionId]: next,
                                    };
                                  })
                                }
                                className="mt-1"
                              />
                              <span>{option}</span>
                            </label>
                          );
                        })}
                      </div>
                    ) : questionType === "short-answer" ? (
                      <textarea
                        value={
                          typeof readingAnswers[questionId] === "string"
                            ? readingAnswers[questionId]
                            : ""
                        }
                        onChange={(event) =>
                          setReadingAnswers((previous) => ({
                            ...previous,
                            [questionId]: event.target.value,
                          }))
                        }
                        rows={3}
                        placeholder="Schreibe deine Antwort hier …"
                        aria-label={questionText}
                        className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-slate-700 focus:ring-2 focus:ring-slate-200"
                      />
                    ) : questionType === "multiple-choice" ? (
                      <div className="space-y-3">
                        {options.map((option) => (
                          <label
                            key={option}
                            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                              readingAnswers[questionId] === option
                                ? "border-slate-900 bg-slate-50"
                                : "border-slate-200 bg-white hover:bg-slate-50"
                            }`}
                          >
                            <input
                              type="radio"
                              name={questionId}
                              value={option}
                              checked={
                                readingAnswers[questionId] === option
                              }
                              onChange={() =>
                                setReadingAnswers((previous) => ({
                                  ...previous,
                                  [questionId]: option,
                                }))
                              }
                              className="mt-1"
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-red-700">
                        Dieser Fragetyp wird noch nicht unterstützt.
                      </p>
                    )}
                  </fieldset>
                );
              })}

              {readingQuestions.length === 0 && (
                <p className="rounded-lg bg-amber-50 p-4 text-amber-900">
                  Für diese Leseaufgabe wurden keine Fragen gefunden.
                </p>
              )}
            </div>
          )}

          {!isMessage && !isStructured && isVoice && (
            <VoiceRecorder
              minDurationSeconds={Number(
                voiceConfig?.minDurationSeconds ?? 30
              )}
              maxDurationSeconds={Number(
                voiceConfig?.maxDurationSeconds ?? 240
              )}
              disabled={submitting}
              onRecordingReady={(blob, durationSeconds) => {
                setVoiceRecording(blob);
                setVoiceDuration(durationSeconds);
                setError("");
              }}
            />
          )}

          {!isMessage && !isStructured && !isVoice && (
            <div className="mt-6">
              <label
                htmlFor="answer"
                className="mb-2 block font-medium text-slate-800"
              >
                Deine Antwort
              </label>

              <textarea
                id="answer"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                rows={5}
                disabled={submitting}
                placeholder="Schreibe deine Antwort hier …"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-slate-700 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-50"
              />
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-red-800"
            >
              {error}
            </div>
          )}

          {feedback.length > 0 && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-5 rounded-lg p-4 ${
  assessmentUnavailable || isRetry
    ? "border border-amber-200 bg-amber-50 text-amber-900"
    : "border border-blue-200 bg-blue-50 text-blue-900"
}`}
            >
              <h3 className="font-semibold">
                {assessmentUnavailable
  ? "Bewertung vorübergehend nicht verfügbar"
  : isRetry
    ? "Versuche es noch einmal"
    : "Rückmeldung von PRÜFI"}
              </h3>

              <ul className="mt-2 list-inside list-disc space-y-1">
                {feedback.map((item, index) => (
                  <li key={`${index}-${item}`}>{item}</li>
                ))}
              </ul>
            </div>
          )}

         {assessmentUnavailable && savedAttemptId && (
  <button
    type="button"
    disabled={submitting}
    onClick={() => void retryAssessment()}
    className="mt-7 w-full rounded-xl bg-blue-700 px-5 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
  >
    {submitting
  ? "Bewertung wird erneut versucht ..."
  : "Bewertung erneut versuchen"}
  </button>
)} 

{isCompletion && (
  <div className="mt-7 space-y-3">
    <button
      type="button"
      disabled={submitting}
      onClick={() => void choosePath("continue_prufi")}
      className="w-full rounded-xl bg-slate-900 px-5 py-4 font-semibold text-white"
    >
      Weiter mit Tag 2, PRÜFI
    </button>
    <button
      type="button"
      disabled={submitting}
      onClick={() => void choosePath("practice_fliesi")}
      className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 font-semibold text-slate-900"
    >
      Mit FLIESI sprechen
    </button>
  </div>
)}

{!assessmentUnavailable && !isCompletion && (

          <button
            type="button"
           disabled={
  submitting ||
  assessmentUnavailable ||
  (!isMessage &&
    (isStructured
      ? !allReadingQuestionsAnswered
      : isVoice
        ? !voiceRecording ||
          voiceDuration < Number(
            voiceConfig?.minDurationSeconds ?? 30
          )
        : !answer.trim()))
}
            onClick={() => void sendAction(
              isMessage ? "CONTINUE" : "SUBMIT_RESPONSE"
            )}
            className="mt-7 w-full rounded-xl bg-slate-900 px-5 py-4 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
           {submitting
  ? "Wird verarbeitet …"
  : isMessage
    ? "Weiter"
    : isVoice
      ? "Audioübertragung noch nicht eingerichtet"
      //: assessmentUnavailable
        //? "Bewertung erneut versuchen"
        : isRetry
  ? "Antwort verbessern"
  : "Antwort absenden"}
          </button>

          )}

          {isVoice && (
            <p className="mt-3 text-sm text-slate-500">
              Deine Aufnahme ist lokal verfügbar. Die Übertragung an PRÜFI
              ist noch nicht eingerichtet; deshalb wird sie noch nicht
              bewertet.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
