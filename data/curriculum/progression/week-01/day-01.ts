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
 * The live B2 Day 01 path is day-01-lesen-hoeren.ts.
 * This file is kept as the four-skill diagnostic.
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
  /**
   * ============================================================
   * META
   * ============================================================
   */

  id: "b2-day-01",

  meta: {
    day: 1,

    levelTarget: "B2",

    topic: "Umwelt und Alltag",

    englishTopic: "Environment and Everyday Life",

    previousDay: null,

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

    estimatedMinutes: 90,

    difficulty: "B2",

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

  /**
   * ============================================================
   * BLOCK 0 — WELCOME
   * ============================================================
   */

  welcome: {
    type: "message",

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

  /**
   * ============================================================
   * BLOCK 1 — DIAGNOSTIC ORIENTATION
   * ============================================================
   */

  diagnosticOrientation: {
    type: "message",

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

  /**
   * ============================================================
   * BLOCK 2 — WARM-UP
   * ============================================================
   */

  warmup: {
    exercise: {
      id: "b2-day01-warmup",

      type: "short-answer",

      track: "PRUFI",

      title: "Kurzer Einstieg",

      instruction: `
Beantworte die folgenden Fragen spontan.

Es gibt hier keine perfekte Antwort.

Schreibe jeweils ein bis zwei Sätze.
`,

      contentType: "text",

      content: {
        questions: [
          "Was bedeutet Umweltschutz für dich?",

          "Welche Umweltprobleme gibt es deiner Meinung nach in Städten?",

          "Was machst du selbst im Alltag für die Umwelt?",

          "Welche Umweltmaßnahme findest du sinnvoll?",
        ],
      },

      difficulty: "standard",

      response: {
        type: "text",

        required: true,

        text: {
          minWords: 8,
          maxWords: 160,
        },
      },

      assessment: {
        signals: [
          "lexical_range",
          "sentence_complexity",
          "grammar_control",
          "idea_generation",
          "written_fluency",
        ],

        scored: false,

        contributesToLearnerState: true,
      },

      feedback: {
        enabled: true,

        style: "supportive",

        allowRetry: true,

        maxCorrections: 2,
      },
    },
  },

  /**
   * ============================================================
   * BLOCK 3 — READING INTRODUCTION
   * ============================================================
   */

  readingIntroduction: {
    type: "message",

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

  /**
   * ============================================================
   * BLOCK 4 — READING TASK
   * ============================================================
   */

  readingTask: {
    exercise: {
      id: "b2-day01-reading",

      type: "reading",

      track: "PRUFI",

      title: "Lesen — Umwelt im Alltag",

      instruction: `
Lies den Text aufmerksam und beantworte anschließend
die Fragen.

Versuche, die Informationen aus dem Text zu erschließen,
anstatt einzelne Wörter isoliert zu übersetzen.
`,

      contentType: "mixed",

      content: {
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
            id: "reading-1",

            type: "multiple-choice",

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
            id: "reading-2",

            type: "multiple-choice",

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
            id: "reading-3",

            type: "multiple-choice",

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
            id: "reading-4",

            type: "multiple-choice",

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
            id: "reading-5",

            type: "short-answer",

            question:
              "Nenne zwei Bereiche des Alltags, die im Text genannt werden.",
          },
        ],
      },

      difficulty: "standard",

      response: {
        type: "text",

        required: true,

        text: {
          minWords: 5,
          maxWords: 200,
        },
      },

      assessment: {
        signals: [
          "reading_comprehension",
          "main_idea",
          "detail_retrieval",
          "inference",
          "vocabulary_in_context",
        ],

        scored: true,

        contributesToLearnerState: true,
      },

      feedback: {
        enabled: true,

        style: "supportive",

        allowRetry: true,

        maxCorrections: 2,
      },
    },
  },

  /**
   * ============================================================
   * BLOCK 5 — READING MICRO CHECK
   * ============================================================
   */

  readingLanguageCheck: {
    exercise: {
      id: "b2-day01-reading-vocabulary",

      type: "vocabulary",

      track: "PRUFI",

      title: "Wörter im Kontext",

      instruction: `
Verstehe die folgenden Wörter aus dem Text im Kontext.

Erkläre sie möglichst mit eigenen Worten.

Versuche nicht, nur eine Übersetzung zu geben.
`,

      contentType: "text",

      content: {
        items: [
          {
            id: "vocabulary-1",
            word: "nachhaltig",
          },

          {
            id: "vocabulary-2",
            word: "ausgebaut",
          },

          {
            id: "vocabulary-3",
            word: "unnötig",
          },

          {
            id: "vocabulary-4",
            word: "Rahmenbedingungen",
          },
        ],
      },

      difficulty: "standard",

      response: {
        type: "text",

        required: true,

        text: {
          minWords: 4,
          maxWords: 100,
        },
      },

      assessment: {
        signals: [
          "lexical_comprehension",
          "paraphrasing",
        ],

        scored: false,

        contributesToLearnerState: true,
      },
    },
  },

  /**
   * ============================================================
   * BLOCK 6 — LISTENING INTRODUCTION
   * ============================================================
   */

  listeningIntroduction: {
    type: "message",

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

  /**
   * ============================================================
   * BLOCK 7 — LISTENING TASK
   * ============================================================
   */

  listeningTask: {
    exercise: {
      id: "b2-day01-listening",

      type: "listening",

      track: "PRUFI",

      title: "Hören — Nachhaltigkeit im Alltag",

      instruction: `
Höre den Beitrag aufmerksam.

Versuche zuerst die Hauptaussage zu verstehen und
achte anschließend auf wichtige Details.
`,

      contentType: "mixed",

      content: {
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
            id: "listening-1",

            type: "multiple-choice",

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
            id: "listening-2",

            type: "multiple-choice",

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
            id: "listening-3",

            type: "multiple-choice",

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
            id: "listening-4",

            type: "true-false",

            statement:
              "Regionale Produkte sind laut Beitrag immer automatisch umweltfreundlicher.",

            answer: false,

            correctAnswer: false,
          },

          {
            id: "listening-5",

            type: "short-answer",

            question:
              "Was ist laut Beitrag am Ende besonders wichtig?",
          },
        ],
      },

      difficulty: "standard",

      response: {
        type: "text",

        required: true,

        text: {
          minWords: 5,
          maxWords: 200,
        },
      },

      assessment: {
        signals: [
          "listening_comprehension",
          "main_idea",
          "detail_retrieval",
          "speaker_position",
          "implicit_meaning",
        ],

        scored: true,

        contributesToLearnerState: true,
      },
    },
  },

  /**
   * ============================================================
   * BLOCK 8 — LANGUAGE DIAGNOSTIC
   * ============================================================
   */

  languageDiagnostic: {
    exercise: {
      id: "b2-day01-language-diagnostic",

      type: "grammar",

      track: "PRUFI",

      title: "Sprachliche Mittel",

      instruction: `
Jetzt prüft Prüfi einige sprachliche Strukturen.

Versuche die Aufgaben ohne lange nachzudenken.

Wir wollen nicht nur wissen, ob du die richtige Antwort
kennst, sondern auch, welche Strukturen bereits sicher
funktionieren.
`,

      contentType: "mixed",

      content: {
        sections: [
          {
            id: "grammar-connectors",

            title: "Konnektoren",

            items: [
              {
                id: "connector-1",

                type: "choice",

                sentence:
                  "Viele Menschen fahren mit dem Fahrrad, ___ sie etwas für die Umwelt tun möchten.",

                options: [
                  "obwohl",
                  "weil",
                  "während",
                  "damit",
                ],

                correctAnswer: "weil",
              },

              {
                id: "connector-2",

                type: "choice",

                sentence:
                  "___ öffentliche Verkehrsmittel Vorteile haben, sind sie nicht überall gut ausgebaut.",

                options: [
                  "Obwohl",
                  "Damit",
                  "Deshalb",
                  "Sodass",
                ],

                correctAnswer: "Obwohl",
              },

              {
                id: "connector-3",

                type: "choice",

                sentence:
                  "Man kann Energie sparen, ___ man elektrische Geräte nicht unnötig eingeschaltet lässt.",

                options: [
                  "indem",
                  "obwohl",
                  "während",
                  "trotz",
                ],

                correctAnswer: "indem",
              },
            ],
          },

          {
            id: "grammar-konjunktiv",

            title: "Konjunktiv II",

            items: [
              {
                id: "konjunktiv-1",

                type: "short-answer",

                prompt:
                  "Formuliere einen Vorschlag mit „könnte“ zum Thema Umweltschutz.",
              },

              {
                id: "konjunktiv-2",

                type: "short-answer",

                prompt:
                  "Formuliere einen Vorschlag mit „sollte“.",
              },
            ],
          },

          {
            id: "grammar-sentence-combination",

            title: "Sätze verbinden",

            items: [
              {
                id: "sentence-combination-1",

                type: "short-answer",

                prompt:
                  "Verbinde die beiden Aussagen sinnvoll:\n\nViele Menschen möchten nachhaltiger leben. Sie wissen nicht immer, wie sie anfangen sollen.",
              },

              {
                id: "sentence-combination-2",

                type: "short-answer",

                prompt:
                  "Verbinde die beiden Aussagen mit einem passenden Konnektor:\n\nÖffentliche Verkehrsmittel sind umweltfreundlich. Sie sind nicht überall zuverlässig.",
              },
            ],
          },
        ],
      },

      difficulty: "standard",

      response: {
        type: "text",

        required: true,

        text: {
          minWords: 10,
          maxWords: 250,
        },
      },

      assessment: {
        signals: [
          "grammar_accuracy",
          "connector_control",
          "sentence_complexity",
          "productive_grammar",
        ],

        scored: true,

        contributesToLearnerState: true,
      },
    },
  },

  /**
   * ============================================================
   * BLOCK 9 — WRITING INTRODUCTION
   * ============================================================
   */

  writingIntroduction: {
    type: "message",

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

  /**
   * ============================================================
   * BLOCK 10 — WRITING TASK
   * ============================================================
   */

  writingTask: {
    exercise: {
      id: "b2-day01-writing",

      type: "writing",

      track: "PRUFI",

      title: "Schreiben — Umwelt im Alltag",

      instruction: `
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

      contentType: "text",

      content: {
        prompt:
          "Wie können wir im Alltag umweltfreundlicher leben?",
      },

      difficulty: "challenging",

      response: {
        type: "text",

        required: true,

        text: {
          minWords: 120,
          maxWords: 250,
        },
      },

      assessment: {
        signals: [
          "written_production",
          "task_completion",
          "cohesion",
          "lexical_range",
          "grammatical_accuracy",
          "argumentation",
        ],

        scored: true,

        contributesToLearnerState: true,
      },

      feedback: {
        enabled: true,

        style: "detailed",

        allowRetry: true,

        maxCorrections: 3,
      },

      adaptive: {
        enabled: false,
      },
    },
  },

  /**
   * ============================================================
   * BLOCK 11 — SPEAKING INTRODUCTION
   * ============================================================
   */

  speakingIntroduction: {
    type: "message",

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

  /**
   * ============================================================
   * BLOCK 12 — SPEAKING TASK
   * ============================================================
   */

  
 
speakingTask: {
  exercise: {
    id: "b2-day01-speaking",
    type: "speaking",
    track: "PRUFI",
    title: "Sprechen — Umwelt und Alltag",
    instruction: `
Thema:
„Was kann jeder Einzelne tun, um die Umwelt zu schützen?“

Gehe auf folgende Punkte ein:

• Was kann man im Alltag verändern?
• Welche Maßnahme findest du besonders sinnvoll?
• Welche Schwierigkeiten gibt es?
• Was sollte deiner Meinung nach die Politik tun?

Strukturiere deinen Vortrag klar. Begründe deine Meinung und verwende passende Beispiele.

Verwende Verbindungen wie „erstens“, „außerdem“, „einerseits … andererseits“ und „meiner Meinung nach“.

Nimm deinen Vortrag als Audio auf. Sprich möglichst zusammenhängend und achte auf eine klare Struktur.
`,
    contentType: "text",
    content: {
      prompt:
        "Was kann jeder Einzelne tun, um die Umwelt zu schützen?",
      targetDurationSeconds: {
        min: 120,
        max: 240,
      },
    },
    difficulty: "challenging",
    response: {
      type: "voice",
      required: true,
      voice: {
        minDurationSeconds: 30,
        maxDurationSeconds: 180,
      },
    },
    assessment: {
      signals: [
        "task_completion",
        "argumentation",
        "cohesion",
        "lexical_range",
        "grammatical_accuracy",
      ],
      scored: true,
      contributesToLearnerState: true,
    },
    feedback: {
      enabled: true,
      style: "supportive",
      allowRetry: true,
      maxCorrections: 2,
    },
    adaptive: {
      enabled: false,
    },
  },
},

  /**
   * ============================================================
   * BLOCK 13 — SPEAKING FOLLOW-UP
   * ============================================================
   */

 
  speakingFollowUp: {
    exercise: {
      id: "b2-day01-speaking-followup",
      type: "conversation",
      track: "PRUFI",
      title: "Kurze Rückfragen — schriftliche Simulation",
      instruction: `
Beantworte die folgenden Rückfragen in eigenen Worten.

Schreibe zu jeder Frage ein bis drei Sätze. Begründe deine Meinung möglichst mit einem Beispiel.
`,
      contentType: "text",
      content: {
        questions: [
          {
            id: "speaking-followup-1",
            question:
              "Welche Umweltmaßnahme ist für dich im Alltag am einfachsten?",
          },
          {
            id: "speaking-followup-2",
            question:
              "Sollte der Staat nachhaltiges Verhalten stärker fördern?",
          },
          {
            id: "speaking-followup-3",
            question:
              "Würdest du für den Umweltschutz auf bestimmte Gewohnheiten verzichten?",
          },
          {
            id: "speaking-followup-4",
            question:
              "Was ist wichtiger: persönliche Verantwortung oder politische Maßnahmen?",
          },
        ],
      },
      difficulty: "standard",
      response: {
        type: "text",
        required: true,
        text: {
          minWords: 10,
          maxWords: 200,
        },
      },
      assessment: {
        signals: [
          "argumentation",
          "cohesion",
          "lexical_range",
          "grammatical_accuracy",
        ],
        scored: true,
        contributesToLearnerState: true,
      },
      feedback: {
        enabled: true,
        style: "supportive",
        allowRetry: true,
        maxCorrections: 2,
      },
    },
  },

  /**
   * ============================================================
   * BLOCK 14 — SELF REFLECTION
   * ============================================================
   */

  selfReflection: {
    exercise: {
      id: "b2-day01-self-reflection",

      type: "choice",

      track: "PRUFI",

      title: "Wie fühlte sich der erste Tag an?",

      instruction: `
Bevor Prüfi deine Ergebnisse zusammenführt, möchten wir
auch deine eigene Einschätzung kennen.

Es gibt hier keine richtigen oder falschen Antworten.
`,

      contentType: "mixed",

      content: {
        questions: [
          {
            id: "reflection-reading",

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
            id: "reflection-listening",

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
            id: "reflection-writing",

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
            id: "reflection-speaking",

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
            id: "reflection-confidence",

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
      },

      difficulty: "standard",

      response: {
        type: "choice",

        required: true,
      },

      assessment: {
        signals: [
          "self_perceived_level",
          "confidence",
          "skill_specific_confidence",
          "learner_awareness",
        ],

        scored: false,

        contributesToLearnerState: true,
      },
    },
  },

  /**
   * ============================================================
   * BLOCK 15 — DIAGNOSTIC ASSESSMENT
   * ============================================================
   */

  diagnosticAssessment: {
    type: "message",

    message: `
Deine diagnostische Auswertung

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

Prüfi verwendet mehrere Beobachtungen, um dein Lernprofil
aufzubauen.
`,
  },

  /**
   * ============================================================
   * BLOCK 16 — DIAGNOSTIC FEEDBACK
   * ============================================================
   */

  diagnosticFeedback: {
    type: "message",

    message: `
Dein erster Prüfi-Stand

Prüfi erstellt aus deinen bisherigen Ergebnissen ein
persönliches Lernprofil.

Das Feedback zeigt:

1. Was bereits gut funktioniert.

2. Welche drei Bereiche aktuell den größten
   Lerngewinn versprechen.

3. Wie Lesen, Hören, Schreiben und Sprechen
   ungefähr einzuschätzen sind.

4. Was als Nächstes trainiert wird.

Das Feedback soll dich nicht mit einer langen Fehlerliste
überfordern.

Es soll dir zeigen, was du als Nächstes konkret trainieren
solltest.
`,
  },

  /**
   * ============================================================
   * BLOCK 17 — DAY 2 BRIDGE
   * ============================================================
   */

  nextStep: {
    type: "message",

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

  /**
   * ============================================================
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
      enabled: true,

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
      enabled: true,

      pipeline: [
        "audio_quality_check",
        "speech_to_text",
        "speech_analysis",
        "fluency_analysis",
        "pronunciation_analysis",
      ],
    },
  },

  /**
   * ============================================================
   * BLOCK 19 — COMPLETION
   * ============================================================
   */

  completion: {
    type: "session-complete",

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

    progressionTarget: "b2-day-02",
  },
} as const;