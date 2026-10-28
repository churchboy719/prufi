"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto flex min-h-[90vh] max-w-5xl flex-col">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              PRÜFI
            </h1>
            <p className="text-sm text-slate-500">
              Dein persönlicher Deutsch-Lernbegleiter
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            aria-label="Zum Dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700 transition hover:bg-slate-300"
          >
            W
          </button>
        </header>

        {/* Welcome */}
        <section className="mt-16">
          <p className="text-sm font-medium text-slate-500">
            Willkommen zurück
          </p>

          <h2 className="mt-2 max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Bereit, dein Deutsch
            <span className="block text-slate-500">
              weiterzuentwickeln?
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            PRÜFI hilft dir, Deutsch gezielt zu lernen, zu üben und dich
            auf deine nächste Prüfung vorzubereiten.
          </p>
        </section>

        {/* Learning modes */}
        <section className="mt-12 grid gap-5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => router.push("/learn")}
            className="group rounded-2xl bg-slate-900 p-7 text-left text-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-xl">
                📚
              </div>
              <span className="text-white/50 transition group-hover:translate-x-1">
                →
              </span>
            </div>

            <h3 className="mt-8 text-2xl font-semibold">Lernen</h3>

            <p className="mt-2 max-w-sm leading-6 text-white/70">
              Neue Inhalte verstehen, Grammatik lernen und deinen
              Wortschatz erweitern.
            </p>
          </button>

          <button
            type="button"
            onClick={() => router.push("/learn?mode=practice")}
            className="group rounded-2xl border border-slate-200 bg-white p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-xl">
                🎯
              </div>
              <span className="text-slate-400 transition group-hover:translate-x-1">
                →
              </span>
            </div>

            <h3 className="mt-8 text-2xl font-semibold text-slate-900">
              Üben
            </h3>

            <p className="mt-2 max-w-sm leading-6 text-slate-600">
              Wende dein Wissen in realistischen Aufgaben und
              Prüfungssituationen an.
            </p>
          </button>
        </section>

        {/* Progress */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Dein Lernfortschritt
              </p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                Bereit für den Start
              </p>
            </div>
            <span className="text-sm font-medium text-slate-500">0%</span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-0 rounded-full bg-slate-900" />
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto pt-12 text-center text-sm text-slate-400">
          PRÜFI · Deutsch lernen. Verstehen. Anwenden.
        </footer>
      </div>
    </main>
  );
}