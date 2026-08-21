/**
 * PRÜFI — B2 EXAM TRACK
 * DAY 02
 *
 * Topic: Klimawandel
 * English: Climate Change
 *
 * PRIMARY SKILLS
 *
 *   🗣️ Sprechen Teil 1
 *   ✍️ Schreiben Teil 1
 *
 * SECONDARY SKILLS
 *
 *   vocabulary
 *   grammar-in-use
 *   connectors
 *   argumentation
 *   fluency
 *   pronunciation
 *   cohesion
 *
 *
 * PEDAGOGICAL PURPOSE
 *
 * Day 02 moves the learner from:
 *
 *   understanding
 *        ↓
 *   guided production
 *        ↓
 *   independent production
 *        ↓
 *   spontaneous production
 *
 *
 * IMPORTANT
 *
 * The learner does not memorize a presentation.
 *
 * The learner learns a reusable communication architecture.
 *
 * Day 01 diagnostic evidence is used to adapt:
 *
 *   - grammar support
 *   - vocabulary support
 *   - speaking scaffolding
 *   - writing scaffolding
 *   - task difficulty
 *
 *
 * STRUCTURAL RULE
 *
 * Teaching/message blocks do NOT require learner responses.
 *
 * Actual learner exercises MUST contain:
 *
 *   id
 *   type
 *   response
 *
 * Objective questions SHOULD contain:
 *
 *   correctAnswer
 *
 * This file is intentionally compatible with the PRÜFI
 * runtime / response / assessment architecture.
 */

export const day02 = {

  /* ============================================================
   * ID
   * ============================================================
   */

  id:
    "b2-day-02",


  /* ============================================================
   * META
   * ============================================================
   */

  meta: {

    day:
      2,

    levelTarget:
      "B2",

    topic:
      "Klimawandel",

    englishTopic:
      "Climate Change",

    previousDay:
      "b2-day-01",

    skills: [

      "sprechen",

      "schreiben",

      "vocabulary",

      "grammar-in-use",

      "argumentation",

      "fluency",

      "pronunciation",

      "cohesion",
    ],

    examModules: [

      "Goethe B2 Sprechen Teil 1",

      "Goethe B2 Schreiben Teil 1",
    ],

    estimatedMinutes:
      75,

    difficulty:
      "B2",

    pedagogicalPrinciple:
      "Teach reusable production structures through short guided interactions before independent production.",

    coreGoal:
      "The learner can organize and produce a B2-level presentation and written forum contribution on climate change.",

    transferGoal:
      "The learner can reuse the same communication architecture with a new topic.",

    exercisePrinciple:
      "Use a small number of high-value exercises rather than exhausting the learner with repetitive tasks.",
  },


  /* ============================================================
   * BLOCK 0 — WELCOME
   * ============================================================
   */

  welcome: {

    type:
      "message",

    title:
      "Willkommen zu Tag 2",

    message: `
Willkommen zu Tag 2 von Prüfi! 👋

Gestern haben wir deinen aktuellen Sprachstand kennengelernt.

Heute beginnen wir mit aktiver Sprachproduktion.

Unser Thema ist:

🌍 KLIMAWANDEL

Heute trainieren wir:

🗣️ Sprechen Teil 1
✍️ Schreiben Teil 1

Dabei lernst du nicht einfach einen Text auswendig.

Du lernst eine Struktur, mit der du auch über andere Themen
sprechen und schreiben kannst.

Am Ende wirst du selbstständig einen kurzen B2-Vortrag
halten und einen Forumsbeitrag schreiben.

Los geht's!
`,
  },


  /* ============================================================
   * BLOCK 1 — DIAGNOSTIC INPUT
   * ============================================================
   *
   * This is metadata for the adaptive layer.
   *
   * It is NOT a learner exercise.
   */

  diagnosticInput: {

    type:
      "instruction",

    title:
      "Dein persönlicher Lernweg",

    source:
      "learnerState.b2-day-01",

    use: [

      "grammarGaps",

      "validatedGrammarStrength",

      "readingPerformance",

      "listeningPerformance",

      "writingPerformance",

      "speakingPerformance",

      "vocabularyGaps",
    ],

    adaptationRules: [

      {
        condition:
          "grammar weakness detected",

        action:
          "Increase grammar scaffolding during production tasks.",
      },

      {
        condition:
          "connector weakness detected",

        action:
          "Prioritize connector practice during speaking and writing.",
      },

      {
        condition:
          "vocabulary weakness detected",

        action:
          "Provide contextual vocabulary support before production.",
      },

      {
        condition:
          "speaking weakness detected",

        action:
          "Use shorter spoken responses before the full presentation.",
      },

      {
        condition:
          "writing weakness detected",

        action:
          "Increase writing structure scaffolding.",
      },

      {
        condition:
          "learner performed strongly",

        action:
          "Reduce scaffolding and increase independent production.",
      },
    ],
  },


  /* ============================================================
   * BLOCK 2 — HOOK
   * ============================================================
   */

  hook: {

    id:
      "day02-hook",

    type:
      "conversation",

    title:
      "Eine kleine Frage zum Einstieg",

    content: `
Stell dir vor:

Du bist in einem Café.

Eine Freundin sagt:

„Ich glaube, Klimawandel ist vor allem ein Problem
für zukünftige Generationen.“

Was würdest du spontan antworten?
`,

    response: {

      type:
        "text",

      required:
        true,
    },

    maximumSentences:
      3,

    assessment: {

      signals: [

        "spontaneous_language",

        "opinion_expression",

        "vocabulary_retrieval",
      ],
    },
  },


  /* ============================================================
   * BLOCK 3 — MODEL PRESENTATION
   * ============================================================
   */

  modelPresentation: {

    type:
      "teaching",

    title:
      "Wie klingt ein B2-Vortrag?",

    audio: {

      source:
        "content/day-02/climate-change-model",

      playback: {

        allowReplay:
          true,

        allowPause:
          true,

        showTranscriptAfterFirstListen:
          true,
      },
    },

    transcript: `
Klimawandel ist heute eines der wichtigsten Umweltprobleme
weltweit.

Meiner Meinung nach betrifft der Klimawandel nicht nur
Regierungen und große Unternehmen, sondern auch unseren
Alltag.

Eine Möglichkeit, etwas zu verändern, besteht darin,
weniger Energie zu verbrauchen. Man könnte beispielsweise
öffentliche Verkehrsmittel benutzen oder häufiger mit dem
Fahrrad fahren.

Ein Vorteil solcher Maßnahmen ist, dass dadurch weniger
CO₂ ausgestoßen wird. Außerdem können sie langfristig
Kosten sparen.

Allerdings gibt es auch Nachteile. Nicht überall sind
öffentliche Verkehrsmittel gut ausgebaut, und nicht jeder
Mensch kann problemlos auf das Auto verzichten.

Ich persönlich halte deshalb eine Kombination aus
persönlichem Verhalten und politischen Maßnahmen für
sinnvoll.

Zusammenfassend würde ich sagen, dass jeder einen Beitrag
leisten kann, aber auch Politik und Unternehmen Verantwortung
übernehmen müssen.
`,

    learnerFocus: [

      "Einleitung",

      "Möglichkeiten",

      "Vorteil",

      "Nachteil",

      "persönliche Meinung",

      "Schluss",
    ],
  },


  /* ============================================================
   * BLOCK 4 — STRUCTURE RECOGNITION
   * ============================================================
   */

  structureRecognition: {

    id:
      "day02-structure-recognition",

    type:
      "choice",

    title:
      "Erkenne die Struktur",

    instruction: `
Welche Struktur passt zu einem guten B2-Vortrag?
`,

    options: [

      "Einleitung → Möglichkeiten → Vorteil → Nachteil → Meinung → Schluss",

      "Meinung → Schluss → Einleitung → Beispiel",

      "Nur Meinung und Schluss",

      "Einleitung → Schluss",
    ],

    correctAnswer:
      "Einleitung → Möglichkeiten → Vorteil → Nachteil → Meinung → Schluss",

    response: {

      type:
        "choice",

      required:
        true,
    },

    assessment: {

      signals: [

        "presentation_structure",

        "comprehension",
      ],
    },
  },


  /* ============================================================
   * BLOCK 5 — PRESENTATION ARCHITECTURE
   * ============================================================
   */

  presentationStructure: {

    type:
      "teaching",

    title:
      "Die B2-Vortragsstruktur",

    structure: [

      {
        id:
          "introduction",

        label:
          "Einleitung",

        purpose:
          "Thema vorstellen.",
      },

      {
        id:
          "possibilities",

        label:
          "Möglichkeiten",

        purpose:
          "Mehrere Möglichkeiten nennen.",
      },

      {
        id:
          "advantage",

        label:
          "Vorteil",

        purpose:
          "Eine Möglichkeit genauer erklären.",
      },

      {
        id:
          "disadvantage",

        label:
          "Nachteil",

        purpose:
          "Eine Schwierigkeit oder Gegenposition zeigen.",
      },

      {
        id:
          "opinion",

        label:
          "Eigene Meinung",

        purpose:
          "Position klar formulieren.",
      },

      {
        id:
          "conclusion",

        label:
          "Schluss",

        purpose:
          "Gedanken zusammenführen.",
      },
    ],

    principle:
      "The learner should understand the function of each block rather than memorize fixed sentences.",
  },


  /* ============================================================
   * BLOCK 6 — LANGUAGE TOOLKIT
   * ============================================================
   */

  languageToolkit: {

    type:
      "teaching",

    title:
      "Werkzeuge für deinen Vortrag",

    categories: {

      introduction: [

        "Heute möchte ich über ... sprechen.",

        "Das Thema ... spielt heute eine wichtige Rolle.",

        "Ich möchte zunächst einige Möglichkeiten vorstellen.",
      ],

      possibilities: [

        "Eine Möglichkeit besteht darin, ...",

        "Eine weitere Möglichkeit wäre, ...",

        "Außerdem könnte man ...",
      ],

      advantages: [

        "Ein Vorteil davon ist, dass ...",

        "Dadurch kann man ...",

        "Das hat den Vorteil, dass ...",
      ],

      disadvantages: [

        "Allerdings gibt es auch Nachteile.",

        "Ein Problem besteht darin, dass ...",

        "Dagegen spricht, dass ...",
      ],

      opinion: [

        "Meiner Meinung nach ...",

        "Ich persönlich halte ... für sinnvoll.",

        "Ich bin der Ansicht, dass ...",
      ],

      conclusion: [

        "Zusammenfassend lässt sich sagen, dass ...",

        "Abschließend möchte ich betonen, dass ...",
      ],
    },

    adaptiveGrammar:
      "Prefer grammar structures identified as useful or weak in Day 01.",
  },


  /* ============================================================
   * BLOCK 7 — GUIDED SPEAKING
   * ============================================================
   */

  guidedSpeaking: {

    type:
      "instruction",

    title:
      "Baue deinen Vortrag Schritt für Schritt",

    principle:
      "The runtime may select individual production exercises according to learner state.",
  },


  guidedSpeakingIntroduction: {

    id:
      "day02-speaking-introduction",

    type:
      "speaking",

    title:
      "Einleitung",

    instruction:
      "Stelle das Thema Klimawandel in zwei Sätzen vor.",

    response: {

      type:
        "voice",

      required:
        true,
    },

    target:
      "introduction",

    assessment: {

      signals: [

        "fluency",

        "grammar",

        "vocabulary",

        "spontaneity",
      ],
    },
  },


  guidedSpeakingPossibilities: {

    id:
      "day02-speaking-possibilities",

    type:
      "speaking",

    title:
      "Möglichkeiten",

    instruction:
      "Nenne zwei Möglichkeiten, wie Menschen zum Klimaschutz beitragen können.",

    response: {

      type:
        "voice",

      required:
        true,
    },

    target:
      "possibilities",

    assessment: {

      signals: [

        "fluency",

        "vocabulary",

        "argumentation",
      ],
    },
  },


  guidedSpeakingAdvantage: {

    id:
      "day02-speaking-advantage",

    type:
      "speaking",

    title:
      "Vorteil",

    instruction:
      "Erkläre einen Vorteil einer dieser Möglichkeiten.",

    response: {

      type:
        "voice",

      required:
        true,
    },

    target:
      "advantage",

    assessment: {

      signals: [

        "grammar",

        "cohesion",

        "argumentation",
      ],
    },
  },


  guidedSpeakingDisadvantage: {

    id:
      "day02-speaking-disadvantage",

    type:
      "speaking",

    title:
      "Nachteil",

    instruction:
      "Nenne einen möglichen Nachteil oder ein Problem.",

    response: {

      type:
        "voice",

      required:
        true,
    },

    target:
      "disadvantage",

    assessment: {

      signals: [

        "argumentation",

        "grammar",

        "spontaneity",
      ],
    },
  },


  guidedSpeakingOpinion: {

    id:
      "day02-speaking-opinion",

    type:
      "speaking",

    title:
      "Eigene Meinung",

    instruction:
      "Sag jetzt deine persönliche Meinung dazu.",

    response: {

      type:
        "voice",

      required:
        true,
    },

    target:
      "opinion",

    assessment: {

      signals: [

        "opinion_expression",

        "fluency",

        "argumentation",
      ],
    },
  },


  /* ============================================================
   * BLOCK 8 — MINI DIALOGUE
   * ============================================================
   */

  conversationalPractice: {

    type:
      "instruction",

    title:
      "Jetzt sprechen wir darüber",

    principle:
      "Keep each conversational turn short and reactive.",
  },


  dialogueQuestion1: {

    id:
      "day02-dialogue-1",

    type:
      "speaking",

    title:
      "Rückfrage 1",

    instruction:
      "Du hast gesagt, dass weniger Autofahren helfen könnte. Warum?",

    response: {

      type:
        "voice",

      required:
        true,
    },

    assessment: {

      signals: [

        "spontaneity",

        "argumentation",

        "grammar_in_use",
      ],
    },
  },


  dialogueQuestion2: {

    id:
      "day02-dialogue-2",

    type:
      "speaking",

    title:
      "Rückfrage 2",

    instruction:
      "Was könnte gegen diese Lösung sprechen?",

    response: {

      type:
        "voice",

      required:
        true,
    },

    assessment: {

      signals: [

        "interaction",

        "argumentation",

        "spontaneity",
      ],
    },
  },


  dialogueQuestion3: {

    id:
      "day02-dialogue-3",

    type:
      "speaking",

    title:
      "Rückfrage 3",

    instruction:
      "Was wäre deiner Meinung nach eine realistische Lösung?",

    response: {

      type:
        "voice",

      required:
        true,
    },

    assessment: {

      signals: [

        "interaction",

        "opinion_expression",

        "fluency",
      ],
    },
  },


  /* ============================================================
   * BLOCK 9 — SPEAKING PREPARATION
   * ============================================================
   */

  speakingPreparation: {

    type:
      "teaching",

    title:
      "Dein eigener Vortrag",

    instruction: `
Jetzt bereitest du deinen eigenen Vortrag vor.

Thema:

„Was kann man gegen den Klimawandel tun?“

Erstelle nur Stichpunkte.

Kein vollständiges Manuskript.

Deine Stichpunkte sollten enthalten:

1. Einleitung
2. zwei Möglichkeiten
3. Vorteil
4. Nachteil
5. persönliche Meinung
6. Schluss
`,

    preparationMinutes:
      5,
  },


  speakingNotes: {

    id:
      "day02-speaking-notes",

    type:
      "writing",

    title:
      "Meine Stichpunkte",

    instruction:
      "Schreibe deine Stichpunkte für den Vortrag.",

    response: {

      type:
        "text",

      required:
        true,
    },

    notesOnly:
      true,

    assessment: {

      signals: [

        "presentation_structure",

        "argumentation",

        "cohesion",
      ],
    },
  },


  /* ============================================================
   * BLOCK 10 — SPEAKING EXAM
   * ============================================================
   */

  speakingExam: {

    id:
      "day02-speaking-exam",

    type:
      "speaking",

    title:
      "Sprechen Teil 1",

    instruction: `
Du hältst jetzt deinen Vortrag.

Thema:

„Was kann man gegen den Klimawandel tun?“

Sprich ungefähr vier Minuten.

Benutze nur deine Stichpunkte.

Lies keinen vollständigen Text ab.

Sprich möglichst frei.
`,

    response: {

      type:
        "voice",

      required:
        true,
    },

    targetDurationSeconds: {

      min:
        180,

      max:
        300,
    },

    feedback: {

      allowRetry:
        true,
    },

    assessment: {

      signals: [

        "task_completion",

        "presentation_structure",

        "fluency",

        "speech_rate",

        "grammar",

        "vocabulary",

        "connectors",

        "cohesion",

        "pronunciation",

        "self_correction",

        "spontaneity",
      ],

      doNotOvercorrect:
        true,
    },
  },


  /* ============================================================
   * BLOCK 11 — FOLLOW-UP QUESTIONS
   * ============================================================
   */

  speakingFollowUp1: {

    id:
      "day02-followup-1",

    type:
      "speaking",

    title:
      "Rückfrage",

    instruction:
      "Welche Maßnahme findest du persönlich am wichtigsten und warum?",

    response: {

      type:
        "voice",

      required:
        true,
    },

    assessment: {

      signals: [

        "spontaneity",

        "interaction",

        "argumentation",

        "grammar_in_use",
      ],
    },
  },


  speakingFollowUp2: {

    id:
      "day02-followup-2",

    type:
      "speaking",

    title:
      "Rückfrage",

    instruction:
      "Was sollte die Politik deiner Meinung nach verändern?",

    response: {

      type:
        "voice",

      required:
        true,
    },

    assessment: {

      signals: [

        "spontaneity",

        "interaction",

        "argumentation",

        "grammar_in_use",
      ],
    },
  },


  /* ============================================================
   * BLOCK 12 — SPEAKING FEEDBACK
   * ============================================================
   */

  speakingFeedback: {

    type:
      "instruction",

    title:
      "Dein Sprechfeedback",

    instruction: `
Das Feedback konzentriert sich auf:

1. eine Stärke,
2. einen wichtigen Verbesserungsbereich,
3. eine konkrete alternative Formulierung,
4. eine kurze Wiederholungsaufgabe.

Nicht jeder Fehler muss korrigiert werden.

Priorisiert werden Fehler, die die B2-Kommunikation,
Genauigkeit oder Natürlichkeit beeinflussen.
`,

    retry:
      true,
  },


  /* ============================================================
   * BLOCK 13 — WRITING INTRODUCTION
   * ============================================================
   */

  writingIntroduction: {

    type:
      "teaching",

    title:
      "Schreiben Teil 1",

    message: `
Jetzt wechseln wir vom Sprechen zum Schreiben.

Beim Schreiben geht es nicht darum, möglichst komplizierte
Sätze zu schreiben.

Wichtig sind:

• klare Struktur,
• passende Argumente,
• gute Verbindungen,
• angemessener Wortschatz
• und eine klare eigene Meinung.
`,
  },


  /* ============================================================
   * BLOCK 14 — WRITING MODEL
   * ============================================================
   */

  writingModel: {

    type:
      "teaching",

    title:
      "Ein guter Forumsbeitrag",

    text: `
Ich bin der Meinung, dass Klimaschutz nicht allein Aufgabe
des Staates sein sollte.

Jeder Einzelne kann im Alltag etwas verändern. Eine Möglichkeit
besteht beispielsweise darin, weniger mit dem Auto zu fahren.
Dadurch können Emissionen reduziert werden.

Allerdings ist dies nicht für alle Menschen einfach.
Auf dem Land gibt es häufig weniger öffentliche Verkehrsmittel,
sodass viele Menschen auf das Auto angewiesen sind.

Meiner Ansicht nach sollten deshalb sowohl Einzelpersonen als
auch Politik und Unternehmen Verantwortung übernehmen.

Nur wenn alle Beteiligten zusammenarbeiten, kann langfristig
etwas verändert werden.
`,

    analysis: [

      "introduction",

      "opinion",

      "argument",

      "example",

      "counterpoint",

      "conclusion",
    ],
  },


  /* ============================================================
   * BLOCK 15 — WRITING PLANNING
   * ============================================================
   */

  writingPlanning: {

    type:
      "teaching",

    title:
      "Plane deinen Beitrag",

    instruction: `
Plane deinen Forumsbeitrag zunächst in Stichpunkten.

Schreibe noch nicht den vollständigen Text.
`,

    prompts: [

      "Welche Meinung hast du?",

      "Welches Argument unterstützt deine Meinung?",

      "Welches Beispiel kannst du nennen?",

      "Welchen Nachteil oder Gegenpunkt gibt es?",

      "Wie möchtest du deinen Beitrag abschließen?",
    ],
  },


  writingPlanExercise: {

    id:
      "day02-writing-plan",

    type:
      "writing",

    title:
      "Mein Schreibplan",

    instruction:
      "Schreibe deine Antworten zu den fünf Planungspunkten als Stichpunkte.",

    response: {

      type:
        "text",

      required:
        true,
    },

    assessment: {

      signals: [

        "argumentation",

        "cohesion",

        "writing_structure",
      ],
    },
  },


  /* ============================================================
   * BLOCK 16 — WRITING PRODUCTION
   * ============================================================
   */

  writingTask: {

    id:
      "day02-writing-task",

    type:
      "writing",

    title:
      "Forumsbeitrag",

    instruction: `
Schreiben Sie einen Forumsbeitrag zum Thema:

„Was können wir im Alltag gegen den Klimawandel tun?“

Gehen Sie auf folgende Punkte ein:

• Welche Möglichkeiten gibt es?
• Welche Vorteile haben diese Möglichkeiten?
• Welche Schwierigkeiten gibt es?
• Was ist Ihre persönliche Meinung?

Schreiben Sie einen zusammenhängenden Text.

Empfohlener Umfang:

ca. 150–200 Wörter.
`,

    response: {

      type:
        "text",

      required:
        true,
    },

    imageResponse: {

      enabled:
        true,

      alternativeResponseType:
        "image",

      instruction: `
Du kannst deinen Text alternativ als gut lesbares Foto
oder als Scan deiner handschriftlichen Arbeit hochladen.

Achte darauf, dass:

• alle Wörter sichtbar sind,
• die Seite vollständig aufgenommen wurde,
• die Schrift möglichst gut lesbar ist.
`,
    },

    assessment: {

      signals: [

        "task_completion",

        "organization",

        "cohesion",

        "vocabulary",

        "grammar",

        "argumentation",

        "naturalness",
      ],

      imagePipeline: [

        "image_quality_check",

        "vision_text_extraction",

        "text_normalization",

        "language_analysis",

        "writing_assessment",
      ],

      importantRule:
        "Evaluate the language, not handwriting aesthetics.",
    },

    feedback: {

      allowRetry:
        true,
    },
  },


  /* ============================================================
   * BLOCK 17 — WRITING FEEDBACK
   * ============================================================
   */

  writingFeedback: {

    type:
      "instruction",

    title:
      "Dein Schreibfeedback",

    instruction: `
Gib maximal drei wichtige Verbesserungen.

Für jede Verbesserung:

1. zeige das Problem,
2. erkläre es kurz,
3. gib eine natürlichere Alternative.

Danach soll der Lernende eine kurze Passage
erneut formulieren.

Priorisiere Fehler, die für das aktuelle
Lernerprofil besonders relevant sind.
`,
  },


  /* ============================================================
   * BLOCK 18 — TRANSFER
   * ============================================================
   */

  transferIntroduction: {

    type:
      "teaching",

    title:
      "Transfer",

    message: `
Jetzt bekommst du ein neues, aber verwandtes Thema.

Diesmal bekommst du keine Modellantwort.

Verwende nur die Kommunikationsstruktur,
die du heute gelernt hast.
`,
  },


  transferTask: {

    id:
      "day02-transfer",

    type:
      "writing",

    title:
      "Übertrage die Struktur",

    instruction: `
Thema:

„Wie können Städte klimafreundlicher werden?“

Bereite fünf Stichpunkte vor.

Deine Stichpunkte sollten enthalten:

1. Einleitung
2. Möglichkeit
3. Vorteil
4. Problem oder Nachteil
5. persönliche Meinung
6. Schluss
`,

    response: {

      type:
        "text",

      required:
        true,
    },

    assessment: {

      signals: [

        "transfer",

        "independent_structure",

        "argumentation",
      ],
    },
  },


  /* ============================================================
   * BLOCK 19 — SHORT VOICE TRANSFER
   * ============================================================
   */

  voiceTransfer: {

    id:
      "day02-voice-transfer",

    type:
      "speaking",

    title:
      "Sprich spontan",

    instruction: `
Nimm deine Stichpunkte.

Sprich jetzt ungefähr 60–90 Sekunden über das neue Thema.

Versuche, nicht abzulesen.

Sprich frei.
`,

    response: {

      type:
        "voice",

      required:
        true,
    },

    targetDurationSeconds: {

      min:
        60,

      max:
        120,
    },

    assessment: {

      signals: [

        "transfer",

        "fluency",

        "spontaneity",

        "independent_structure",
      ],
    },
  },


  /* ============================================================
   * BLOCK 20 — ADAPTIVE REMEDIATION
   * ============================================================
   *
   * Metadata for the progression/adaptation layer.
   *
   * This is NOT itself a learner exercise.
   */

  adaptiveRemediation: {

    type:
      "instruction",

    maximumAdditionalExercises:
      3,

    rules: [

      {
        condition:
          "learner cannot structure presentation",

        action:
          "Practise the presentation blocks one at a time.",
      },

      {
        condition:
          "learner has ideas but weak connectors",

        action:
          "Run a short connector drill followed by immediate spoken reuse.",
      },

      {
        condition:
          "learner has weak grammar identified on Day 01",

        action:
          "Insert one grammar micro-exercise using climate vocabulary.",
      },

      {
        condition:
          "learner has weak vocabulary",

        action:
          "Select a small set of high-value climate vocabulary and practise it in context.",
      },

      {
        condition:
          "learner has strong writing but weak speaking",

        action:
          "Convert written arguments into short spontaneous voice responses.",
      },

      {
        condition:
          "learner has strong speaking but weak writing",

        action:
          "Convert spoken arguments into a structured written paragraph.",
      },

      {
        condition:
          "learner performs strongly",

        action:
          "Reduce scaffolding and require independent transfer.",
      },
    ],
  },


  /* ============================================================
   * BLOCK 21 — LEARNER STATE
   * ============================================================
   *
   * Metadata consumed by assessment/progression.
   */

  learnerState: {

    type:
      "instruction",

    track: [

      "presentation_structure",

      "speaking_automaticity",

      "fluency",

      "argumentation",

      "connectors",

      "grammar_in_use",

      "vocabulary",

      "pronunciation",

      "self_correction",

      "writing",

      "cohesion",

      "transfer",
    ],

    evidenceSources: [

      "guidedSpeakingIntroduction",

      "guidedSpeakingPossibilities",

      "guidedSpeakingAdvantage",

      "guidedSpeakingDisadvantage",

      "guidedSpeakingOpinion",

      "speakingExam",

      "speakingFollowUp1",

      "speakingFollowUp2",

      "writingPlanExercise",

      "writingTask",

      "transferTask",

      "voiceTransfer",
    ],

    stateUpdates: [

      "speaking_profile",

      "writing_profile",

      "grammar_in_use_profile",

      "vocabulary_profile",

      "fluency_profile",

      "priority_gaps",
    ],

    importantRule: `
Do not convert Day 02 into a permanent level score.

Record demonstrated performance and update the learner profile.
`,
  },


  /* ============================================================
   * BLOCK 22 — COMPLETION
   * ============================================================
   */

  completion: {

    type:
      "message",

    title:
      "Tag 2 ist geschafft!",

    message: `
🎉 Tag 2 ist geschafft!

Heute hast du:

✓ einen B2-Vortrag analysiert
✓ eine Präsentationsstruktur gelernt
✓ eigene Argumente entwickelt
✓ spontan gesprochen
✓ einen vollständigen Vortrag gehalten
✓ Rückfragen beantwortet
✓ einen Forumsbeitrag geschrieben
✓ Feedback verarbeitet
✓ deine Struktur auf ein neues Thema übertragen

Das Wichtigste:

Du hast heute nicht einfach einen Text gelernt.

Du hast gelernt, wie du deine eigenen Gedanken
auf Deutsch strukturieren kannst.

Morgen geht es weiter.
`,

    produces: [

      "speaking_profile",

      "writing_profile",

      "grammar_in_use_profile",

      "vocabulary_profile",

      "fluency_profile",

      "transfer_evidence",
    ],

    nextDay:
      "b2-day-03",
  },
};


export default day02;