// curriculum/b2/day-01.ts

/**
 * PRÜFI — B2 EXAM TRACK
 * DAY 01
 *
 * Topic: Umweltverschmutzung
 * English: Environmental Pollution
 *
 * Day 1 has two purposes:
 *
 * 1. BASELINE
 *    Establish what the learner already knows before teaching.
 *
 * 2. LEARNING
 *    Begin the actual B2 curriculum through Lesen + Hören.
 *
 * IMPORTANT:
 * The diagnostic is NOT the lesson.
 * Its purpose is to create learner-state data that Prüfi can use
 * throughout the rest of the curriculum.
 */

export const day01 = {
  id: "b2-day-01",

  meta: {
    day: 1,
    levelTarget: "B2",
    topic: "Umweltverschmutzung",
    englishTopic: "Environmental Pollution",

    skills: [
      "diagnostic",
      "lesen",
      "hören",
    ],

    nextDayFocus: "Ausdruck und aktive Sprachverwendung",

    pedagogicalPrinciple:
      "Diagnose first, teach second. The learner's existing knowledge should influence future exercises without blocking progress."
  },

  /**
   * ------------------------------------------------------------
   * BLOCK 0 — WELCOME
   * ------------------------------------------------------------
   */

  welcome: {
    type: "message",

    message: `
Willkommen zu Tag 1 von Prüfi! 👋

Heute beginnen wir mit unserem ersten B2-Thema:

🌱 UMWELTVERSCHMUTZUNG

Bevor wir mit der eigentlichen Lektion beginnen, möchten wir
kurz herausfinden, was du bereits kannst.

Keine Angst: Das ist keine Prüfung und du kannst hier nichts
„durchfallen“.

Wir möchten nur verstehen:

• Was kennst du bereits?
• Welche Grammatik ist dir vertraut?
• Wo fühlst du dich sicher?
• Wo braucht Prüfi dich in den nächsten Tagen stärker zu unterstützen?

Danach beginnen wir direkt mit der heutigen Lektion.

Bereit? Dann starten wir.
`
  },

  /**
   * ------------------------------------------------------------
   * BLOCK 1 — GRAMMAR FAMILIARITY DIAGNOSTIC
   * ------------------------------------------------------------
   */

  diagnostic: {

    introduction: {
      type: "message",

      message: `
Bevor wir starten, möchten wir wissen, welche grammatischen
Strukturen dir bereits bekannt sind.

Lies die folgende Liste und antworte nur mit den Nummern
der Strukturen, die du kennst oder mit denen du schon gearbeitet hast.

Du musst sie nicht perfekt beherrschen.

Beispiel:

1, 2, 4, 7

Das bedeutet: Diese vier Strukturen sind dir bekannt.
`
    },

    grammarTopics: [
      {
        id: "main_sentence_structure",
        number: 1,
        label: "Hauptsatz / Grundlegende Satzstruktur",
        examples: [
          "Ich lerne Deutsch.",
          "Heute lerne ich Deutsch.",
          "Ich lerne heute Deutsch."
        ],
        diagnosticLevel: "basic"
      },

      {
        id: "subordinate_clauses",
        number: 2,
        label: "Nebensätze und Verbposition",
        examples: [
          "Ich lerne Deutsch, weil ich in Deutschland lebe.",
          "Obwohl es regnet, gehe ich spazieren."
        ],
        diagnosticLevel: "basic"
      },

      {
        id: "cases",
        number: 3,
        label: "Nominativ, Akkusativ und Dativ",
        examples: [
          "Der Mann kauft einen Computer.",
          "Ich helfe dem Mann."
        ],
        diagnosticLevel: "basic"
      },

      {
        id: "perfect_past",
        number: 4,
        label: "Perfekt und Präteritum",
        examples: [
          "Ich habe gestern gearbeitet.",
          "Ich war gestern zu Hause."
        ],
        diagnosticLevel: "basic"
      },

      {
        id: "plusquamperfekt",
        number: 5,
        label: "Plusquamperfekt",
        examples: [
          "Nachdem ich gegessen hatte, ging ich spazieren."
        ],
        diagnosticLevel: "intermediate"
      },

      {
        id: "modal_verbs",
        number: 6,
        label: "Modalverben",
        examples: [
          "Wir müssen etwas verändern.",
          "Man sollte weniger Plastik verwenden."
        ],
        diagnosticLevel: "basic"
      },

      {
        id: "konjunktiv_ii",
        number: 7,
        label: "Konjunktiv II",
        examples: [
          "Ich würde öfter mit dem Fahrrad fahren.",
          "Man könnte weniger Plastik verwenden."
        ],
        diagnosticLevel: "intermediate"
      },

      {
        id: "passive_voice",
        number: 8,
        label: "Passiv",
        examples: [
          "Plastik wird recycelt.",
          "Viele Produkte werden aus Kunststoff hergestellt."
        ],
        diagnosticLevel: "intermediate"
      },

      {
        id: "relative_clauses",
        number: 9,
        label: "Relativsätze",
        examples: [
          "Das ist ein Problem, das uns alle betrifft."
        ],
        diagnosticLevel: "intermediate"
      },

      {
        id: "connectors",
        number: 10,
        label: "Konnektoren und Verbindungen von Ideen",
        examples: [
          "deshalb",
          "dennoch",
          "während",
          "obwohl",
          "einerseits ... andererseits"
        ],
        diagnosticLevel: "intermediate"
      },

      {
        id: "konjunktiv_i_indirect_speech",
        number: 11,
        label: "Konjunktiv I / indirekte Rede",
        examples: [
          "Der Experte sagt, die Situation sei ernst."
        ],
        diagnosticLevel: "advanced-awareness"
      }
    ],

    response: {
      type: "multiSelect",
      instruction:
        "Welche dieser Strukturen kennst du bereits? Schreibe die Nummern.",
      allowEmpty: true
    },

    /**
     * ----------------------------------------------------------
     * SELF-RATING
     * ----------------------------------------------------------
     */

    selfRating: {
      trigger: "after-grammar-selection",

      ifSelected: {
        message: `
Danke!

Jetzt möchten wir noch genauer wissen, wie sicher du dich
bei den ausgewählten Themen fühlst.

Bewerte jedes ausgewählte Thema von 1 bis 10:

1 = Ich kenne den Begriff kaum.
5 = Ich kenne die Struktur, bin aber oft unsicher.
10 = Ich kann die Struktur sicher verwenden.

Beispiel:

Nebensätze: 7
Fälle: 5
Perfekt/Präteritum: 8

Bewerte bitte nur die Themen, die du vorher ausgewählt hast.
`
      },

      ifNoneSelected: {
        message: `
Kein Problem. ❤️

Wenn dir keine dieser Strukturen bekannt vorkommt, bedeutet
das nicht, dass du hier nicht richtig bist.

Prüfi ist genau dafür da, dich Schritt für Schritt aufzubauen.

Wir beginnen trotzdem mit unserem heutigen Thema und
entwickeln deine Grammatik während des Lernens weiter.

Lass uns anfangen!
`
      },

      ratingScale: {
        min: 1,
        max: 10,
        labels: {
          1: "Kaum bekannt",
          5: "Teilweise sicher",
          10: "Sehr sicher"
        }
      }
    },

    /**
     * ----------------------------------------------------------
     * MICRO VALIDATION
     * ----------------------------------------------------------
     *
     * The learner's self-rating is not treated as fact.
     * Prüfi performs a very small validation.
     */

    validation: {
      purpose:
        "Compare learner self-perception with actual performance.",

      rule:
        "Generate 1–2 short recognition/fill-gap tasks for each selected grammar area.",

      maximumQuestionsPerTopic: 2,

      examples: {
        main_sentence_structure: [
          {
            type: "word_order",
            prompt:
              "Ordne die Wörter zu einem korrekten Satz: heute / ich / Deutsch / lerne",
            answer: "Heute lerne ich Deutsch."
          }
        ],

        subordinate_clauses: [
          {
            type: "fill_gap",
            prompt:
              "Ich fahre mit dem Fahrrad, weil es __________.",
            acceptableAnswers: [
              "umweltfreundlich ist"
            ]
          }
        ],

        cases: [
          {
            type: "multiple_choice",
            prompt:
              "Ich helfe ___ Umwelt.",
            options: [
              "die",
              "der",
              "den"
            ],
            answer: "der"
          }
        ],

        perfect_past: [
          {
            type: "fill_gap",
            prompt:
              "Gestern __________ ich viel Plastik gesammelt.",
            acceptableAnswers: [
              "habe"
            ]
          }
        ],

        plusquamperfekt: [
          {
            type: "fill_gap",
            prompt:
              "Nachdem wir den Müll __________, gingen wir nach Hause.",
            acceptableAnswers: [
              "gesammelt hatten"
            ]
          }
        ],

        modal_verbs: [
          {
            type: "fill_gap",
            prompt:
              "Wir __________ weniger Plastik verwenden.",
            acceptableAnswers: [
              "sollten",
              "müssen",
              "können"
            ]
          }
        ],

        konjunktiv_ii: [
          {
            type: "multiple_choice",
            prompt:
              "Ich __________ häufiger mit dem Fahrrad fahren, wenn ich mehr Zeit hätte.",
            options: [
              "würde",
              "werde",
              "wurde"
            ],
            answer: "würde"
          }
        ],

        passive_voice: [
          {
            type: "multiple_choice",
            prompt:
              "Viele Plastikflaschen __________ recycelt.",
            options: [
              "werden",
              "haben",
              "sind"
            ],
            answer: "werden"
          }
        ],

        relative_clauses: [
          {
            type: "fill_gap",
            prompt:
              "Das ist ein Problem, __________ uns alle betrifft.",
            acceptableAnswers: [
              "das"
            ]
          }
        ],

        connectors: [
          {
            type: "multiple_choice",
            prompt:
              "Viele Menschen wollen weniger Plastik benutzen. _________kaufen sie weiterhin Produkte mit viel Verpackung.",
            options: [
              "Trotzdem",
              "Deshalb",
              "Weil"
            ],
            answer: "Trotzdem"
          }
        ],

        konjunktiv_i_indirect_speech: [
          {
            type: "multiple_choice",
            prompt:
              "Der Experte sagt, die Situation __________ ernst.",
            options: [
              "sei",
              "ist",
              "war"
            ],
            answer: "sei"
          }
        ]
      }
    },

    /**
     * Data that should eventually be written to learner state.
     */

    stateOutput: {
      fields: [
        "knownGrammarTopics",
        "selfReportedGrammarStrength",
        "validatedGrammarStrength",
        "diagnosticConfidence",
        "grammarGaps"
      ],

      instruction:
        "Never use the diagnostic score as a fixed CEFR level. Use it as one signal for adaptive learning."
    }
  },

  /**
   * ------------------------------------------------------------
   * BLOCK 2 — TRANSITION INTO REAL LESSON
   * ------------------------------------------------------------
   */

  lessonIntroduction: {
    type: "message",

    message: `
Sehr gut.

Jetzt ist die Diagnose abgeschlossen.

Ab jetzt beginnt die eigentliche Lektion.

━━━━━━━━━━━━━━━━━━
TAG 1
🌱 UMWELTVERSCHMUTZUNG
━━━━━━━━━━━━━━━━━━

Heute konzentrieren wir uns auf zwei Fähigkeiten:

📖 LESEN
🎧 HÖREN

Wir werden dabei nicht einfach nur Wörter auswendig lernen.

Du wirst lernen, einen deutschen Text zu verstehen,
Gedanken eines Autors zu erkennen und wichtige Informationen
aus einem gesprochenen Text herauszufiltern.

Genau diese Fähigkeiten brauchst du später auch auf B2.
`
  },

  /**
   * ------------------------------------------------------------
   * BLOCK 3 — LESEN
   * ------------------------------------------------------------
   */

  lesen: {

    objective: [
      "Globales Textverständnis",
      "Satzverständnis",
      "Paraphrasieren",
      "Wortschatz aus Kontext erschließen",
      "Meinung und Argument erkennen"
    ],

    /**
     * FIRST TEXT
     *
     * Original Prüfi content.
     * B2-style, not copied from an exam.
     */

    text1: {
      title: "Umweltverschmutzung beginnt im Alltag",

      author: "Prüfi – Originaltext",

      text: `
Umweltverschmutzung wird häufig mit großen Fabriken, Autos oder
Kraftwerken verbunden. Dabei beginnt das Problem oft viel näher an
unserem eigenen Alltag. Jeden Tag kaufen Menschen Produkte, die
aufwendig verpackt sind, benutzen Einwegartikel und werfen Dinge weg,
die eigentlich noch verwendet werden könnten.

Besonders problematisch ist Plastik. Viele Kunststoffprodukte werden
nur wenige Minuten benutzt, bleiben aber über Jahrzehnte in der Umwelt.
Wenn Plastik nicht richtig entsorgt wird, kann es in Flüsse und Meere
gelangen und dort Tiere und ganze Ökosysteme gefährden.

Natürlich kann eine einzelne Person die Umweltverschmutzung nicht
allein lösen. Trotzdem kann jeder Mensch einen Beitrag leisten. Wer
beispielsweise häufiger öffentliche Verkehrsmittel benutzt, weniger
Einwegprodukte kauft und Abfälle richtig trennt, kann seinen persönlichen
Umwelteinfluss reduzieren.

Entscheidend ist deshalb nicht nur, was Unternehmen und Regierungen
tun. Auch unser tägliches Konsumverhalten spielt eine wichtige Rolle.
`
    },

    /**
     * STEP 1 — READ FIRST
     */

    firstRead: {
      instruction: `
Lies den gesamten Text zunächst einmal in Ruhe.

Benutze noch kein Wörterbuch.

Versuche zuerst, die allgemeine Bedeutung zu verstehen.
`
    },

    /**
     * STEP 2 — SENTENCE BREAKDOWN
     */

    sentenceBreakdown: [
      {
        sentenceId: 1,
        text:
          "Umweltverschmutzung wird häufig mit großen Fabriken, Autos oder Kraftwerken verbunden.",

        task: {
          type: "paraphrase",
          prompt:
            "Wie würdest du diesen Satz mit einfacheren deutschen Wörtern ausdrücken?"
        },

        fallback: {
          type: "translation",
          prompt:
            "Was bedeutet dieser Satz in deiner eigenen Sprache?"
        },

        learningFocus: [
          "werden + Partizip II",
          "mit + Dativ",
          "Wortschatz: Umweltverschmutzung"
        ]
      },

      {
        sentenceId: 2,
        text:
          "Dabei beginnt das Problem oft viel näher an unserem eigenen Alltag.",

        task: {
          type: "meaning",
          prompt:
            "Was meint der Autor mit „viel näher an unserem eigenen Alltag“?"
        },

        alternativeTask: {
          type: "paraphrase",
          prompt:
            "Formuliere den Satz einfacher auf Deutsch."
        }
      },

      {
        sentenceId: 3,
        text:
          "Jeden Tag kaufen Menschen Produkte, die aufwendig verpackt sind, benutzen Einwegartikel und werfen Dinge weg, die eigentlich noch verwendet werden könnten.",

        task: {
          type: "paraphrase",
          prompt:
            "Kannst du diesen langen Satz in zwei oder drei einfachere Sätze umformulieren?"
        },

        learningFocus: [
          "Relativsatz",
          "Passiv",
          "Modalität mit könnten",
          "Satzstruktur"
        ]
      },

      {
        sentenceId: 4,
        text:
          "Viele Kunststoffprodukte werden nur wenige Minuten benutzt, bleiben aber über Jahrzehnte in der Umwelt.",

        task: {
          type: "comprehension",
          prompt:
            "Warum ist Plastik laut diesem Satz problematisch?"
        },

        alternativeTask: {
          type: "paraphrase",
          prompt:
            "Wie kannst du „über Jahrzehnte“ anders ausdrücken?"
        }
      },

      {
        sentenceId: 5,
        text:
          "Wenn Plastik nicht richtig entsorgt wird, kann es in Flüsse und Meere gelangen und dort Tiere und ganze Ökosysteme gefährden.",

        task: {
          type: "structure",
          prompt:
            "Was passiert laut diesem Satz, wenn Plastik nicht richtig entsorgt wird?"
        },

        learningFocus: [
          "wenn-Satz",
          "Passiv",
          "können + Infinitiv"
        ]
      },

      {
        sentenceId: 6,
        text:
          "Natürlich kann eine einzelne Person die Umweltverschmutzung nicht allein lösen.",

        task: {
          type: "opinion",
          prompt:
            "Was möchte der Autor mit diesem Satz ausdrücken?"
        }
      },

      {
        sentenceId: 7,
        text:
          "Wer beispielsweise häufiger öffentliche Verkehrsmittel benutzt, weniger Einwegprodukte kauft und Abfälle richtig trennt, kann seinen persönlichen Umwelteinfluss reduzieren.",

        task: {
          type: "paraphrase",
          prompt:
            "Formuliere diesen Satz mit einfacheren Worten."
        },

        learningFocus: [
          "Wer ... kann ...",
          "Aufzählungen",
          "Umwelteinfluss"
        ]
      },

      {
        sentenceId: 8,
        text:
          "Entscheidend ist deshalb nicht nur, was Unternehmen und Regierungen tun.",

        task: {
          type: "meaning",
          prompt:
            "Was bedeutet „entscheidend“ in diesem Zusammenhang?"
        }
      },

      {
        sentenceId: 9,
        text:
          "Auch unser tägliches Konsumverhalten spielt eine wichtige Rolle.",

        task: {
          type: "comprehension",
          prompt:
            "Was ist laut dem Text neben Unternehmen und Regierungen noch wichtig?"
        }
      }
    ],

    /**
     * ----------------------------------------------------------
     * VOCABULARY EXTRACTION
     * ----------------------------------------------------------
     */

    vocabulary: [
      {
        word: "Umweltverschmutzung",
        translationHint: "environmental pollution"
      },
      {
        word: "Kraftwerk",
        translationHint: "power plant"
      },
      {
        word: "aufwendig",
        translationHint: "elaborate / resource-intensive"
      },
      {
        word: "Einwegartikel",
        translationHint: "single-use product"
      },
      {
        word: "Kunststoff",
        translationHint: "plastic / synthetic material"
      },
      {
        word: "entsorgen",
        translationHint: "to dispose of"
      },
      {
        word: "gefährden",
        translationHint: "to endanger"
      },
      {
        word: "Ökosystem",
        translationHint: "ecosystem"
      },
      {
        word: "beitragen",
        translationHint: "to contribute"
      },
      {
        word: "Abfall",
        translationHint: "waste"
      },
      {
        word: "Konsumverhalten",
        translationHint: "consumer behaviour"
      },
      {
        word: "Umwelteinfluss",
        translationHint: "environmental impact"
      }
    ],

    vocabularyTask: {
      instruction: `
Schau dir die wichtigen Wörter aus dem Text an.

Für jedes Wort kannst du:

1. einen Synonym nennen,
2. eine einfachere Erklärung geben oder
3. die Bedeutung in deiner Sprache nennen.

Du musst nicht alles können.
`
    },

    /**
     * ----------------------------------------------------------
     * REWRITE
     * ----------------------------------------------------------
     */

    rewriteTask: {
      instruction: `
Jetzt kommt eine wichtige B2-Fähigkeit:

Du sollst denselben Inhalt mit anderen Wörtern ausdrücken.

Schreibe den Text nicht einfach ab.

Versuche, den folgenden Abschnitt mit deinen eigenen Worten
neu zu formulieren:

„Viele Kunststoffprodukte werden nur wenige Minuten benutzt,
bleiben aber über Jahrzehnte in der Umwelt.“

Schreibe deine Version auf Deutsch.
`
    },

    /**
     * ----------------------------------------------------------
     * COMPREHENSION QUESTIONS — TEXT 1
     * ----------------------------------------------------------
     */

    comprehensionQuestions: [
      {
        id: "r1-q1",
        type: "multipleChoice",
        question:
          "Womit wird Umweltverschmutzung laut Text häufig verbunden?",
        options: [
          "Mit großen Fabriken, Autos und Kraftwerken.",
          "Nur mit privaten Haushalten.",
          "Nur mit der Landwirtschaft."
        ],
        answer: 0
      },

      {
        id: "r1-q2",
        type: "trueFalse",
        statement:
          "Der Text sagt, dass Plastikprodukte häufig nur sehr kurz benutzt werden.",
        answer: true
      },

      {
        id: "r1-q3",
        type: "multipleChoice",
        question:
          "Was kann passieren, wenn Plastik nicht richtig entsorgt wird?",
        options: [
          "Es verschwindet automatisch.",
          "Es kann in Flüsse und Meere gelangen.",
          "Es wird immer sofort recycelt."
        ],
        answer: 1
      },

      {
        id: "r1-q4",
        type: "comprehension",
        question:
          "Warum betont der Autor auch das Verhalten einzelner Menschen?"
      },

      {
        id: "r1-q5",
        type: "inference",
        question:
          "Welche Aussage beschreibt die Hauptidee des Textes am besten?",
        options: [
          "Nur Regierungen können Umweltverschmutzung lösen.",
          "Umweltverschmutzung ist ausschließlich ein Problem der Industrie.",
          "Auch das tägliche Verhalten einzelner Menschen kann zur Verbesserung beitragen."
        ],
        answer: 2
      }
    ]
  },

  /**
   * ------------------------------------------------------------
   * SECOND READING
   * ------------------------------------------------------------
   */

  text2: {

    title: "Wer trägt die Verantwortung?",

    author: "Prüfi – Originaltext",

    text: `
Immer mehr Menschen achten darauf, wie sich ihr Konsum auf die Umwelt
auswirkt. Sie kaufen regionale Produkte, vermeiden Plastikverpackungen
oder versuchen, weniger mit dem Auto zu fahren. Dennoch stellt sich die
Frage, ob solche individuellen Entscheidungen wirklich ausreichen.

Auf der einen Seite kann bewusstes Verhalten ein wichtiges Zeichen setzen.
Wenn viele Menschen ihre Gewohnheiten verändern, reagieren Unternehmen
oft darauf und entwickeln neue Produkte oder Dienstleistungen. Außerdem
können Verbraucher durch ihre Kaufentscheidungen beeinflussen, welche
Produkte langfristig erfolgreich sind.

Auf der anderen Seite darf die Verantwortung nicht vollständig auf den
Einzelnen übertragen werden. Ein Verbraucher kann beispielsweise nur
dann auf umweltfreundliche Produkte zurückgreifen, wenn solche Produkte
angeboten werden und für ihn bezahlbar sind.

Deshalb sollten sowohl Bürgerinnen und Bürger als auch Unternehmen und
Politik Verantwortung übernehmen. Nur wenn diese Gruppen gemeinsam
handeln, lässt sich Umweltverschmutzung langfristig reduzieren.
`
  },

  text2Tasks: {
    firstTask: {
      type: "globalUnderstanding",
      prompt:
        "Was ist die zentrale Frage dieses Textes?"
    },

    sentenceBreakdown: [
      {
        text:
          "Immer mehr Menschen achten darauf, wie sich ihr Konsum auf die Umwelt auswirkt.",
        task:
          "Was bedeutet „sich auf die Umwelt auswirken“?"
      },

      {
        text:
          "Dennoch stellt sich die Frage, ob solche individuellen Entscheidungen wirklich ausreichen.",
        task:
          "Was bezweifelt der Autor hier?"
      },

      {
        text:
          "Auf der anderen Seite darf die Verantwortung nicht vollständig auf den Einzelnen übertragen werden.",
        task:
          "Was bedeutet „Verantwortung übertragen“?"
      },

      {
        text:
          "Nur wenn diese Gruppen gemeinsam handeln, lässt sich Umweltverschmutzung langfristig reduzieren.",
        task:
          "Welche Gruppen müssen laut Autor zusammenarbeiten?"
      }
    ],

    questions: [
      {
        question:
          "Welche Vorteile können individuelle Entscheidungen laut Text haben?",
        type: "comprehension"
      },

      {
        question:
          "Warum reicht individuelles Verhalten allein möglicherweise nicht aus?",
        type: "comprehension"
      },

      {
        question:
          "Welche drei Gruppen nennt der Autor als verantwortlich?",
        type: "recall"
      },

      {
        question:
          "Ist der Autor der Meinung, dass nur Bürger verantwortlich sind?",
        type: "trueFalse",
        answer: false
      },

      {
        question:
          "Was ist die Hauptaussage des gesamten Textes?",
        type: "inference"
      }
    ]
  },

  /**
   * ------------------------------------------------------------
   * BLOCK 4 — TRANSITION TO HÖREN
   * ------------------------------------------------------------
   */

  transitionToListening: {
    message: `
Sehr gut.

Du hast jetzt mit zwei Texten zum Thema Umweltverschmutzung
gearbeitet.

Jetzt wechseln wir die Fähigkeit.

🎧 HÖREN

Beim Hören geht es zunächst nicht darum, jedes einzelne Wort
zu verstehen.

Wir trainieren zuerst eine wichtige Fähigkeit:

👉 Informationen aus gesprochenem Deutsch erkennen.

Du wirst den Text mehrmals hören.

Beim ersten Hören konzentrierst du dich nur darauf,
welche Wörter und Ideen du erkennst.
`
  },

  /**
   * ------------------------------------------------------------
   * BLOCK 5 — HÖREN
   * ------------------------------------------------------------
   *
   * This is the script to send to the TTS/audio generation system.
   */

  hoeren: {

    title: "Umwelt und Alltag",

    audioScript: `
Viele Menschen möchten heute umweltbewusster leben.
Sie wissen, dass Umweltverschmutzung ein großes Problem ist,
aber im Alltag ist es nicht immer einfach, die eigenen Gewohnheiten
zu verändern.

Eine Möglichkeit besteht darin, weniger Einwegprodukte zu kaufen.
Auch beim Verkehr kann man etwas verändern. Wer kurze Strecken
mit dem Fahrrad fährt oder öffentliche Verkehrsmittel benutzt,
verursacht normalerweise weniger Emissionen als jemand,
der für jede Strecke das Auto nimmt.

Trotzdem darf man nicht vergessen, dass nicht alle Menschen
die gleichen Möglichkeiten haben. In ländlichen Regionen gibt es
zum Beispiel oft weniger öffentliche Verkehrsmittel.

Deshalb sollte Umweltschutz nicht nur eine persönliche Aufgabe sein.
Auch Unternehmen und Politik müssen dafür sorgen, dass
umweltfreundliche Entscheidungen einfacher und bezahlbarer werden.
`,

    /**
     * ----------------------------------------------------------
     * LISTENING PASS 1
     * ----------------------------------------------------------
     */

    pass1: {
      instruction: `
🎧 HÖREN 1

Höre den Text einmal.

Versuche noch nicht, jede Aussage zu verstehen.

Schreibe danach 5–10 Wörter auf, die du gehört hast.

Es ist völlig in Ordnung, wenn du dir bei einigen Wörtern
nicht sicher bist.
`
    },

    wordRecognition: {
      type: "selection",

      instruction:
        "Welche dieser Wörter hast du im Audio gehört?",

      options: [
        "umweltbewusst",
        "Einwegprodukte",
        "öffentliche Verkehrsmittel",
        "Emissionen",
        "Krankenhaus",
        "Fahrrad",
        "ländliche Regionen",
        "Flughafen",
        "Unternehmen",
        "Politik",
        "Restaurant",
        "bezahlt"
      ],

      correct: [
        "umweltbewusst",
        "Einwegprodukte",
        "öffentliche Verkehrsmittel",
        "Emissionen",
        "Fahrrad",
        "ländliche Regionen",
        "Unternehmen",
        "Politik"
      ]
    },

    /**
     * ----------------------------------------------------------
     * LISTENING PASS 2
     * ----------------------------------------------------------
     */

    pass2: {
      instruction: `
🎧 HÖREN 2

Höre den Text noch einmal.

Achte diesmal besonders auf die konkreten Informationen.
`
    },

    sentenceRecognition: [
      {
        question:
          "Welche Aussage wurde im Audio tatsächlich gesagt?",
        options: [
          "Viele Menschen möchten heute umweltbewusster leben.",
          "Viele Menschen möchten heute weniger arbeiten."
        ],
        answer: 0
      },

      {
        question:
          "Welche Aussage wurde im Audio tatsächlich gesagt?",
        options: [
          "Alle Menschen können problemlos öffentliche Verkehrsmittel benutzen.",
          "Nicht alle Menschen haben die gleichen Möglichkeiten."
        ],
        answer: 1
      },

      {
        question:
          "Welche Aussage wurde im Audio tatsächlich gesagt?",
        options: [
          "Auch Unternehmen und Politik müssen Verantwortung übernehmen.",
          "Nur einzelne Menschen müssen ihr Verhalten verändern."
        ],
        answer: 0
      }
    ],

    /**
     * ----------------------------------------------------------
     * LISTENING PASS 3 — DETAIL
     * ----------------------------------------------------------
     */

    pass3: {
      instruction: `
🎧 HÖREN 3

Jetzt hörst du den Text noch einmal.

Versuche diesmal, die folgenden Fragen zu beantworten.
`
    },

    detailQuestions: [
      {
        id: "l-q1",
        question:
          "Warum möchten viele Menschen ihre Gewohnheiten verändern?"
      },

      {
        id: "l-q2",
        question:
          "Welche Alternative zum Auto wird im Audio genannt?"
      },

      {
        id: "l-q3",
        question:
          "Warum ist es in ländlichen Regionen manchmal schwieriger, auf das Auto zu verzichten?"
      },

      {
        id: "l-q4",
        question:
          "Wer soll laut dem Audio neben den einzelnen Menschen Verantwortung übernehmen?"
      }
    ],

    /**
     * ----------------------------------------------------------
     * LISTENING PASS 4 — MAIN IDEA
     * ----------------------------------------------------------
     */

    pass4: {
      instruction: `
🎧 HÖREN 4

Jetzt geht es nicht mehr um einzelne Wörter.

Was möchte die Person mit dem gesamten Audio ausdrücken?
`
    },

    mainIdeaQuestions: [
      {
        question:
          "Was ist die Hauptaussage des Audios?",
        options: [
          "Jeder Mensch muss sofort vollständig auf das Auto verzichten.",
          "Umweltschutz kann durch individuelles Verhalten unterstützt werden, aber auch Unternehmen und Politik tragen Verantwortung.",
          "Umweltverschmutzung lässt sich im Alltag nicht beeinflussen."
        ],
        answer: 1
      },

      {
        question:
          "Welche Aussage passt am besten zur Meinung des Sprechers?",
        options: [
          "Umweltfreundliches Verhalten sollte für Menschen leichter möglich sein.",
          "Nur Menschen auf dem Land verursachen Umweltverschmutzung.",
          "Öffentliche Verkehrsmittel sind grundsätzlich nutzlos."
        ],
        answer: 0
      }
    ]
  },

  /**
   * ------------------------------------------------------------
   * BLOCK 6 — DAY 1 REFLECTION
   * ------------------------------------------------------------
   */

  reflection: {

    message: `
🎯 TAG 1 — FAST GESCHAFFT!

Heute hast du:

✓ deinen grammatischen Ausgangspunkt bestimmt
✓ einen B2-orientierten Text gelesen
✓ Sätze analysiert
✓ Texte paraphrasiert
✓ wichtigen Wortschatz aus dem Kontext erschlossen
✓ einen zweiten Text verstanden
✓ deutsches Audio mehrfach gehört
✓ Schlüsselwörter erkannt
✓ konkrete Informationen aus einem Audio herausgefiltert
✓ die Hauptaussage eines gesprochenen Textes bestimmt

Das ist der erste Schritt auf deinem Weg zum B2-Ziel.

Morgen arbeiten wir mit einem neuen Thema und konzentrieren
uns stärker auf aktiven Ausdruck und Sprachproduktion.
`
  },

  /**
   * ------------------------------------------------------------
   * BLOCK 7 — LEARNER STATE
   * ------------------------------------------------------------
   *
   * This is important for the technical implementation.
   *
   * Day 1 should not only mark "completed".
   * It should generate useful structured data.
   */

  learnerState: {

    collect: [
      {
        field: "grammarSelfAssessment",
        source: "diagnostic.selfRating"
      },

      {
        field: "grammarValidatedPerformance",
        source: "diagnostic.validation"
      },

      {
        field: "readingComprehension",
        source: "lesen.comprehensionQuestions"
      },

      {
        field: "readingParaphraseAbility",
        source: "lesen.sentenceBreakdown"
      },

      {
        field: "vocabularyRecognition",
        source: "lesen.vocabulary"
      },

      {
        field: "listeningWordRecognition",
        source: "hoeren.wordRecognition"
      },

      {
        field: "listeningDetailComprehension",
        source: "hoeren.detailQuestions"
      },

      {
        field: "listeningMainIdea",
        source: "hoeren.mainIdeaQuestions"
      }
    ],

    adaptiveRules: [

      {
        condition:
          "learner performs significantly below self-rating",
        action:
          "increase future grammar scaffolding"
      },

      {
        condition:
          "learner performs significantly above self-rating",
        action:
          "increase future challenge"
      },

      {
        condition:
          "learner repeatedly struggles with subordinate clauses",
        action:
          "insert targeted grammar micro-practice into future lessons"
      },

      {
        condition:
          "learner performs strongly in reading but weakly in listening",
        action:
          "increase listening exposure"
      },

      {
        condition:
          "learner performs strongly in listening but weakly in reading",
        action:
          "increase reading and text-analysis exposure"
      }
    ]
  },

  /**
   * ------------------------------------------------------------
   * COMPLETION
   * ------------------------------------------------------------
   */

  completion: {
    requiredBlocks: [
      "welcome",
      "diagnostic",
      "lessonIntroduction",
      "lesen",
      "transitionToListening",
      "hoeren",
      "reflection"
    ],

    completionMessage:
      "Tag 1 abgeschlossen.",

    nextDay:
      "b2-day-02"
  }
} as const;

export default day01;