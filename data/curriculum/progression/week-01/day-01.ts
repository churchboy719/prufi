/**
 * PRÜFI — B2 EXAM TRACK
 * DAY 01
 *
 * Theme: Umwelt & Alltag
 *
 * PURPOSE
 * -------
 * Day 01 is the entry-point diagnostic for the B2 Exam Track.
 *
 * It establishes an evidence-based baseline across:
 *
 *   - reading
 *   - listening
 *   - writing
 *   - speaking
 *   - vocabulary
 *   - grammar
 *   - cohesion
 *   - fluency
 *   - learner confidence
 *
 * IMPORTANT
 * ---------
 * Day 01 is diagnostic.
 *
 * It does not:
 *
 *   - permanently assign a CEFR level
 *   - replace formal certification
 *   - attempt to teach the whole topic
 *   - judge the learner from one answer
 *
 * The assessment and progression engines decide how the
 * collected evidence influences future learning.
 *
 * FLOW
 * ----
 *
 * orientation
 *      ↓
 * warm-up
 *      ↓
 * reading
 *      ↓
 * reading vocabulary
 *      ↓
 * listening
 *      ↓
 * language diagnostic
 *      ↓
 * writing
 *      ↓
 * speaking
 *      ↓
 * speaking follow-up
 *      ↓
 * self-reflection
 *      ↓
 * diagnostic synthesis
 *      ↓
 * feedback
 *      ↓
 * Day 2 bridge
 */

export const day01 = {

  /* ============================================================
   * META
   * ============================================================
   */

  id: "b2-day-01",

  meta: {

    day: 1,

    levelTarget: "B2",

    topic:
      "Umwelt und Alltag",

    englishTopic:
      "Environment and Everyday Life",

    previousDay:
      null,

    skills: [

      "lesen",

      "hören",

      "schreiben",

      "sprechen",

      "wortschatz",

      "grammatik",

      "comprehension",

      "production",
    ],

    examModules: [

      "Goethe B2 Lesen",

      "Goethe B2 Hören",

      "Goethe B2 Schreiben",

      "Goethe B2 Sprechen",
    ],

    estimatedMinutes:
      90,

    difficulty:
      "B2",

    purpose:
      "Establish a baseline across the four language skills before regular exam-track instruction begins.",

    coreGoal:
      "Collect reliable evidence about the learner's current ability to understand and produce German at approximately B2 level.",

    pedagogicalPrinciple:
      "Diagnose before teaching deeply.",

    assessmentPrinciple:
      "Use multiple evidence sources rather than a single score.",

    progressionPrinciple:
      "Diagnostic results inform future practice but do not independently determine the learner's permanent level.",
  },


  /* ============================================================
   * BLOCK 0 — WELCOME
   * ============================================================
   */

  welcome: {

    type:
      "message",

    message: `
Willkommen bei Prüfi! 👋

Heute beginnt dein Lernweg.

Du wirst heute keinen normalen Unterrichtstag erleben.

Wir wollen zuerst herausfinden:

Was kannst du schon?

Was fällt dir leicht?

Wo gibt es Schwierigkeiten?

Und welche Bereiche solltest du besonders trainieren?

Dafür machst du verschiedene kurze Aufgaben.

Du wirst:

📖 lesen,
🎧 hören,
✍️ schreiben,
🗣️ sprechen

und einige Sprachaufgaben bearbeiten.

Wichtig:

Heute geht es nicht darum, alles richtig zu machen.

Prüfi möchte deinen aktuellen Stand kennenlernen.

Mach deshalb die Aufgaben so selbstständig wie möglich.

Bitte benutze keine Übersetzung und keine externen Hilfsmittel,
wenn du dazu nicht ausdrücklich aufgefordert wirst.

Fehler sind heute nützlich.

Sie helfen uns zu verstehen, was du als Nächstes lernen solltest.

Bereit?

Dann beginnen wir.
`,
  },


  /* ============================================================
   * BLOCK 1 — DIAGNOSTIC ORIENTATION
   * ============================================================
   */

  diagnosticOrientation: {

    type:
      "teaching",

    title:
      "So funktioniert dein erster Tag",

    message: `
Heute schauen wir uns vier wichtige Bereiche an:

① LESEN
Du liest verschiedene Texte und beantwortest Fragen.

② HÖREN
Du hörst kurze deutsche Texte und beantwortest Fragen.

③ SCHREIBEN
Du schreibst einen eigenen zusammenhängenden Text.

④ SPRECHEN
Du beantwortest Fragen und sprichst über ein Thema.

Zusätzlich beobachtet Prüfi:

• Wortschatz
• Grammatik
• Satzverbindungen
• Verständnis
• Genauigkeit
• Flüssigkeit
• Selbstständigkeit

Du bekommst heute nicht nach jeder Aufgabe eine lange
Erklärung.

Das ist Absicht.

Prüfi möchte zuerst sehen, wie du Probleme selbstständig löst.

Nach dem diagnostischen Teil werden die Ergebnisse
zusammengeführt.
`,
  },


  /* ============================================================
   * BLOCK 2 — WARM-UP
   * ============================================================
   */

  warmup: {

    type:
      "practice",

    title:
      "Kurzer Einstieg",

    instruction: `
Beantworte die folgenden Fragen spontan.

Es gibt hier keine perfekte Antwort.

Schreibe jeweils ein bis zwei Sätze.
`,

    questions: [

      "Was bedeutet Umweltschutz für dich?",

      "Welche Umweltprobleme gibt es deiner Meinung nach in Städten?",

      "Was machst du selbst im Alltag für die Umwelt?",

      "Welche Umweltmaßnahme findest du sinnvoll?",
    ],

    responseType:
      "text",

    diagnosticSignals: [

      "lexical_range",

      "sentence_complexity",

      "grammar_control",

      "idea_generation",

      "written_fluency",
    ],
  },


  /* ============================================================
   * BLOCK 3 — READING INTRODUCTION
   * ============================================================
   */

  readingIntroduction: {

    type:
      "teaching",

    title:
      "Lesen",

    message: `
Jetzt beginnt der erste diagnostische Bereich:

📖 LESEN

Bei B2 geht es beim Lesen nicht darum, jedes einzelne Wort
zu verstehen.

Du solltest versuchen:

• wichtige Informationen zu erkennen,
• Zusammenhänge zu verstehen,
• Aussagen zu vergleichen,
• die Hauptaussage zu erkennen
• und Informationen gezielt im Text zu finden.

Lies den Text zunächst selbstständig.

Beantworte anschließend die Fragen.

Versuche nicht, jedes unbekannte Wort zu übersetzen.
`,
  },


  /* ============================================================
   * BLOCK 4 — READING TASK
   * ============================================================
   */

  readingTask: {

    type:
      "reading",

    title:
      "Lesen — Umwelt im Alltag",

    /*
     * Reading tasks use a text response at the runtime boundary.
     *
     * The submitted value is expected to be an object such as:
     *
     * {
     *   "reading-1": "...",
     *   "reading-2": "...",
     *   "reading-3": "...",
     *   "reading-4": "...",
     *   "reading-5": "..."
     * }
     *
     * The response engine normalizes this structure.
     */

    responseType:
      "text",

    text: `
Immer mehr Menschen versuchen, ihren Alltag umweltfreundlicher
zu gestalten. Dabei geht es nicht nur darum, weniger Plastik zu
verwenden. Auch die Art, wie wir uns fortbewegen, einkaufen und
Energie verbrauchen, spielt eine wichtige Rolle.

Besonders beim Verkehr gibt es unterschiedliche Möglichkeiten.
Wer kurze Strecken mit dem Fahrrad zurücklegt oder öffentliche
Verkehrsmittel benutzt, kann seinen persönlichen CO₂-Ausstoß
reduzieren. Allerdings ist dies nicht für alle Menschen gleich
einfach. In ländlichen Regionen sind Bus- und Bahnverbindungen
oft weniger gut ausgebaut als in größeren Städten.

Auch beim Einkaufen achten viele Menschen inzwischen stärker
auf Nachhaltigkeit. Sie kaufen regionale Produkte, vermeiden
unnötige Verpackungen oder versuchen, Lebensmittel nicht
wegzuwerfen. Gleichzeitig kann nachhaltiger Konsum teurer sein,
sodass sich nicht jeder Haushalt diese Entscheidungen problemlos
leisten kann.

Experten weisen deshalb darauf hin, dass Umweltschutz nicht nur
eine persönliche Aufgabe ist. Auch Städte, Unternehmen und die
Politik müssen Bedingungen schaffen, unter denen nachhaltiges
Verhalten im Alltag leichter möglich wird.
`,

    questions: [

      {
        id:
          "reading-1",

        type:
          "multiple-choice",

        question:
          "Welche Aussage entspricht dem Text?",

        options: [

          "Umweltschutz betrifft ausschließlich den privaten Konsum.",

          "Nachhaltiges Verhalten ist für alle Menschen gleich einfach.",

          "Verkehr und Konsum gehören zu den Bereichen, in denen Menschen ihren Alltag umweltfreundlicher gestalten können.",

          "Experten lehnen persönliche Maßnahmen zum Umweltschutz ab.",
        ],

        correctAnswer:
          "Verkehr und Konsum gehören zu den Bereichen, in denen Menschen ihren Alltag umweltfreundlicher gestalten können.",
      },


      {
        id:
          "reading-2",

        type:
          "multiple-choice",

        question:
          "Warum kann die Nutzung öffentlicher Verkehrsmittel schwierig sein?",

        options: [

          "Weil sie grundsätzlich teurer als Autos sind.",

          "Weil die Verbindungen besonders in ländlichen Regionen schlechter sein können.",

          "Weil sie keinen Einfluss auf den CO₂-Ausstoß haben.",

          "Weil sie nur von Unternehmen angeboten werden.",
        ],

        correctAnswer:
          "Weil die Verbindungen besonders in ländlichen Regionen schlechter sein können.",
      },


      {
        id:
          "reading-3",

        type:
          "multiple-choice",

        question:
          "Was ist ein mögliches Problem nachhaltigen Konsums?",

        options: [

          "Er ist immer verboten.",

          "Er ist nur in Großstädten möglich.",

          "Er kann für manche Haushalte teurer sein.",

          "Er führt grundsätzlich zu mehr Verpackungen.",
        ],

        correctAnswer:
          "Er kann für manche Haushalte teurer sein.",
      },


      {
        id:
          "reading-4",

        type:
          "multiple-choice",

        question:
          "Welche Position vertreten die Experten?",

        options: [

          "Nur Privatpersonen sind für Umweltschutz verantwortlich.",

          "Umweltschutz sollte abgeschafft werden.",

          "Auch politische und gesellschaftliche Rahmenbedingungen sind wichtig.",

          "Unternehmen sollten keine Verantwortung übernehmen.",
        ],

        correctAnswer:
          "Auch politische und gesellschaftliche Rahmenbedingungen sind wichtig.",
      },


      {
        id:
          "reading-5",

        type:
          "short-answer",

        question:
          "Nenne zwei Bereiche des Alltags, die im Text genannt werden.",

        /*
         * No single correctAnswer.
         *
         * This is intentionally open-ended.
         *
         * Possible semantic answers include:
         *
         *   Verkehr
         *   Einkaufen
         *   Energieverbrauch
         *   Fortbewegung
         *
         * The assessment engine should evaluate this
         * semantically rather than by exact string equality.
         */
      },
    ],

    diagnosticSignals: [

      "reading_comprehension",

      "main_idea",

      "detail_retrieval",

      "inference",

      "vocabulary_in_context",
    ],
  },


  /* ============================================================
   * BLOCK 5 — READING MICRO CHECK
   * ============================================================
   */

  readingLanguageCheck: {

    type:
      "practice",

    title:
      "Wörter im Kontext",

    instruction: `
Verstehe die folgenden Wörter aus dem Text im Kontext.

Erkläre sie möglichst mit eigenen Worten.

Versuche nicht, nur eine Übersetzung zu geben.
`,
    
    responseType:
      "text",

    items: [

      {
        word:
          "nachhaltig",

        responseType:
          "text",
      },

      {
        word:
          "ausgebaut",

        responseType:
          "text",
      },

      {
        word:
          "unnötig",

        responseType:
          "text",
      },

      {
        word:
          "Rahmenbedingungen",

        responseType:
          "text",
      },
    ],

    diagnosticSignals: [

      "lexical_comprehension",

      "paraphrasing",
    ],
  },


  /* ============================================================
   * BLOCK 6 — LISTENING INTRODUCTION
   * ============================================================
   */

  listeningIntroduction: {

    type:
      "teaching",

    title:
      "Hören",

    message: `
Jetzt kommt der zweite diagnostische Bereich:

🎧 HÖREN

Beim Hören musst du nicht jedes Wort verstehen.

Achte besonders auf:

• das Thema,
• die Hauptaussage,
• wichtige Details,
• Meinungen,
• Gründe,
• Gegensätze
• und Beispiele.

Du hörst den Text nur so oft, wie es die Aufgabe vorsieht.

Versuche zunächst, den Inhalt insgesamt zu verstehen.
`,
  },


  /* ============================================================
   * BLOCK 7 — LISTENING TASK
   * ============================================================
   */

  listeningTask: {

    type:
      "listening",

    title:
      "Hören — Nachhaltigkeit im Alltag",

    responseType:
      "text",

    audio: {

      source:
        "content/day-01/listening/environment-01",

      transcript: `
Viele Menschen möchten nachhaltiger leben, wissen aber nicht
immer, wo sie anfangen sollen.

Eine einfache Möglichkeit besteht darin, den eigenen
Energieverbrauch zu reduzieren. Schon kleine Veränderungen
können dabei eine Rolle spielen. Man kann beispielsweise
Lampen ausschalten, wenn man einen Raum verlässt, oder
elektrische Geräte nicht dauerhaft im Stand-by-Modus lassen.

Auch beim Einkaufen kann man bewusster handeln. Wer regionale
und saisonale Produkte kauft, kann Transportwege reduzieren.
Allerdings bedeutet regional nicht automatisch, dass ein Produkt
immer umweltfreundlicher ist. Auch die Art der Produktion und
der Energieverbrauch spielen eine Rolle.

Eine weitere Möglichkeit ist, weniger mit dem Auto zu fahren.
Für Menschen, die in Städten wohnen, kann das relativ einfach
sein. Auf dem Land ist die Situation oft schwieriger, weil dort
öffentliche Verkehrsmittel teilweise weniger häufig fahren.

Letztlich gibt es also nicht die eine perfekte Lösung.
Entscheidend ist vielmehr, dass jeder dort Veränderungen
vornimmt, wo sie im eigenen Alltag realistisch sind.
`,
    },

    questions: [

      {
        id:
          "listening-1",

        type:
          "multiple-choice",

        question:
          "Was ist die Hauptaussage des Beitrags?",

        options: [

          "Nur der Energieverbrauch ist für Nachhaltigkeit wichtig.",

          "Es gibt verschiedene Möglichkeiten, nachhaltiger zu leben, die je nach Situation unterschiedlich geeignet sind.",

          "Nachhaltiges Leben ist nur in Städten möglich.",

          "Regionale Produkte sind immer automatisch umweltfreundlicher.",
        ],

        correctAnswer:
          "Es gibt verschiedene Möglichkeiten, nachhaltiger zu leben, die je nach Situation unterschiedlich geeignet sind.",
      },


      {
        id:
          "listening-2",

        type:
          "multiple-choice",

        question:
          "Was wird als Beispiel für Energiesparen genannt?",

        options: [

          "Mehr elektrische Geräte kaufen.",

          "Lampen eingeschaltet lassen.",

          "Geräte nicht dauerhaft im Stand-by-Modus lassen.",

          "Nur nachts einkaufen.",
        ],

        correctAnswer:
          "Geräte nicht dauerhaft im Stand-by-Modus lassen.",
      },


      {
        id:
          "listening-3",

        type:
          "multiple-choice",

        question:
          "Warum ist weniger Autofahren auf dem Land teilweise schwieriger?",

        options: [

          "Weil Autos dort verboten sind.",

          "Weil öffentliche Verkehrsmittel teilweise weniger häufig fahren.",

          "Weil die Menschen dort mehr Energie verbrauchen.",

          "Weil regionale Produkte fehlen.",
        ],

        correctAnswer:
          "Weil öffentliche Verkehrsmittel teilweise weniger häufig fahren.",
      },


      {
        id:
          "listening-4",

        type:
          "true-false",

        statement:
          "Regionale Produkte sind laut Beitrag immer automatisch umweltfreundlicher.",

        answer:
          false,

        correctAnswer:
          false,
      },


      {
        id:
          "listening-5",

        type:
          "short-answer",

        question:
          "Was ist laut Beitrag am Ende besonders wichtig?",
      },
    ],

    diagnosticSignals: [

      "listening_comprehension",

      "main_idea",

      "detail_retrieval",

      "speaker_position",

      "implicit_meaning",
    ],
  },


  /* ============================================================
   * BLOCK 8 — LANGUAGE DIAGNOSTIC
   * ============================================================
   */

  languageDiagnostic: {

    type:
      "diagnostic-practice",

    title:
      "Sprachliche Mittel",

    instruction: `
Jetzt prüft Prüfi einige sprachliche Strukturen.

Versuche die Aufgaben ohne lange nachzudenken.

Wir wollen nicht nur wissen, ob du die richtige Antwort
kennst, sondern auch, welche Strukturen bereits sicher
funktionieren.
`,

    sections: [

      {
        id:
          "grammar-connectors",

        title:
          "Konnektoren",

        items: [

          {
            id:
              "connector-1",

            sentence:
              "Viele Menschen fahren mit dem Fahrrad, ___ sie etwas für die Umwelt tun möchten.",

            options: [

              "obwohl",

              "weil",

              "während",

              "damit",
            ],

            answer:
              "weil",
          },


          {
            id:
              "connector-2",

            sentence:
              "___ öffentliche Verkehrsmittel Vorteile haben, sind sie nicht überall gut ausgebaut.",

            options: [

              "Obwohl",

              "Damit",

              "Deshalb",

              "Sodass",
            ],

            answer:
              "Obwohl",
          },


          {
            id:
              "connector-3",

            sentence:
              "Man kann Energie sparen, ___ man elektrische Geräte nicht unnötig eingeschaltet lässt.",

            options: [

              "indem",

              "obwohl",

              "während",

              "trotz",
            ],

            answer:
              "indem",
          },
        ],
      },


      {
        id:
          "grammar-konjunktiv",

        title:
          "Konjunktiv II",

        items: [

          {
            id:
              "konjunktiv-1",

            prompt:
              "Formuliere einen Vorschlag mit „könnte“ zum Thema Umweltschutz.",

            responseType:
              "text",
          },


          {
            id:
              "konjunktiv-2",

            prompt:
              "Formuliere einen Vorschlag mit „sollte“.",

            responseType:
              "text",
          },
        ],
      },


      {
        id:
          "grammar-sentence-combination",

        title:
          "Sätze verbinden",

        items: [

          {
            id:
              "sentence-combination-1",

            prompt:
              "Verbinde die beiden Aussagen sinnvoll:\n\nViele Menschen möchten nachhaltiger leben. Sie wissen nicht immer, wie sie anfangen sollen.",

            responseType:
              "text",
          },


          {
            id:
              "sentence-combination-2",

            prompt:
              "Verbinde die beiden Aussagen mit einem passenden Konnektor:\n\nÖffentliche Verkehrsmittel sind umweltfreundlich. Sie sind nicht überall zuverlässig.",

            responseType:
              "text",
          },
        ],
      },
    ],

    diagnosticSignals: [

      "grammar_accuracy",

      "connector_control",

      "sentence_complexity",

      "productive_grammar",
    ],
  },


  /* ============================================================
   * BLOCK 9 — WRITING INTRODUCTION
   * ============================================================
   */

  writingIntroduction: {

    type:
      "teaching",

    title:
      "Schreiben",

    message: `
Jetzt kommt deine erste freie Schreibaufgabe.

Dies ist keine Schreibübung mit einem Mustertext.

Prüfi möchte sehen, wie du selbstständig einen
zusammenhängenden Text entwickelst.

Achte deshalb auf:

• eine klare Einleitung,
• deine Meinung,
• Argumente,
• Beispiele oder Erklärungen,
• passende Verbindungen
• und einen Schluss.

Versuche nicht, besonders kompliziert zu schreiben.

Schreibe so, wie du es in einer echten Prüfungssituation
selbstständig schaffen würdest.
`,
  },


  /* ============================================================
   * BLOCK 10 — WRITING TASK
   * ============================================================
   */

  writingTask: {

    type:
      "production",

    title:
      "Schreiben — Umwelt im Alltag",

    prompt: `
Sie schreiben einen Beitrag für ein Online-Forum zum Thema:

„Wie können wir im Alltag umweltfreundlicher leben?“

Schreiben Sie Ihre Meinung dazu.

Gehen Sie auf folgende Punkte ein:

• Welche Möglichkeiten gibt es?
• Welche Vorteile haben sie?
• Welche Schwierigkeiten oder Nachteile gibt es?
• Was halten Sie persönlich für besonders sinnvoll?

Schreiben Sie einen zusammenhängenden Text.

Empfohlener Umfang:

ca. 150–200 Wörter.
`,

    responseTypes: [

      "text",

      "image",
    ],

    imageSubmission: {

      enabled:
        true,

      instruction: `
Du kannst deinen Text entweder direkt eintippen
oder eine gut lesbare Aufnahme deines handgeschriebenen
Textes hochladen.

Wenn du ein Foto verwendest:

• fotografiere alle Seiten,
• achte auf gute Beleuchtung,
• halte die Seite möglichst gerade,
• stelle sicher, dass die Schrift vollständig sichtbar ist.
`,

      processingPipeline: [

        "image_quality_check",

        "vision_text_extraction",

        "text_normalization",

        "language_assessment",
      ],
    },

    assessment: {

      dimensions: [

        "task_completion",

        "text_structure",

        "cohesion",

        "vocabulary",

        "grammar",

        "argumentation",

        "naturalness",
      ],

      importantRule: `
Do not penalize handwriting quality as language ability.

Evaluate the extracted language, not the visual quality
of the handwriting.
`,
    },

    diagnosticSignals: [

      "written_production",

      "task_completion",

      "cohesion",

      "lexical_range",

      "grammatical_accuracy",

      "argumentation",
    ],
  },


  /* ============================================================
   * BLOCK 11 — SPEAKING INTRODUCTION
   * ============================================================
   */

  speakingIntroduction: {

    type:
      "teaching",

    title:
      "Sprechen",

    message: `
Jetzt kommt der letzte große diagnostische Bereich:

🗣️ SPRECHEN

Du musst heute keine perfekte Präsentation halten.

Prüfi möchte zunächst hören, wie du spontan auf Deutsch
kommunizierst.

Versuche:

• frei zu sprechen,
• deine Gedanken zu verbinden,
• Beispiele zu geben,
• deine Meinung zu erklären,
• und weiterzusprechen, auch wenn dir einmal ein Wort fehlt.

Ein kurzer Denkfehler oder eine Pause ist kein Problem.

Versuche nicht, jeden Satz sofort zu korrigieren.
`,
  },


  /* ============================================================
   * BLOCK 12 — SPEAKING TASK
   * ============================================================
   */

  speakingTask: {

    type:
      "production",

    title:
      "Sprechen — Umwelt und Alltag",

    prompt: `
Sprich ungefähr 2–3 Minuten über folgende Frage:

„Was kann jeder Einzelne tun, um die Umwelt zu schützen?“

Gehe dabei auf folgende Punkte ein:

• Was kann man im Alltag verändern?
• Welche Maßnahme findest du besonders sinnvoll?
• Welche Schwierigkeiten gibt es?
• Was sollte deiner Meinung nach die Politik tun?
`,

    responseType:
      "voice",

    targetDurationSeconds: {

      min:
        120,

      max:
        240,
    },

    evaluation: {

      categories: [

        "task_completion",

        "fluency",

        "speech_rate",

        "pausing",

        "grammar",

        "vocabulary",

        "cohesion",

        "pronunciation",

        "self_correction",

        "spontaneity",
      ],

      importantRule: `
Do not interpret every hesitation as a language error.

Distinguish:

productive thinking pauses

from

communication breakdowns.
`,
    },

    diagnosticSignals: [

      "spoken_fluency",

      "grammatical_control",

      "lexical_range",

      "cohesion",

      "pronunciation",

      "spontaneous_production",
    ],
  },


  /* ============================================================
   * BLOCK 13 — SPEAKING FOLLOW-UP
   * ============================================================
   */

  speakingFollowUp: {

    type:
      "adaptive-speaking",

    title:
      "Kurze Rückfragen",

    instruction: `
Nach deinem ersten Beitrag stellt Prüfi einige kurze
Rückfragen.

Antworte möglichst spontan.

Du musst nicht lange antworten.
`,

    questions: [

      "Welche Umweltmaßnahme ist für dich im Alltag am einfachsten?",

      "Sollte der Staat nachhaltiges Verhalten stärker fördern?",

      "Würdest du für den Umweltschutz auf bestimmte Gewohnheiten verzichten?",

      "Was ist wichtiger: persönliche Verantwortung oder politische Maßnahmen?",
    ],

    responseType:
      "voice",

    diagnosticSignals: [

      "interactive_speaking",

      "spontaneity",

      "response_latency",

      "argumentation",
    ],
  },


  /* ============================================================
   * BLOCK 14 — SELF REFLECTION
   * ============================================================
   */

  selfReflection: {

    type:
      "reflection",

    title:
      "Wie fühlte sich der erste Tag an?",

    message: `
Bevor Prüfi deine Ergebnisse zusammenführt, möchten wir
auch deine eigene Einschätzung kennen.

Es gibt hier keine richtigen oder falschen Antworten.
`,

    questions: [

      {
        id:
          "reflection-reading",

        question:
          "Wie sicher hast du dich beim Lesen gefühlt?",

        options: [

          "sehr sicher",

          "eher sicher",

          "unsicher",

          "sehr unsicher",
        ],
      },


      {
        id:
          "reflection-listening",

        question:
          "Wie sicher hast du dich beim Hören gefühlt?",

        options: [

          "sehr sicher",

          "eher sicher",

          "unsicher",

          "sehr unsicher",
        ],
      },


      {
        id:
          "reflection-writing",

        question:
          "Wie schwierig war das Schreiben?",

        options: [

          "sehr leicht",

          "eher leicht",

          "mittel",

          "schwierig",

          "sehr schwierig",
        ],
      },


      {
        id:
          "reflection-speaking",

        question:
          "Wie sicher hast du dich beim Sprechen gefühlt?",

        options: [

          "sehr sicher",

          "eher sicher",

          "unsicher",

          "sehr unsicher",
        ],
      },


      {
        id:
          "reflection-confidence",

        question:
          "Wie würdest du dein aktuelles Deutsch insgesamt einschätzen?",

        options: [

          "A2",

          "B1",

          "B1/B2",

          "B2",

          "B2/C1",

          "C1",

          "weiß ich nicht",
        ],
      },
    ],

    diagnosticSignals: [

      "self_perceived_level",

      "confidence",

      "skill_specific_confidence",

      "learner_awareness",
    ],
  },


  /* ============================================================
   * BLOCK 15 — DIAGNOSTIC ASSESSMENT
   * ============================================================
   */

  diagnosticAssessment: {

    type:
      "assessment",

    title:
      "Deine diagnostische Auswertung",

    instruction: `
Prüfi führt jetzt alle verfügbaren Informationen zusammen.

Die Auswertung basiert nicht nur auf einem einzelnen Ergebnis.

Berücksichtigt werden:

• Lesen
• Hören
• Schreiben
• Sprechen
• Wortschatz
• Grammatik
• Kohärenz
• Selbstständigkeit
• Selbsteinschätzung

Die Ergebnisse werden als Evidenz betrachtet.

Ein einzelner Fehler bedeutet nicht automatisch,
dass eine Fähigkeit schwach ist.
`,

    dimensions: {

      reading: {

        signals: [

          "reading_comprehension",

          "main_idea",

          "detail_retrieval",

          "inference",

          "vocabulary_in_context",
        ],
      },


      listening: {

        signals: [

          "listening_comprehension",

          "main_idea",

          "detail_retrieval",

          "speaker_position",

          "implicit_meaning",
        ],
      },


      writing: {

        signals: [

          "task_completion",

          "text_structure",

          "cohesion",

          "lexical_range",

          "grammatical_accuracy",

          "argumentation",
        ],
      },


      speaking: {

        signals: [

          "spoken_fluency",

          "grammatical_control",

          "lexical_range",

          "cohesion",

          "pronunciation",

          "spontaneous_production",
        ],
      },


      language: {

        signals: [

          "grammar_accuracy",

          "connector_control",

          "productive_grammar",

          "lexical_comprehension",
        ],
      },
    },

    output: {

      strengths:
        true,

      priorityGaps:
        true,

      skillProfile:
        true,

      confidenceProfile:
        true,

      recommendedFocus:
        true,

      evidence:
        true,

      levelEstimate:
        true,
    },

    importantRule: `
Do not present the estimated level as a definitive
certification result.

Use language such as:

"Deine bisherigen Leistungen sprechen dafür, dass ..."

or

"Für den Moment zeigt sich ein Schwerpunkt bei ..."

The diagnostic estimate is a learning signal,
not an official language certificate.
`,
  },


  /* ============================================================
   * BLOCK 16 — DIAGNOSTIC FEEDBACK
   * ============================================================
   */

  diagnosticFeedback: {

    type:
      "feedback",

    title:
      "Dein erster Prüfi-Stand",

    outputStructure: {

      opening:
        "short",

      strengths:
        3,

      priorityAreas:
        3,

      skillOverview:
        true,

      nextFocus:
        true,

      encouragement:
        "short",
    },

    instruction: `
Das Feedback soll dem Lernenden ein klares Bild geben,
ohne ihn mit zu vielen Korrekturen zu überfordern.

Zeige:

1. Was bereits gut funktioniert.

2. Welche drei Bereiche aktuell den größten
   Lerngewinn versprechen.

3. Wie Lesen, Hören, Schreiben und Sprechen
   ungefähr einzuschätzen sind.

4. Was als Nächstes trainiert wird.

Vermeide eine lange Fehlerliste.

Das Feedback soll handlungsorientiert sein.
`,
  },


  /* ============================================================
   * BLOCK 17 — DAY 2 BRIDGE
   * ============================================================
   */

  nextStep: {

    type:
      "transition",

    title:
      "Morgen geht es weiter",

    message: `
Heute haben wir deinen Ausgangspunkt kennengelernt.

Morgen beginnen wir mit gezieltem B2-Training.

Das erste Thema lautet:

🌍 KLIMAWANDEL

Wir konzentrieren uns dabei besonders auf:

🗣️ Sprechen Teil 1
✍️ Schreiben Teil 1

Du wirst lernen, wie du:

• einen Vortrag strukturierst,
• Argumente entwickelst,
• Vorteile und Nachteile erklärst,
• deine Meinung ausdrückst,
• einen Forumsbeitrag schreibst
• und deine Gedanken immer freier formulierst.

Deine heutigen Ergebnisse helfen Prüfi dabei,
die nächsten Aufgaben sinnvoll einzuordnen.

Bis morgen!
`,
  },


  /* ============================================================
   * BLOCK 18 — RESPONSE CONTRACT
   * ============================================================
   */

  responseContract: {

    supportedResponseTypes: [

      "text",

      "voice",

      "image",

      "choice",

      "multi-select",

      "true-false",
    ],

    imageResponses: {

      enabled:
        true,

      useCases: [

        "handwritten writing submission",
      ],

      pipeline: [

        "image_quality_check",

        "vision_text_extraction",

        "text_normalization",

        "language_assessment",
      ],
    },

    voiceResponses: {

      enabled:
        true,

      pipeline: [

        "audio_quality_check",

        "speech_to_text",

        "speech_analysis",

        "fluency_analysis",

        "pronunciation_analysis",
      ],
    },
  },


  /* ============================================================
   * BLOCK 19 — COMPLETION
   * ============================================================
   */

  completion: {

    type:
      "session-complete",

    requiredEvidence: [

      "reading",

      "listening",

      "writing",

      "speaking",

      "self_reflection",
    ],

    produces: [

      "diagnostic_profile",

      "skill_evidence",

      "priority_gaps",

      "recommended_focus",

      "initial_level_estimate",
    ],

    progressionTarget:
      "b2-day-02",
  },
};