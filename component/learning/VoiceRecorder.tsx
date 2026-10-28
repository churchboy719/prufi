
"use client";

import { useEffect, useRef, useState } from "react";

type VoiceRecorderProps = {
  minDurationSeconds?: number;
  maxDurationSeconds?: number;
  disabled?: boolean;
  onRecordingReady: (recording: Blob, durationSeconds: number) => void;
};

type RecorderStatus =
  | "idle"
  | "recording"
  | "recorded"
  | "error";

export default function VoiceRecorder({
  minDurationSeconds = 30,
  maxDurationSeconds = 240,
  disabled = false,
  onRecordingReady,
}: VoiceRecorderProps) {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startedAtRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioUrlRef = useRef<string | null>(null);

  const [status, setStatus] = useState<RecorderStatus>("idle");
  const [duration, setDuration] = useState(0);
  const [recording, setRecording] = useState<Blob | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);

      recorderRef.current?.stream
        .getTracks()
        .forEach((track) => track.stop());

      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
      }
    };
  }, []);

  async function startRecording() {
    setError("");
    setRecording(null);
    setDuration(0);

    if (!navigator.mediaDevices?.getUserMedia ||
        typeof MediaRecorder === "undefined") {
      setStatus("error");
      setError("Dein Browser unterstützt keine Audioaufnahme.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      streamRef.current = stream;

      const preferredMimeType = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
      ].find((type) => MediaRecorder.isTypeSupported(type));

      const recorder = preferredMimeType
        ? new MediaRecorder(stream, { mimeType: preferredMimeType })
        : new MediaRecorder(stream);

      recorderRef.current = recorder;
      chunksRef.current = [];
      startedAtRef.current = Date.now();

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onerror = () => {
        setStatus("error");
        setError("Die Audioaufnahme ist fehlgeschlagen. Bitte versuche es erneut.");
      };

      recorder.onstop = () => {
        const elapsedSeconds = Math.round(
          (Date.now() - startedAtRef.current) / 1000
        );

        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });

        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;

        if (elapsedSeconds < minDurationSeconds) {
          setStatus("idle");
          setError(
            `Deine Aufnahme ist zu kurz. Sprich mindestens ${minDurationSeconds} Sekunden.`
          );
          return;
        }

        if (blob.size === 0) {
          setStatus("error");
          setError("Die Aufnahme ist leer. Bitte nimm deine Antwort erneut auf.");
          return;
        }

        setRecording(blob);
        setDuration(elapsedSeconds);
        setStatus("recorded");
        onRecordingReady(blob, elapsedSeconds);
      };

      recorder.start();
      setStatus("recording");

      timerRef.current = setInterval(() => {
        const elapsed = Math.floor(
          (Date.now() - startedAtRef.current) / 1000
        );

        setDuration(elapsed);

        if (elapsed >= maxDurationSeconds) {
          stopRecording();
        }
      }, 250);
    } catch {
      setStatus("error");
      setError(
        "Der Zugriff auf dein Mikrofon wurde verweigert oder ist nicht verfügbar."
      );
    }
  }

  function stopRecording() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const recorder = recorderRef.current;

    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
    }
  }

  function recordAgain() {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }

    setRecording(null);
    setDuration(0);
    setError("");
    setStatus("idle");
  }

  const canSubmit =
    status === "recorded" &&
    recording !== null &&
    duration >= minDurationSeconds &&
    duration <= maxDurationSeconds;

  const audioUrl = recording
    ? URL.createObjectURL(recording)
    : null;

  useEffect(() => {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
    }

    audioUrlRef.current = audioUrl;

    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  return (
    <section className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
      <div>
        <h3 className="font-semibold text-slate-900">
          Deine Sprachaufnahme
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Sprich frei auf Deutsch. Du kannst deine Aufnahme vor dem Absenden anhören.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Mindestdauer: {minDurationSeconds} Sekunden · Höchstdauer:{" "}
          {maxDurationSeconds} Sekunden
        </p>
      </div>

      <div aria-live="polite" className="text-sm text-slate-700">
        {status === "recording"
          ? `Aufnahme läuft: ${duration} Sekunden`
          : status === "recorded"
            ? `Aufnahme fertig: ${duration} Sekunden`
            : "Bereit für deine Antwort"}
      </div>

      {status === "recording" && (
        <div
          className="h-2 overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={maxDurationSeconds}
          aria-valuenow={Math.min(duration, maxDurationSeconds)}
        >
          <div
            className="h-full bg-red-500 transition-all"
            style={{
              width: `${Math.min(
                100,
                (duration / maxDurationSeconds) * 100
              )}%`,
            }}
          />
        </div>
      )}

      {status === "recording" ? (
        <button
          type="button"
          onClick={stopRecording}
          className="w-full rounded-lg bg-red-600 px-4 py-3 font-semibold text-white hover:bg-red-700"
        >
          Aufnahme beenden
        </button>
      ) : status !== "recorded" ? (
        <button
          type="button"
          disabled={disabled}
          onClick={startRecording}
          className="w-full rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
        >
          Aufnahme starten
        </button>
      ) : (
        <div className="space-y-3">
          {audioUrl && (
            <audio
              controls
              src={audioUrl}
              className="w-full"
            />
          )}

          <button
            type="button"
            onClick={recordAgain}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 font-semibold text-slate-800 hover:bg-white"
          >
            Erneut aufnehmen
          </button>

          {!canSubmit && (
            <p className="text-sm text-amber-800">
              Bitte prüfe die Länge deiner Aufnahme.
            </p>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </section>
  );
}
