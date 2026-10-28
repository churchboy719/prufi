"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();

  const [level, setLevel] = useState("B2");
  const [supportLanguage, setSupportLanguage] = useState("en");
  const [currentMode, setCurrentMode] = useState("LEARN");
  const [step, setStep] = useState<"setup" | "method">("setup");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function finishOnboarding() {
    void handleSubmit({
      preventDefault() {},
    } as React.FormEvent<HTMLFormElement>);
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/onboarding", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          level,
          supportLanguage,
          currentMode,
          currentCurriculumId:
            level === "B2" ? "b2-day-01-lesen-hoeren" : null,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Onboarding could not be completed."
        );
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
      <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold text-slate-500">
          PRÜFI · Einrichtung
        </p>

        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          Richte dein Lernen ein
        </h1>

        {step === "method" ? (
          <div className="mt-6 space-y-4 leading-7 text-slate-700">
            <p>
              PRÜFI bereitet dich auf die Prüfungen von Goethe und telc vor.
              FLIESI hilft dir, dasselbe Deutsch im Gespräch zu benutzen.
              Beides gehört zu demselben Konto.
            </p>
            <p>
              Die ersten Tage sind langsam und kleinteilig. Du musst am
              ersten Tag nicht alles verstehen. Es wird klarer, während du
              weitergehst. Sei deshalb nicht angespannt, wenn ein Satz am
              Anfang schwer ist.
            </p>
            <p>
              Von Tag 1 bis Tag 10 hörst und liest du jeden Text mindestens
              dreimal: zuerst zum Verstehen, dann für Wörter und Sätze, dann
              für die Prüfungsfragen. Ab etwa Tag 30 sehen die Aufgaben aus
              wie die Teile der Prüfung. In den letzten Tagen kommt die Zeit
              dazu, damit die Prüfungssituation vertraut wird.
            </p>
            <p>
              Heute markierst du nur die Wörter und Verben, die neu für dich
              sind. Was du nicht markierst, wird nicht erklärt.
            </p>
            {error && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}
            <button
              type="button"
              disabled={loading}
              onClick={finishOnboarding}
              className="w-full rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white"
            >
              {loading ? "Wird gespeichert..." : "Ich habe das verstanden"}
            </button>
          </div>
        ) : null}

        {step === "setup" ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setStep("method");
          }}
          className="mt-8 space-y-6"
        >
          <div>
            <label
              htmlFor="level"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Dein Deutschniveau
            </label>

            <select
              id="level"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900"
            >
              <option value="A1">A1 · Anfänger</option>
              <option value="A2">A2 · Grundkenntnisse</option>
              <option value="B1">B1 · Mittelstufe</option>
              <option value="B2">B2 · Gute Mittelstufe</option>
              <option value="C1">C1 · Fortgeschritten</option>
              <option value="C2">C2 · Nahezu muttersprachlich</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="supportLanguage"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Sprache für direkte Entsprechungen
            </label>
            <select
              id="supportLanguage"
              value={supportLanguage}
              onChange={(event) => setSupportLanguage(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900"
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="es">Español</option>
              <option value="tr">Türkçe</option>
              <option value="ar">العربية</option>
            </select>
          </div>

          <fieldset>
            <legend className="mb-3 text-sm font-medium text-slate-700">
              Wie möchtest du lernen?
            </legend>

            <div className="space-y-3">
              <label className="flex cursor-pointer gap-3 rounded-xl border border-slate-200 p-4">
                <input
                  type="radio"
                  name="mode"
                  value="LEARN"
                  checked={currentMode === "LEARN"}
                  onChange={() => setCurrentMode("LEARN")}
                />

                <span>
                  <span className="block font-semibold text-slate-900">
                    Lernen
                  </span>
                  <span className="mt-1 block text-sm text-slate-600">
                    Inhalte verstehen, Grammatik lernen und
                    Wortschatz aufbauen.
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer gap-3 rounded-xl border border-slate-200 p-4">
                <input
                  type="radio"
                  name="mode"
                  value="PERFORM"
                  checked={currentMode === "PERFORM"}
                  onChange={() => setCurrentMode("PERFORM")}
                />

                <span>
                  <span className="block font-semibold text-slate-900">
                    Üben
                  </span>
                  <span className="mt-1 block text-sm text-slate-600">
                    Wissen anwenden und Prüfungssituationen trainieren.
                  </span>
                </span>
              </label>
            </div>
          </fieldset>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Weiter zur Erklärung
          </button>
        </form>
        ) : null}
      </section>
    </main>
  );
}