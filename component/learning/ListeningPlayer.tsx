"use client";

import { useEffect, useState } from "react";

type ListeningPlayerProps = {
  script: string;
  maxReplays?: number;
};

function germanVoice(): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return undefined;
  }

  const voices = window.speechSynthesis.getVoices();

  return (
    voices.find((voice) => voice.lang.toLowerCase() === "de-de") ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith("de"))
  );
}

function pitchForLine(line: string): number {
  if (line.startsWith("Anna:")) return 1.12;
  if (line.startsWith("Markus:")) return 0.86;
  return 1;
}

export default function ListeningPlayer({
  script,
  maxReplays = 3,
}: ListeningPlayerProps) {
  const [playsUsed, setPlaysUsed] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [voiceReady, setVoiceReady] = useState(false);
  const [hasGermanVoice, setHasGermanVoice] = useState(false);
  const [playerError, setPlayerError] = useState("");

  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      return;
    }

    function refreshVoices() {
      const voice = germanVoice();
      setVoiceReady(true);
      setHasGermanVoice(Boolean(voice));
    }

    refreshVoices();
    window.speechSynthesis.addEventListener(
      "voiceschanged",
      refreshVoices
    );

    return () => {
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        refreshVoices
      );
      window.speechSynthesis.cancel();
    };
  }, []);

  const playsLeft = Math.max(maxReplays - playsUsed, 0);
  const supported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window;

  function stop() {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  function play() {
    if (!supported || speaking || playsLeft <= 0) return;

    const voice = germanVoice();

    if (!voice) {
      setPlayerError(
        "Auf diesem Gerät wurde keine deutsche Stimme gefunden. Installiere eine deutsche Windows-Stimme und lade die Seite neu."
      );
      return;
    }

    setPlayerError("");
    window.speechSynthesis.cancel();

    const lines = script
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const utterances = lines.map((line) => {
      const utterance = new SpeechSynthesisUtterance(line);
      utterance.lang = "de-DE";
      utterance.rate = 0.92;
      utterance.pitch = pitchForLine(line);
      utterance.voice = voice;
      return utterance;
    });

    if (utterances.length === 0) return;

    setPlaysUsed((count) => count + 1);
    setSpeaking(true);

    utterances[utterances.length - 1].onend = () => {
      setSpeaking(false);
    };

    utterances[utterances.length - 1].onerror = () => {
      setSpeaking(false);
      setPlayerError(
        "Die Wiedergabe wurde unterbrochen. Du kannst sie erneut starten, solange noch Wiederholungen übrig sind."
      );
    };

    for (const utterance of utterances) {
      window.speechSynthesis.speak(utterance);
    }
  }

  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
      <h3 className="font-semibold text-slate-900">
        Hörtext
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-600">
        Höre den Beitrag zuerst, ohne Transkript. Das Transkript
        kommt erst in der nächsten Einheit.
      </p>

      {!supported && (
        <p className="mt-4 text-sm text-amber-800">
          Dieser Browser kann den Text nicht vorlesen.
        </p>
      )}

      {supported && voiceReady && !hasGermanVoice && (
        <p className="mt-4 text-sm text-amber-800">
          Es ist noch keine deutsche Stimme verfügbar. Unter
          Windows kannst du eine deutsche Sprachausgabe in den
          Einstellungen hinzufügen.
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={play}
          disabled={!supported || speaking || playsLeft <= 0}
          className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {speaking ? "Wird abgespielt …" : "Anhören"}
        </button>

        <button
          type="button"
          onClick={stop}
          disabled={!speaking}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Stoppen
        </button>
      </div>

      <p className="mt-3 text-sm text-slate-500">
        Noch {playsLeft} von {maxReplays} Wiedergaben.
      </p>

      {playerError && (
        <p className="mt-3 text-sm text-amber-800">{playerError}</p>
      )}
    </div>
  );
}
