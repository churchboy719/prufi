/**
 * PRÜFI — LEARNER ONBOARDING
 *
 * This is NOT Day 0.
 *
 * Onboarding happens before the curriculum begins.
 *
 * Purpose:
 * - Understand why the learner came to PRÜFI
 * - Identify their intended learning track
 * - Capture their perceived German level
 * - Identify their exam target
 * - Understand their learning preferences
 * - Create the initial learner state
 *
 * The actual assessment of German begins in Day 1.
 */

export const onboarding = {
  id: "prufi-onboarding",

  meta: {
    type: "onboarding",
    version: "1.0.0",

    description:
      "Initial learner onboarding before entering the PRÜFI curriculum.",

    nextStep: "b2-day-01",
  },

  /**
   * ------------------------------------------------------------
   * STEP 1 — WELCOME
   * ------------------------------------------------------------
   */

  welcome: {
    type: "message",

    title: "Willkommen bei PRÜFI",

    message: `
Willkommen bei PRÜFI! 🇩🇪

PRÜFI hilft dir dabei, dein Deutsch gezielt weiterzuentwickeln
und dein persönliches Lernziel zu erreichen.

Du musst nicht schon perfekt Deutsch können.

Du musst auch deinen aktuellen Sprachniveau nicht genau kennen.

Wir beginnen dort, wo du gerade stehst, und arbeiten von dort
Schritt für Schritt weiter.

Bevor deine erste Lektion beginnt, möchten wir ein paar Dinge
über dich und dein Lernziel wissen.

Das dauert nur wenige Minuten.

Bereit?
`,
  },

  /**
   * ------------------------------------------------------------
   * STEP 2 — LEARNING GOAL
   * ------------------------------------------------------------
   */

  goal: {
    id: "learning-goal",

    type: "singleSelect",

    question: `
Was möchtest du mit PRÜFI erreichen?
`,

    options: [
      {
        id: "b2_exam",
        value: "b2_exam",
        label: "Ich möchte die B2-Prüfung bestehen.",
        track: "prufi-b2",
      },

      {
        id: "b2_development",
        value: "b2_development",
        label: "Ich möchte mein Deutsch gezielt bis B2 entwickeln.",
        track: "prufi-b2",
      },

      {
        id: "fluency",
        value: "fluency",
        label: "Ich möchte flüssiger und sicherer Deutsch sprechen.",
        track: "fliesi",
      },

      {
        id: "both",
        value: "both",
        label: "Ich möchte B2 erreichen und gleichzeitig flüssiger sprechen.",
        track: "prufi-plus-fliesi",
      },
    ],

    stateField: "primaryGoal",
  },

  /**
   * ------------------------------------------------------------
   * STEP 3 — CURRENT LEVEL
   * ------------------------------------------------------------
   */

  currentLevel: {
    id: "current-level",

    type: "singleSelect",

    question: `
Wie würdest du dein aktuelles Deutsch einschätzen?
`,

    helperText: `
Wenn du deinen Sprachniveau nicht kennst, ist das überhaupt kein Problem.
Wähle einfach „Ich weiß es nicht“.
`,

    options: [
      {
        id: "beginner",
        label: "Ich habe gerade angefangen.",
        estimatedLevel: "A1",
      },

      {
        id: "a1",
        label: "A1",
        estimatedLevel: "A1",
      },

      {
        id: "a2",
        label: "A2",
        estimatedLevel: "A2",
      },

      {
        id: "b1",
        label: "B1",
        estimatedLevel: "B1",
      },

      {
        id: "b2",
        label: "B2",
        estimatedLevel: "B2",
      },

      {
        id: "c1_plus",
        label: "C1 oder höher",
        estimatedLevel: "C1+",
      },

      {
        id: "unknown",
        label: "Ich weiß es nicht.",
        estimatedLevel: null,
      },
    ],

    stateField: "selfReportedLevel",

    importantNote:
      "This is a self-assessment only. It must never be treated as the learner's confirmed CEFR level."
  },

  /**
   * ------------------------------------------------------------
   * STEP 4 — B2 ENTRY SITUATION
   * ------------------------------------------------------------
   *
   * This is particularly important for the PRÜFI advertising
   * strategy.
   *
   * We explicitly allow learners who don't know their level.
   */

  b2EntrySituation: {
    id: "b2-entry-situation",

    type: "singleSelect",

    condition: "primaryGoal includes B2",

    question: `
Welche Situation beschreibt dich am besten?
`,

    options: [
      {
        id: "already_b2",
        label:
          "Ich glaube, dass ich ungefähr B2 bin und möchte mich gezielt auf die Prüfung vorbereiten.",
      },

      {
        id: "near_b2",
        label:
          "Ich bin wahrscheinlich B1 und möchte mich bis B2 weiterentwickeln.",
      },

      {
        id: "below_b1",
        label:
          "Ich bin noch unter B1, möchte aber langfristig B2 erreichen.",
      },

      {
        id: "learned_without_level",
        label:
          "Ich habe schon lange Deutsch gelernt, weiß aber nicht, welches Niveau ich habe.",
      },

      {
        id: "starting_again",
        label:
          "Ich habe früher Deutsch gelernt und möchte jetzt wieder einsteigen.",
      },

      {
        id: "not_sure",
        label:
          "Ich bin mir nicht sicher.",
      },
    ],

    stateField: "b2EntrySituation",
  },

  /**
   * ------------------------------------------------------------
   * STEP 5 — EXAM TARGET
   * ------------------------------------------------------------
   */

  examTarget: {
    id: "exam-target",

    type: "singleSelect",

    condition: "primaryGoal includes B2",

    question: `
Welche Prüfung möchtest du ablegen?
`,

    options: [
      {
        id: "goethe_b2",
        label: "Goethe-Zertifikat B2",
        exam: "goethe-b2",
      },

      {
        id: "telc_b2",
        label: "telc Deutsch B2",
        exam: "telc-b2",
      },

      {
        id: "other",
        label: "Eine andere B2-Prüfung",
        exam: "other",
      },

      {
        id: "not_decided",
        label: "Ich weiß es noch nicht.",
        exam: null,
      },
    ],

    stateField: "examTarget",

    note:
      "The curriculum can remain general B2 while exam-specific preparation is introduced later."
  },

  /**
   * ------------------------------------------------------------
   * STEP 6 — WHY B2?
   * ------------------------------------------------------------
   */

  motivation: {
    id: "motivation",

    type: "multiSelect",

    question: `
Warum möchtest du B2 erreichen?
`,

    options: [
      {
        id: "education",
        label: "Ausbildung / Berufsschule",
      },

      {
        id: "university",
        label: "Studium",
      },

      {
        id: "career",
        label: "Berufliche Entwicklung",
      },

      {
        id: "residence",
        label: "Aufenthalt / Integration",
      },

      {
        id: "personal",
        label: "Persönliches Ziel",
      },

      {
        id: "exam_certificate",
        label: "Ich brauche ein B2-Zertifikat",
      },

      {
        id: "other",
        label: "Etwas anderes",
      },
    ],

    stateField: "motivation",
  },

  /**
   * ------------------------------------------------------------
   * STEP 7 — LEARNING PREFERENCE
   * ------------------------------------------------------------
   *
   * This introduces PRÜFI and FLIESI without making the
   * learner think about technical "AI agents".
   */

  learningMode: {
    id: "learning-mode",

    type: "singleSelect",

    question: `
Wie möchtest du am liebsten lernen?
`,

    options: [
      {
        id: "structured_exam",
        label: "🎯 Strukturiert und zielorientiert auf B2 hinarbeiten.",
        mode: "prufi",
      },

      {
        id: "fluency",
        label: "🗣️ Mehr sprechen, flüssiger werden und sicherer kommunizieren.",
        mode: "fliesi",
      },

      {
        id: "both",
        label: "🎯🗣️ Beides: B2-Ziel und flüssiges Deutsch.",
        mode: "both",
      },
    ],

    stateField: "preferredLearningMode",

    explanation: `
PRÜFI konzentriert sich auf dein Ziel und deinen Fortschritt.

FLIESI konzentriert sich stärker auf natürliche Kommunikation,
Flüssigkeit und sprachliches Selbstvertrauen.
`
  },

  /**
   * ------------------------------------------------------------
   * STEP 8 — EXPERIENCE
   * ------------------------------------------------------------
   *
   * This is not a language test.
   * It helps PRÜFI understand the learner's history.
   */

  learningHistory: {
    id: "learning-history",

    type: "singleSelect",

    question: `
Wie hast du bisher Deutsch gelernt?
`,

    options: [
      {
        id: "school",
        label: "In der Schule",
      },

      {
        id: "language_school",
        label: "In einer Sprachschule",
      },

      {
        id: "self_study",
        label: "Selbstständig",
      },

      {
        id: "online",
        label: "Mit Onlinekursen oder Apps",
      },

      {
        id: "germany",
        label: "Durch das Leben in Deutschland",
      },

      {
        id: "mixed",
        label: "Eine Kombination aus verschiedenen Methoden",
      },

      {
        id: "none",
        label: "Ich habe bisher kaum Deutsch gelernt.",
      },
    ],

    stateField: "learningHistory",
  },

  /**
   * ------------------------------------------------------------
   * STEP 9 — BIGGEST CHALLENGE
   * ------------------------------------------------------------
   */

  biggestChallenge: {
    id: "biggest-challenge",

    type: "multiSelect",

    question: `
Was fällt dir beim Deutschlernen momentan am schwersten?
`,

    options: [
      {
        id: "grammar",
        label: "Grammatik",
      },

      {
        id: "vocabulary",
        label: "Wortschatz",
      },

      {
        id: "reading",
        label: "Lesen",
      },

      {
        id: "listening",
        label: "Hören",
      },

      {
        id: "speaking",
        label: "Sprechen",
      },

      {
        id: "writing",
        label: "Schreiben",
      },

      {
        id: "understanding_fast_german",
        label: "Schnelles gesprochenes Deutsch verstehen",
      },

      {
        id: "confidence",
        label: "Selbstvertrauen beim Sprechen",
      },

      {
        id: "exam",
        label: "Prüfungsaufgaben",
      },

      {
        id: "unknown",
        label: "Ich weiß es nicht.",
      },
    ],

    stateField: "selfReportedChallenges",
  },

  /**
   * ------------------------------------------------------------
   * STEP 10 — EXPECTATION
   * ------------------------------------------------------------
   */

  expectation: {
    id: "expectation",

    type: "message",

    message: `
Danke! 🙌

Wir haben jetzt ein erstes Bild von deinem Lernziel,
deinem bisherigen Deutschlernen und deinen persönlichen
Herausforderungen.

Aber eine wichtige Sache fehlt noch:

Wir möchten nicht nur wissen, was du über dein Deutsch denkst.

Wir möchten sehen, was du tatsächlich kannst.

Deshalb beginnt deine erste echte Lernsession mit einer
kurzen Standortbestimmung.

Keine Angst:

Das ist keine Prüfung.

Deine Antworten helfen PRÜFI nur dabei, die nächsten
Lernschritte besser an dich anzupassen.

Und danach beginnt direkt deine erste Lektion.
`
  },

  /**
   * ------------------------------------------------------------
   * STEP 11 — CREATE LEARNER STATE
   * ------------------------------------------------------------
   *
   * This is what the backend should eventually save.
   */

  learnerState: {
    create: {
      status: "onboarding_complete",

      fields: {
        learnerId: null,

        primaryGoal: null,

        selectedTrack: null,

        selfReportedLevel: null,

        b2EntrySituation: null,

        examTarget: null,

        motivation: [],

        preferredLearningMode: null,

        learningHistory: null,

        selfReportedChallenges: [],

        diagnosticStatus: "pending",

        curriculumStatus: "not_started",

        currentDay: 0,
      },

      initialFlags: {
        needsDiagnostic: true,
        confirmedCEFRLevel: false,
        adaptiveProfileReady: false,
      }
    }
  },

  /**
   * ------------------------------------------------------------
   * STEP 12 — ROUTING
   * ------------------------------------------------------------
   *
   * Decide what happens after onboarding.
   */

  routing: [
    {
      condition: "primaryGoal === b2_exam",
      destination: "/learn/b2/day-01",
    },

    {
      condition: "primaryGoal === b2_development",
      destination: "/learn/b2/day-01",
    },

    {
      condition: "primaryGoal === fluency",
      destination: "/learn/fliesi/day-01",
    },

    {
      condition: "primaryGoal === both",
      destination: "/learn/b2/day-01",
      secondaryTrack: "fliesi",
    },
  ],

  /**
   * ------------------------------------------------------------
   * COMPLETION
   * ------------------------------------------------------------
   */

  completion: {
    message: `
Alles ist bereit. 🚀

Willkommen bei PRÜFI.

Deine erste Session beginnt jetzt.

🎯 TAG 1
🌱 UMWELTVERSCHMUTZUNG

Wir beginnen mit einer kurzen Standortbestimmung
und gehen danach direkt in die heutige Lektion.

Viel Erfolg!
`,

    nextStep: "b2-day-01",
  },
} as const;

export default onboarding;