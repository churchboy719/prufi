"use client";

import { useState } from "react";
import Link from "next/link";

type ActivationResult = {
  success?: boolean;
  message?: string;
  error?: string;
  subscription?: {
    status?: string;
    plan?: {
      name?: string;
      price?: number;
      currency?: string;
      interval?: string;
    };
    currentPeriodEnd?: string;
  };
};

export default function DashboardPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ActivationResult | null>(null);

  async function activateDevelopmentSubscription() {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/subscription/dev-activate", {
        method: "POST",
        credentials: "same-origin",
      });

      const data: ActivationResult = await response.json();
      setResult(data);

      if (response.ok && data.success) {
        // The result is displayed below; no redirect needed.
      }
    } catch {
      setResult({
        success: false,
        error: "Could not connect to PRÜFI. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <header className="rounded-2xl bg-slate-900 p-8 text-white">
          <p className="text-sm text-white/60">PRÜFI · Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold">
            Willkommen bei PRÜFI
          </h1>
          <p className="mt-3 text-white/75">
            Setze dein Deutschlernen fort und arbeite an deinem nächsten Lernziel.
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Dein Lernbereich
          </h2>
          <p className="mt-2 text-slate-600">
            Aktiviere für die lokale Entwicklung deinen Testzugang, bevor du
            eine Lerneinheit startest.
          </p>

          <button
            type="button"
            onClick={activateDevelopmentSubscription}
            disabled={loading}
            className="mt-5 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Wird aktiviert ..." : "Testzugang aktivieren"}
          </button>

          {result && (
            <div
              role="status"
              className={`mt-5 rounded-xl border p-4 ${
                result.success
                  ? "border-green-200 bg-green-50 text-green-900"
                  : "border-red-200 bg-red-50 text-red-900"
              }`}
            >
              <p className="font-semibold">
                {result.success
                  ? "Testzugang erfolgreich geprüft"
                  : "Aktivierung fehlgeschlagen"}
              </p>

              {result.message && (
                <p className="mt-2 text-sm">{result.message}</p>
              )}

              {result.error && (
                <p className="mt-2 text-sm">{result.error}</p>
              )}

              {result.subscription?.plan && (
                <p className="mt-2 text-sm">
                  Tarif: {result.subscription.plan.name}
                </p>
              )}

              {result.subscription?.currentPeriodEnd && (
                <p className="mt-1 text-sm">
                  Gültig bis:{" "}
                  {new Date(
                    result.subscription.currentPeriodEnd
                  ).toLocaleDateString("de-DE")}
                </p>
              )}
            </div>
          )}

          <Link
            href="/learn"
            className="mt-6 inline-flex rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50"
          >
            Zum Lernbereich →
          </Link>
        </section>
      </div>
    </main>
  );
}