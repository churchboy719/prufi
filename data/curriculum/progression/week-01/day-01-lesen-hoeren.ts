/**
 * PRÜFI B2 Day 01 — micro Lesen and Hören.
 *
 * Days 1–9 use this shape: mark only new words and verbs,
 * teach only the marked items, then reread and answer.
 * Open typing is not part of this day. Web and WhatsApp can
 * both render these blocks as messages and choices.
 */

import { b1ToB2GrammarTopics } from "../grammar-topics";

const grammar = b1ToB2GrammarTopics[0];
const familiarWords = "Ich kenne alle Wörter.";
const familiarVerbs = "Ich kenne alle Verben.";

const passageOne = `
Nachhaltig wohnen beginnt oft nicht mit einem großen Umbau, sondern mit Entscheidungen, die man jede Woche trifft. Viele Haushalte versuchen, unnötigen Energieverbrauch zu vermeiden. Sie schalten Geräte vollständig aus, statt sie im Stand-by-Modus zu lassen, und heizen nur die Räume, die tatsächlich benutzt werden.

Obwohl neue Geräte weniger Strom verbrauchen, behalten manche Menschen ältere Modelle, weil ein Austausch teuer ist und der Spareffekt sich erst nach Jahren zeigt. Diese Maßnahme setzt voraus, dass man das Geld dafür hat.

Wer in einem schlecht gedämmten Haus lebt, kann den Verbrauch nur begrenzt reduzieren. Verhindern lässt sich der Wärmeverlust kaum, solange Fenster und Wände nicht erneuert werden. Nachhaltiges Wohnen bedeutet deshalb nicht, dass jede Person dieselben Schritte gehen kann.
`;

const hardSentence =
  "Obwohl neue Geräte weniger Strom verbrauchen, behalten manche Menschen ältere Modelle, weil ein Austausch teuer ist und der Spareffekt sich erst nach Jahren zeigt.";

const passageTwo = `
Immer mehr Menschen arbeiten ehrenamtlich in einem Verein, einer Schule oder einer Nachbarschaftsinitiative. Sie übernehmen Aufgaben, für die sonst bezahltes Personal fehlt, und entlasten damit Einrichtungen, die wenig Geld haben.

Ehrenamt setzt allerdings Zeit und Zuverlässigkeit voraus. Wer jede Woche einen Besuchsdienst übernimmt, kann nicht spontan absagen. Zwar bekommt man kein Gehalt, jedoch erfahren viele eine Anerkennung, die über ein Dankeschön hinausgeht.

Trotzdem ist ehrenamtliches Engagement nicht für alle gleich leicht. Wer lange arbeitet oder kleine Kinder betreut, kann den Aufwand oft nur flexibel vereinbaren. Eine Stadt, die mehr Freiwillige möchte, muss deshalb Aufgaben anbieten, die sich mit dem Alltag vertragen.
`;

const hardSentenceTwo =
  "Zwar bekommt man kein Gehalt, jedoch erfahren viele eine Anerkennung, die über ein Dankeschön hinausgeht.";

const hoerenOneScript = `
Im Reparaturcafé in der Nordstadt bringen Menschen Geräte vorbei, die nicht mehr einwandfrei funktionieren. Ein loser Schalter lässt sich oft reparieren. Nicht jede Reparatur lohnt sich. Wenn ein altes Gerät sehr viel Strom verbraucht, kann ein Neukauf sinnvoller sein. Die Entscheidung bleibt bei den Besitzerinnen und Besitzern.
`;

const hoerenTwoScript = `
Anna: Ich arbeite seit einem Jahr zwei Tage im Homeoffice. Ich spare den Weg und kann mich zu Hause besser konzentrieren.
Markus: Ich brauche die Kollegen im Büro. Zu Hause lenkt mich der Haushalt ab, und kurze Fragen dauern dann länger.
Anna: Bei uns gibt es feste Bürotage für Besprechungen. Die übrige Arbeit mache ich zu Hause.
Markus: Das wäre für mich nur in Ordnung, wenn dringende Fragen trotzdem schnell geklärt werden.
Anna: Genau dafür haben wir eine kurze tägliche Besprechung. Homeoffice ersetzt das Büro nicht, es ergänzt es.
`;

type Gloss = {
  en: string;
  fr: string;
  es: string;
  tr: string;
  ar: string;
};

type TeachItem = {
  id: string;
  title: string;
  gloss: Gloss;
  germanSynonyms: string[];
  past?: Gloss;
  check: ReturnType<typeof choice>;
  meaning: ReturnType<typeof choice>;
};

function choice(
  id: string,
  itemId: string,
  question: string,
  options: string[],
  correctAnswer: string,
  explanation: string
) {
  return {
    id,
    itemId,
    type: "multiple-choice" as const,
    question,
    options,
    correctAnswer,
    explanation,
  };
}

function gloss(
  en: string,
  fr: string,
  es: string,
  tr: string,
  ar: string
): Gloss {
  return { en, fr, es, tr, ar };
}

const lesen1Words: TeachItem[] = [
  {
    id: "nachhaltig",
    title: "nachhaltig",
    gloss: gloss("sustainable", "durable", "sostenible", "sürdürülebilir", "مستدام"),
    germanSynonyms: ["umweltbewusst", "ressourcenschonend"],
    check: choice(
      "w-nachhaltig",
      "nachhaltig",
      "Welche Formulierung sagt nachhaltig wohnen auf eine andere Weise?",
      [
        "so wohnen, dass Ressourcen geschont werden",
        "nur in einem neuen Haus wohnen",
        "jeden Tag umziehen",
        "mehr Geräte kaufen",
      ],
      "so wohnen, dass Ressourcen geschont werden",
      "Nachhaltig beschreibt hier einen Umgang, der Ressourcen schont, nicht automatisch ein neues Haus."
    ),
    meaning: choice(
      "m-nachhaltig",
      "nachhaltig",
      "Was folgt im Text aus nachhaltigem Wohnen?",
      [
        "Jede Person muss dieselben Schritte gehen.",
        "Man setzt dort an, wo eine Veränderung im eigenen Alltag möglich ist.",
        "Alte Geräte verbrauchen immer weniger Strom.",
        "Ein Umbau ist die einzige Lösung.",
      ],
      "Man setzt dort an, wo eine Veränderung im eigenen Alltag möglich ist.",
      "Der Schluss sagt, dass nicht jede Person dieselben Schritte gehen kann."
    ),
  },
  {
    id: "Stand-by-Modus",
    title: "Stand-by-Modus",
    gloss: gloss(
      "standby mode",
      "mode veille",
      "modo de espera",
      "bekleme modu",
      "وضع الاستعداد"
    ),
    germanSynonyms: ["Bereitschaft", "Wartezustand"],
    check: choice(
      "w-standby",
      "Stand-by-Modus",
      "Was ist das Gegenteil davon, ein Gerät im Stand-by-Modus zu lassen?",
      [
        "es vollständig auszuschalten",
        "es lauter zu stellen",
        "es jeden Tag zu ersetzen",
        "es nur nachts zu kaufen",
      ],
      "es vollständig auszuschalten",
      "Der Text stellt den Stand-by-Modus dem vollständigen Ausschalten gegenüber."
    ),
    meaning: choice(
      "m-standby",
      "Stand-by-Modus",
      "Warum wird der Stand-by-Modus im Text genannt?",
      [
        "als Beispiel für unnötigen Verbrauch, den man vermeiden kann",
        "als Beweis, dass neue Geräte teurer sind",
        "als Name eines Stadtviertels",
        "als Grund für den Wärmeverlust",
      ],
      "als Beispiel für unnötigen Verbrauch, den man vermeiden kann",
      "Der erste Absatz nennt ihn als konkrete Alltagsentscheidung."
    ),
  },
  {
    id: "Austausch",
    title: "der Austausch",
    gloss: gloss("replacement", "remplacement", "reemplazo", "değiştirme", "استبدال"),
    germanSynonyms: ["das Ersetzen", "der Neukauf"],
    check: choice(
      "w-austausch",
      "Austausch",
      "Wofür steht Austausch in diesem Text?",
      [
        "ein altes Gerät durch ein neues ersetzen",
        "mit der Nachbarin sprechen",
        "die Fenster öffnen",
        "weniger heizen",
      ],
      "ein altes Gerät durch ein neues ersetzen",
      "Hier ist der Austausch der Kauf eines neueren Geräts, kein Gespräch."
    ),
    meaning: choice(
      "m-austausch",
      "Austausch",
      "Warum findet der Austausch nicht immer statt?",
      [
        "weil er teuer ist",
        "weil neue Geräte mehr Strom verbrauchen",
        "weil er gesetzlich verboten ist",
        "weil Häuser nicht gedämmt werden dürfen",
      ],
      "weil er teuer ist",
      "Der weil-Satz nennt die Kosten als Grund."
    ),
  },
  {
    id: "Wärmeverlust",
    title: "der Wärmeverlust",
    gloss: gloss("heat loss", "perte de chaleur", "pérdida de calor", "ısı kaybı", "فقدان الحرارة"),
    germanSynonyms: ["die entweichende Wärme"],
    check: choice(
      "w-waerme",
      "Wärmeverlust",
      "Was bedeutet Wärmeverlust in diesem Zusammenhang?",
      [
        "Wärme verlässt das Haus",
        "die Heizung wird lauter",
        "der Strom wird billiger",
        "ein Gerät wird ausgeschaltet",
      ],
      "Wärme verlässt das Haus",
      "Der Text verbindet den Wärmeverlust mit Fenstern und Wänden."
    ),
    meaning: choice(
      "m-waerme",
      "Wärmeverlust",
      "Wann lässt sich der Wärmeverlust laut Text kaum verhindern?",
      [
        "solange Fenster und Wände nicht erneuert werden",
        "sobald man den Stand-by-Modus nutzt",
        "wenn das Gerät neu ist",
        "wenn man nur einen Raum heizt",
      ],
      "solange Fenster und Wände nicht erneuert werden",
      "Das steht direkt im letzten Absatz."
    ),
  },
  {
    id: "gedämmt",
    title: "gedämmt",
    gloss: gloss("insulated", "isolé", "aislado", "yalıtılmış", "معزول"),
    germanSynonyms: ["isoliert"],
    check: choice(
      "w-gedaemmt",
      "gedämmt",
      "Ein schlecht gedämmtes Haus ist ein Haus, das …",
      [
        "Wärme schlecht zurückhält",
        "keine Fenster hat",
        "nur neue Geräte benutzt",
        "keinen Strom verbraucht",
      ],
      "Wärme schlecht zurückhält",
      "Dämmen heißt hier isolieren, nicht renovieren im Allgemeinen."
    ),
    meaning: choice(
      "m-gedaemmt",
      "gedämmt",
      "Was kann jemand in einem schlecht gedämmten Haus nur begrenzt tun?",
      [
        "den Verbrauch reduzieren",
        "den Austausch verbieten",
        "neue Geräte teurer machen",
        "den Stand-by-Modus abschaffen",
      ],
      "den Verbrauch reduzieren",
      "Der Text sagt begrenzt reduzieren, nicht vollständig verhindern."
    ),
  },
];

const lesen1Verbs: TeachItem[] = [
  {
    id: "vermeiden",
    title: "vermeiden",
    gloss: gloss("to avoid", "éviter", "evitar", "kaçınmak", "يتجنّب"),
    past: gloss("avoided", "a évité", "evitó", "kaçındı", "تجنّب"),
    germanSynonyms: ["unterlassen", "ausweichen"],
    check: choice(
      "v-vermeiden",
      "vermeiden",
      "Was ist hier das Gegenteil von vermeiden?",
      [
        "etwas absichtlich weiter tun",
        "etwas isolieren",
        "etwas heizen",
        "etwas voraussetzen",
      ],
      "etwas absichtlich weiter tun",
      "Wer Verbrauch vermeidet, sorgt dafür, dass er nicht entsteht."
    ),
    meaning: choice(
      "vm-vermeiden",
      "vermeiden",
      "Was versuchen die Haushalte zu vermeiden?",
      [
        "unnötigen Energieverbrauch",
        "jeden Umbau",
        "den Kontakt zu Nachbarn",
        "das Heizen aller Räume für immer",
      ],
      "unnötigen Energieverbrauch",
      "So steht es im ersten Absatz."
    ),
  },
  {
    id: "verbrauchen",
    title: "verbrauchen",
    gloss: gloss("to consume", "consommer", "consumir", "tüketmek", "يستهلك"),
    past: gloss("consumed", "a consommé", "consumió", "tüketti", "استهلك"),
    germanSynonyms: ["benötigen", "aufwenden"],
    check: choice(
      "v-verbrauchen",
      "verbrauchen",
      "Welche Aussage entspricht verbrauchen in diesem Text?",
      [
        "Die Geräte nutzen Strom.",
        "Die Geräte werden verschenkt.",
        "Die Geräte bleiben unbenutzt.",
        "Die Geräte dämmen das Haus.",
      ],
      "Die Geräte nutzen Strom.",
      "Strom verbrauchen heißt hier, Strom zu nutzen."
    ),
    meaning: choice(
      "vm-verbrauchen",
      "verbrauchen",
      "Was sagt der Text über neue Geräte?",
      [
        "Sie verbrauchen weniger Strom.",
        "Sie verbrauchen immer mehr Strom.",
        "Sie verhindern jeden Wärmeverlust.",
        "Sie sind immer billiger.",
      ],
      "Sie verbrauchen weniger Strom.",
      "Das ist der erste Teil des obwohl-Satzes."
    ),
  },
  {
    id: "voraussetzen",
    title: "voraussetzen",
    gloss: gloss("to require", "supposer / exiger", "requerir", "gerektirmek", "يشترط"),
    past: gloss("required", "a exigé", "requirió", "gerektirdi", "اشترط"),
    germanSynonyms: ["erfordern", "verlangen"],
    check: choice(
      "v-voraussetzen",
      "voraussetzen",
      "Was bedeutet diese Maßnahme setzt Geld voraus?",
      [
        "Ohne dieses Geld geht die Maßnahme nicht.",
        "Das Geld ist unwichtig.",
        "Die Maßnahme erzeugt Geld.",
        "Das Geld wird vermieden.",
      ],
      "Ohne dieses Geld geht die Maßnahme nicht.",
      "Voraussetzen nennt eine Bedingung."
    ),
    meaning: choice(
      "vm-voraussetzen",
      "voraussetzen",
      "Was setzt der Austausch voraus?",
      [
        "dass man das Geld dafür hat",
        "dass das Haus neu ist",
        "dass niemand heizt",
        "dass der Stand-by-Modus bleibt",
      ],
      "dass man das Geld dafür hat",
      "Der Satz nach dem weil-Satz sagt das direkt."
    ),
  },
  {
    id: "verhindern",
    title: "verhindern",
    gloss: gloss("to prevent", "empêcher", "impedir", "önlemek", "يمنع"),
    past: gloss("prevented", "a empêché", "impidió", "önledi", "منع"),
    germanSynonyms: ["unterbinden", "abwenden"],
    check: choice(
      "v-verhindern",
      "verhindern",
      "Welche Formulierung liegt hier am nächsten an verhindern?",
      [
        "dafür sorgen, dass etwas nicht geschieht",
        "etwas nur ein wenig kleiner machen",
        "etwas später bezahlen",
        "etwas freundlich erklären",
      ],
      "dafür sorgen, dass etwas nicht geschieht",
      "Verhindern ist stärker als reduzieren."
    ),
    meaning: choice(
      "vm-verhindern",
      "verhindern",
      "Was lässt sich laut Text kaum verhindern?",
      [
        "der Wärmeverlust in einem schlecht gedämmten Haus",
        "der Kauf jedes neuen Geräts",
        "das Lesen des Textes",
        "der Stand-by-Modus in jedem Haushalt",
      ],
      "der Wärmeverlust in einem schlecht gedämmten Haus",
      "Reduzieren ist möglich, verhindern kaum, solange nicht erneuert wird."
    ),
  },
];

const lesen2Words: TeachItem[] = [
  {
    id: "ehrenamtlich",
    title: "ehrenamtlich",
    gloss: gloss("voluntary / unpaid", "bénévole", "voluntario", "gönüllü", "تطوعي"),
    germanSynonyms: ["unbezahlt", "freiwillig"],
    check: choice(
      "w2-ehrenamt",
      "ehrenamtlich",
      "Was ist das Gegenteil von ehrenamtlich in diesem Text?",
      [
        "für ein Gehalt arbeiten",
        "in einem Verein Mitglied sein",
        "pünktlich kommen",
        "Kinder betreuen",
      ],
      "für ein Gehalt arbeiten",
      "Der Text stellt das Ehrenamt dem bezahlten Personal gegenüber."
    ),
    meaning: choice(
      "m2-ehrenamt",
      "ehrenamtlich",
      "Wo arbeiten die Menschen im Text ehrenamtlich?",
      [
        "in einem Verein, einer Schule oder einer Nachbarschaftsinitiative",
        "nur in einem Büro mit festem Gehalt",
        "ausschließlich zu Hause",
        "in einer Reparaturwerkstatt für Autos",
      ],
      "in einem Verein, einer Schule oder einer Nachbarschaftsinitiative",
      "Das sind die drei Orte im ersten Satz."
    ),
  },
  {
    id: "Aufwand",
    title: "der Aufwand",
    gloss: gloss("effort", "effort / charge", "esfuerzo", "emek", "جهد"),
    germanSynonyms: ["der Einsatz", "die Mühe"],
    check: choice(
      "w2-aufwand",
      "Aufwand",
      "Was meint Aufwand hier?",
      [
        "die Zeit und Mühe, die eine Aufgabe verlangt",
        "das Gehalt am Monatsende",
        "die Adresse des Vereins",
        "eine kurze Dankesnachricht",
      ],
      "die Zeit und Mühe, die eine Aufgabe verlangt",
      "Der letzte Absatz verbindet Aufwand mit Arbeit und Kindern."
    ),
    meaning: choice(
      "m2-aufwand",
      "Aufwand",
      "Für wen ist der Aufwand oft nur flexibel zu vereinbaren?",
      [
        "für Menschen, die lange arbeiten oder kleine Kinder betreuen",
        "für jede Person mit einem Verein",
        "nur für die Stadtverwaltung",
        "für Menschen ohne Alltag",
      ],
      "für Menschen, die lange arbeiten oder kleine Kinder betreuen",
      "So schränkt der letzte Absatz das Engagement ein."
    ),
  },
  {
    id: "Anerkennung",
    title: "die Anerkennung",
    gloss: gloss("recognition", "reconnaissance", "reconocimiento", "takdir", "تقدير"),
    germanSynonyms: ["die Wertschätzung"],
    check: choice(
      "w2-anerkennung",
      "Anerkennung",
      "Welche Formulierung entspricht der Anerkennung im Text?",
      [
        "Die Arbeit wird gesehen und geschätzt.",
        "Die Arbeit wird mit einem Gehalt bezahlt.",
        "Die Arbeit wird abgesagt.",
        "Die Arbeit ersetzt das Personal vollständig.",
      ],
      "Die Arbeit wird gesehen und geschätzt.",
      "Anerkennung geht hier über ein Dankeschön hinaus, ist aber kein Gehalt."
    ),
    meaning: choice(
      "m2-anerkennung",
      "Anerkennung",
      "Was erfahren viele Freiwillige statt eines Gehalts?",
      [
        "Anerkennung",
        "eine Kündigung",
        "einen festen Arbeitsvertrag",
        "weniger Zuverlässigkeit",
      ],
      "Anerkennung",
      "Der zwar-jedoch-Satz stellt Gehalt und Anerkennung gegenüber."
    ),
  },
];

const lesen2Verbs: TeachItem[] = [
  {
    id: "übernehmen",
    title: "übernehmen",
    gloss: gloss("to take on", "prendre en charge", "asumir", "üstlenmek", "يتولى"),
    past: gloss("took on", "a pris en charge", "asumió", "üstlendi", "تولّى"),
    germanSynonyms: ["annehmen", "sich kümmern um"],
    check: choice(
      "v2-uebernehmen",
      "übernehmen",
      "Was bedeutet Aufgaben übernehmen in diesem Text?",
      [
        "für diese Aufgaben verantwortlich werden",
        "die Aufgaben ablehnen",
        "die Aufgaben teurer machen",
        "die Aufgaben nur lesen",
      ],
      "für diese Aufgaben verantwortlich werden",
      "Die Freiwilligen machen die Arbeit, für die Personal fehlt."
    ),
    meaning: choice(
      "vm2-uebernehmen",
      "übernehmen",
      "Warum übernehmen Freiwillige diese Aufgaben?",
      [
        "weil sonst bezahltes Personal fehlt",
        "weil sie ein Gehalt bekommen",
        "weil die Stadt jede Absage verbietet",
        "weil Kinder keine Zeit haben",
      ],
      "weil sonst bezahltes Personal fehlt",
      "Das ist der Grund im ersten Absatz."
    ),
  },
  {
    id: "entlasten",
    title: "entlasten",
    gloss: gloss("to relieve", "soulager", "aliviar", "rahatlatmak", "يخفف العبء عن"),
    past: gloss("relieved", "a soulagé", "alivió", "rahatlattı", "خفّف العبء"),
    germanSynonyms: ["helfen", "Druck nehmen"],
    check: choice(
      "v2-entlasten",
      "entlasten",
      "Wen entlasten die Freiwilligen?",
      [
        "Einrichtungen, die wenig Geld haben",
        "nur sich selbst",
        "die Hersteller neuer Geräte",
        "Menschen, die kein Ehrenamt wollen",
      ],
      "Einrichtungen, die wenig Geld haben",
      "Entlasten heißt hier, diesen Einrichtungen Arbeit abzunehmen."
    ),
    meaning: choice(
      "vm2-entlasten",
      "entlasten",
      "Was ist eine Folge des Ehrenamts im ersten Absatz?",
      [
        "Einrichtungen mit wenig Geld werden entlastet.",
        "Jede Einrichtung zahlt ein Gehalt.",
        "Besuchsdienste werden verboten.",
        "Niemand muss mehr zuverlässig sein.",
      ],
      "Einrichtungen mit wenig Geld werden entlastet.",
      "Das ist die direkte Folge der übernommenen Aufgaben."
    ),
  },
  {
    id: "vereinbaren",
    title: "vereinbaren",
    gloss: gloss("to arrange / reconcile", "concilier", "conciliar", "bağdaştırmak", "يوفّق"),
    past: gloss("arranged", "a concilié", "concilió", "bağdaştırdı", "وفّق"),
    germanSynonyms: ["abstimmen", "unter einen Hut bringen"],
    check: choice(
      "v2-vereinbaren",
      "vereinbaren",
      "Was heißt den Aufwand flexibel vereinbaren?",
      [
        "ihn mit dem übrigen Alltag zusammenbringen",
        "ihn jedes Mal absagen",
        "ihn nur schriftlich verbieten",
        "ihn mit einem Gehalt bezahlen",
      ],
      "ihn mit dem übrigen Alltag zusammenbringen",
      "Vereinbaren meint hier das Zusammenpassen mit Arbeit und Familie."
    ),
    meaning: choice(
      "vm2-vereinbaren",
      "vereinbaren",
      "Was muss eine Stadt anbieten, wenn sie mehr Freiwillige möchte?",
      [
        "Aufgaben, die sich mit dem Alltag vertragen",
        "ein Verbot jeder flexiblen Zeit",
        "nur Aufgaben am frühen Morgen",
        "ein festes Gehalt für jeden Besuch",
      ],
      "Aufgaben, die sich mit dem Alltag vertragen",
      "Das ist die Folgerung im letzten Satz."
    ),
  },
];

function wordOptions(items: TeachItem[], familiar: string) {
  return [...items.map((item) => item.id), familiar];
}

function selectBlock(
  blockKey: string,
  exerciseId: string,
  title: string,
  instruction: string,
  passage: string,
  items: TeachItem[],
  familiar: string
) {
  return {
    exercise: {
      id: exerciseId,
      type: "reading",
      track: "PRUFI",
      title,
      instruction,
      selectionKey: blockKey,
      recordOnly: true,
      neutralFeedback: "Deine Auswahl ist gespeichert.",
      contentType: "text",
      content: {
        text: passage,
        questions: [
          {
            id: `${exerciseId}-pick`,
            type: "multi-select",
            question: instruction,
            options: wordOptions(items, familiar),
            correctAnswer: wordOptions(items, familiar),
          },
        ],
      },
      response: { type: "text", required: true },
      assessment: {
        signals: ["lexical_comprehension"],
        scored: false,
        contributesToLearnerState: true,
      },
    },
  };
}

function praise(title: string, message: string, key: string) {
  return {
    type: "message",
    kind: "praise",
    title,
    message,
    gate: { onlyWhenEmpty: [key] },
  };
}

function glossary(
  title: string,
  intro: string,
  key: string,
  items: TeachItem[],
  includePast: boolean
) {
  return {
    type: "message",
    kind: "glossary",
    title,
    message: intro,
    selectionKey: key,
    gate: { requires: [key] },
    items: items.map((item) => ({
      id: item.id,
      title: item.title,
      gloss: item.gloss,
      germanSynonyms: item.germanSynonyms,
      past: includePast ? item.past : undefined,
    })),
  };
}

function filteredExercise(
  exerciseId: string,
  title: string,
  instruction: string,
  passage: string,
  keys: string[],
  questions: TeachItem["check"][]
) {
  return {
    gate: { requiresAny: keys },
    exercise: {
      id: exerciseId,
      type: "reading",
      track: "PRUFI",
      title,
      instruction,
      selectionFilter: { anyOf: keys },
      neutralFeedback: "Die passende Antwort steht auf der nächsten Seite.",
      contentType: "text",
      content: { text: passage, questions },
      response: { type: "text", required: true },
      assessment: {
        signals: ["reading_comprehension", "lexical_comprehension"],
        scored: true,
        contributesToLearnerState: true,
      },
    },
  };
}

function answerKey(title: string, source: string, keys: string[]) {
  return {
    type: "message",
    kind: "answer-key",
    title,
    message: " ",
    source,
    gate: { requiresAny: keys },
  };
}

function fixedReading(
  exerciseId: string,
  title: string,
  instruction: string,
  passage: string,
  questions: unknown[]
) {
  return {
    exercise: {
      id: exerciseId,
      type: "reading",
      track: "PRUFI",
      title,
      instruction,
      neutralFeedback: "Die passende Antwort steht auf der nächsten Seite.",
      contentType: "text",
      content: { text: passage, questions },
      response: { type: "text", required: true },
      assessment: {
        signals: ["reading_comprehension", "reading_inference"],
        scored: true,
        contributesToLearnerState: true,
      },
    },
  };
}

function fixedKey(title: string, source: string) {
  return {
    type: "message",
    kind: "answer-key",
    title,
    message: " ",
    source,
  };
}

function listeningExercise(
  exerciseId: string,
  title: string,
  instruction: string,
  script: string,
  source: string,
  questions: unknown[]
) {
  return {
    exercise: {
      id: exerciseId,
      type: "listening",
      track: "PRUFI",
      title,
      instruction,
      neutralFeedback: "Die passende Antwort steht auf der nächsten Seite.",
      contentType: "audio",
      content: {
        audio: {
          source,
          script,
          playback: {
            allowPlay: true,
            allowPause: true,
            allowReplay: true,
            maxReplays: 3,
            showTranscriptAfterCompletion: false,
          },
        },
        questions,
      },
      response: { type: "text", required: true },
      assessment: {
        signals: ["listening_comprehension", "listening_detail"],
        scored: true,
        contributesToLearnerState: true,
      },
    },
  };
}

function audioStop(title: string, message: string, source: string, script: string) {
  return {
    type: "message",
    title,
    message,
    audio: {
      source,
      script,
      playback: { allowReplay: true, maxReplays: 3 },
    },
  };
}

export const day01LesenHoeren = {
  id: "b2-day-01-lesen-hoeren",
  meta: {
    day: 1,
    levelTarget: "B2",
    assumedStart: "A2",
    topic: "Wohnen, Ehrenamt, Reparieren, Homeoffice",
    grammar: grammar.title,
    skills: ["lesen", "hören", "grammatik"],
  },

  welcome: {
    type: "message",
    title: "Tag 1",
    message: `
Heute gibt es zwei Lesetexte und zwei Hörtexte.

Du musst nicht alles beim ersten Mal verstehen. Markiere nur, was für dich neu ist. Diese Wörter und Verben werden erklärt. Was du nicht markierst, erscheint nicht.

Danach liest oder hörst du denselben Text noch zweimal und beantwortest Auswahlfragen. Es gibt heute kein Feld für freie Antworten.

Am Ende wählst du: weiter mit PRÜFI oder ein Gespräch mit FLIESI.
`,
  },

  lesen1Show: {
    type: "message",
    title: "Lesen 1 — Nachhaltig wohnen",
    message: `Lies den Text einmal. Suche noch nicht jedes Wort.\n${passageOne}`,
  },

  lesen1WordSelect: selectBlock(
    "lesen1Words",
    "b2-day01-lesen1-woerter",
    "Lesen 1 — Neue Wörter",
    "Welche Wörter siehst du hier zum ersten Mal? Wenn du alle kennst, wähle nur die letzte Zeile.",
    passageOne,
    lesen1Words,
    familiarWords
  ),

  lesen1WordPraise: praise(
    "Lesen 1 — Wörter",
    "Du kennst diese Wörter schon. Das ist eine starke Grundlage. Wir gehen direkt zu den Verben.",
    "lesen1Words"
  ),

  lesen1WordGlossary: glossary(
    "Lesen 1 — Nur deine neuen Wörter",
    "Hier stehen nur die Wörter, die du markiert hast.",
    "lesen1Words",
    lesen1Words,
    false
  ),

  lesen1WordExercise: filteredExercise(
    "b2-day01-lesen1-wort-uebung",
    "Lesen 1 — Die neuen Wörter verwenden",
    "Wähle die passende Entsprechung. Es geht nur um die Wörter, die du markiert hast.",
    passageOne,
    ["lesen1Words"],
    lesen1Words.map((item) => item.check)
  ),

  lesen1WordKey: answerKey(
    "Lesen 1 — Passende Wortantworten",
    "lesen1WordExercise",
    ["lesen1Words"]
  ),

  lesen1VerbSelect: selectBlock(
    "lesen1Verbs",
    "b2-day01-lesen1-verben",
    "Lesen 1 — Neue Verben",
    "Welche dieser Verben sind neu für dich? Wenn du alle kennst, wähle nur die letzte Zeile.",
    passageOne,
    lesen1Verbs,
    familiarVerbs
  ),

  lesen1VerbPraise: praise(
    "Lesen 1 — Verben",
    "Du kennst diese Verben schon. Wir gehen weiter.",
    "lesen1Verbs"
  ),

  lesen1VerbGlossary: glossary(
    "Lesen 1 — Nur deine neuen Verben",
    "Hier stehen Bedeutung, Vergangenheit und deutsche Entsprechungen nur für die Verben, die du markiert hast.",
    "lesen1Verbs",
    lesen1Verbs,
    true
  ),

  lesen1MeaningExercise: filteredExercise(
    "b2-day01-lesen1-bedeutung",
    "Lesen 1 — Bedeutung im Text",
    "Diese Fragen betreffen nur die Wörter und Verben, die du als neu markiert hast.",
    passageOne,
    ["lesen1Words", "lesen1Verbs"],
    [...lesen1Words, ...lesen1Verbs].map((item) => item.meaning)
  ),

  lesen1MeaningKey: answerKey(
    "Lesen 1 — Passende Bedeutungen",
    "lesen1MeaningExercise",
    ["lesen1Words", "lesen1Verbs"]
  ),

  lesen1Reread: {
    type: "message",
    title: "Lesen 1 — Zweite Lesung",
    message: `Lies den Text noch einmal. Der schwierigste Satz für diese Stufe ist:\n\n${hardSentence}\n\n${passageOne}`,
  },

  lesen1SentenceExercise: fixedReading(
    "b2-day01-lesen1-satz",
    "Lesen 1 — Was sagt dieser Satz?",
    `Der Satz lautet: ${hardSentence}\nWähle jeweils die Aussage, die der Satz wahrscheinlich macht.`,
    passageOne,
    [
      choice(
        "s1",
        "",
        "Was stellt obwohl an den Anfang des Satzes?",
        [
          "einen Gegensatz: Neue Geräte sparen Strom, und trotzdem bleiben alte Modelle.",
          "den Preis des Austauschs",
          "eine Frage an die Leserin",
          "ein Beispiel für den Stand-by-Modus",
        ],
        "einen Gegensatz: Neue Geräte sparen Strom, und trotzdem bleiben alte Modelle.",
        "obwohl leitet den Gegensatz ein. Der Grund kommt erst mit weil."
      ),
      choice(
        "s2",
        "",
        "Was nennt weil in diesem Satz?",
        [
          "den Grund, warum alte Modelle bleiben",
          "die Anzahl der Räume",
          "den Namen des Hauses",
          "eine Folge des Wärmeverlusts",
        ],
        "den Grund, warum alte Modelle bleiben",
        "weil leitet den Grund ein: Der Austausch ist teuer, und der Spareffekt kommt spät."
      ),
      choice(
        "s3",
        "",
        "Was sagt der Satz nicht?",
        [
          "Neue Geräte verbrauchen mehr Strom als alte.",
          "Manche Menschen behalten ältere Modelle.",
          "Der Spareffekt zeigt sich erst nach Jahren.",
          "Ein Austausch kann teuer sein.",
        ],
        "Neue Geräte verbrauchen mehr Strom als alte.",
        "Der Satz sagt das Gegenteil: Neue Geräte verbrauchen weniger Strom."
      ),
      choice(
        "s4",
        "",
        "Wann zeigt sich der Spareffekt?",
        [
          "erst nach Jahren",
          "sofort am ersten Tag",
          "nur im Stand-by-Modus",
          "wenn das Haus ungedämmt bleibt",
        ],
        "erst nach Jahren",
        "Das ist die zweite Angabe im weil-Satz."
      ),
      choice(
        "s5",
        "",
        "Welche Formulierung sagt denselben Inhalt?",
        [
          "Neue Geräte sparen Strom, aber wegen der Kosten und des späten Nutzens bleiben viele alte Geräte.",
          "Alte Geräte sind immer die bessere Wahl.",
          "Niemand behält ein altes Gerät.",
          "Der Austausch ist kostenlos und sofort sinnvoll.",
        ],
        "Neue Geräte sparen Strom, aber wegen der Kosten und des späten Nutzens bleiben viele alte Geräte.",
        "Das fasst Gegensatz und Grund zusammen, ohne etwas hinzuzufügen."
      ),
    ]
  ),

  lesen1SentenceKey: fixedKey(
    "Lesen 1 — So ist der Satz zu verstehen",
    "lesen1SentenceExercise"
  ),

  lesen1Exam: fixedReading(
    "b2-day01-lesen1-pruefung",
    "Lesen 1 — Prüfungsfragen",
    "Lies den Text ein letztes Mal und beantworte die Fragen. Es geht um die Hauptaussage und um das, was der Text wirklich sagt.",
    passageOne,
    [
      choice(
        "e1",
        "",
        "Worum geht es in dem Text hauptsächlich?",
        [
          "Um alltägliche Möglichkeiten, Energie zu sparen, und um ihre Grenzen.",
          "Nur um den Kauf neuer Geräte.",
          "Darum, dass nachhaltiges Wohnen nur nach einem Umbau möglich ist.",
          "Darum, dass ältere Geräte weniger Strom verbrauchen.",
        ],
        "Um alltägliche Möglichkeiten, Energie zu sparen, und um ihre Grenzen.",
        "Der Text nennt mehrere Möglichkeiten und danach Kosten, Zeit und Dämmung als Grenzen."
      ),
      choice(
        "e2",
        "",
        "Warum behalten manche Menschen ältere Geräte?",
        [
          "weil ein Austausch teuer ist und der Spareffekt spät kommt",
          "weil neue Geräte mehr Strom verbrauchen",
          "weil der Wärmeverlust dadurch verschwindet",
          "weil der Stand-by-Modus verboten ist",
        ],
        "weil ein Austausch teuer ist und der Spareffekt spät kommt",
        "Beides steht im weil-Satz."
      ),
      choice(
        "e3",
        "",
        "Welche Folgerung lässt der Schluss zu?",
        [
          "Eine sinnvolle Veränderung hängt vom eigenen Alltag ab.",
          "Jede Person muss dieselben Maßnahmen umsetzen.",
          "Wärmeverlust lässt sich immer vollständig verhindern.",
          "Nur ein großer Umbau zählt als nachhaltig.",
        ],
        "Eine sinnvolle Veränderung hängt vom eigenen Alltag ab.",
        "Der Text sagt, dass nicht jede Person dieselben Schritte gehen kann."
      ),
    ]
  ),

  lesen1ExamKey: fixedKey("Lesen 1 — Passende Prüfungsantworten", "lesen1Exam"),

  lesen2Show: {
    type: "message",
    title: "Lesen 2 — Ehrenamt",
    message: `Lies den zweiten Text einmal.\n${passageTwo}`,
  },

  lesen2WordSelect: selectBlock(
    "lesen2Words",
    "b2-day01-lesen2-woerter",
    "Lesen 2 — Neue Wörter",
    "Welche Wörter siehst du hier zum ersten Mal? Wenn du alle kennst, wähle nur die letzte Zeile.",
    passageTwo,
    lesen2Words,
    familiarWords
  ),
  lesen2WordPraise: praise(
    "Lesen 2 — Wörter",
    "Du kennst diese Wörter schon. Wir gehen zu den Verben.",
    "lesen2Words"
  ),
  lesen2WordGlossary: glossary(
    "Lesen 2 — Nur deine neuen Wörter",
    "Nur die markierten Wörter.",
    "lesen2Words",
    lesen2Words,
    false
  ),
  lesen2WordExercise: filteredExercise(
    "b2-day01-lesen2-wort-uebung",
    "Lesen 2 — Die neuen Wörter verwenden",
    "Nur die Wörter, die du markiert hast.",
    passageTwo,
    ["lesen2Words"],
    lesen2Words.map((item) => item.check)
  ),
  lesen2WordKey: answerKey("Lesen 2 — Passende Wortantworten", "lesen2WordExercise", ["lesen2Words"]),
  lesen2VerbSelect: selectBlock(
    "lesen2Verbs",
    "b2-day01-lesen2-verben",
    "Lesen 2 — Neue Verben",
    "Welche Verben sind neu für dich? Wenn du alle kennst, wähle nur die letzte Zeile.",
    passageTwo,
    lesen2Verbs,
    familiarVerbs
  ),
  lesen2VerbPraise: praise(
    "Lesen 2 — Verben",
    "Du kennst diese Verben schon. Als Nächstes kommt der schwierige Satz, wenn nichts Neues markiert ist.",
    "lesen2Verbs"
  ),
  lesen2VerbGlossary: glossary(
    "Lesen 2 — Nur deine neuen Verben",
    "Bedeutung, Vergangenheit und deutsche Entsprechungen.",
    "lesen2Verbs",
    lesen2Verbs,
    true
  ),
  lesen2MeaningExercise: filteredExercise(
    "b2-day01-lesen2-bedeutung",
    "Lesen 2 — Bedeutung im Text",
    "Nur die Wörter und Verben, die du markiert hast.",
    passageTwo,
    ["lesen2Words", "lesen2Verbs"],
    [...lesen2Words, ...lesen2Verbs].map((item) => item.meaning)
  ),
  lesen2MeaningKey: answerKey(
    "Lesen 2 — Passende Bedeutungen",
    "lesen2MeaningExercise",
    ["lesen2Words", "lesen2Verbs"]
  ),
  lesen2Reread: {
    type: "message",
    title: "Lesen 2 — Zweite Lesung",
    message: `Lies den Text noch einmal. Achte auf diesen Satz:\n\n${hardSentenceTwo}\n\n${passageTwo}`,
  },
  lesen2SentenceExercise: fixedReading(
    "b2-day01-lesen2-satz",
    "Lesen 2 — Was sagt dieser Satz?",
    `Der Satz lautet: ${hardSentenceTwo}`,
    passageTwo,
    [
      choice("t1", "", "Was nennt zwar?", ["einen Punkt, der gegen das Ehrenamt zu sprechen scheint: Es gibt kein Gehalt.", "den Ort des Vereins", "die Arbeitszeit der Stadt", "eine Bedingung mit wenn"], "einen Punkt, der gegen das Ehrenamt zu sprechen scheint: Es gibt kein Gehalt.", "zwar stellt den Einwand voran."),
      choice("t2", "", "Was stellt jedoch dagegen?", ["Anerkennung, die mehr ist als ein Dankeschön", "ein festes Gehalt", "eine Absage", "weniger Zuverlässigkeit"], "Anerkennung, die mehr ist als ein Dankeschön", "jedoch bringt die andere Seite."),
      choice("t3", "", "Sagt der Satz, dass Freiwillige bezahlt werden?", ["Nein. Er sagt, dass sie kein Gehalt bekommen.", "Ja, über das Dankeschön hinaus.", "Ja, aber nur in der Schule.", "Das lässt sich nicht sagen."], "Nein. Er sagt, dass sie kein Gehalt bekommen.", "kein Gehalt ist eindeutig."),
      choice("t4", "", "Was bedeutet über ein Dankeschön hinaus?", ["Die Anerkennung ist mehr als nur danke sagen.", "Es gibt zusätzlich Geld.", "Man muss sich bedanken.", "Der Verein lehnt Dank ab."], "Die Anerkennung ist mehr als nur danke sagen.", "hinaus heißt hier: weiter als nur das Dankeschön."),
      choice("t5", "", "Welche Formulierung trifft denselben Inhalt?", ["Ohne Gehalt, aber mit einer Anerkennung, die vielen wichtig ist.", "Mit Gehalt und ohne Anerkennung.", "Weder Gehalt noch Anerkennung.", "Anerkennung ersetzt die Zuverlässigkeit."], "Ohne Gehalt, aber mit einer Anerkennung, die vielen wichtig ist.", "Das ist die Haltung des Satzes."),
    ]
  ),
  lesen2SentenceKey: fixedKey("Lesen 2 — So ist der Satz zu verstehen", "lesen2SentenceExercise"),
  lesen2Exam: fixedReading(
    "b2-day01-lesen2-pruefung",
    "Lesen 2 — Prüfungsfragen",
    "Lies den Text ein letztes Mal.",
    passageTwo,
    [
      choice("p1", "", "Was ist die Hauptaussage?", ["Ehrenamt hilft Einrichtungen, verlangt aber Zeit und muss zum Alltag passen.", "Ehrenamt ersetzt jedes Gehalt.", "Nur Menschen ohne Kinder können helfen.", "Vereine brauchen keine Zuverlässigkeit."], "Ehrenamt hilft Einrichtungen, verlangt aber Zeit und muss zum Alltag passen.", "Der Text nennt Nutzen und dann die praktischen Grenzen."),
      choice("p2", "", "Was setzt Ehrenamt laut Text voraus?", ["Zeit und Zuverlässigkeit", "ein Gehalt", "ein neues Gerät", "eine tägliche Absage"], "Zeit und Zuverlässigkeit", "Das steht am Anfang des zweiten Absatzes."),
      choice("p3", "", "Was sollte eine Stadt tun, wenn sie mehr Freiwillige möchte?", ["Aufgaben anbieten, die sich mit dem Alltag vertragen", "jede flexible Zeit verbieten", "Besuchsdienste abschaffen", "nur bezahltes Personal einsetzen"], "Aufgaben anbieten, die sich mit dem Alltag vertragen", "Das ist die Folgerung im letzten Satz."),
    ]
  ),
  lesen2ExamKey: fixedKey("Lesen 2 — Passende Prüfungsantworten", "lesen2Exam"),

  grammarExplain: {
    type: "message",
    title: `Grammatik — ${grammar.title}`,
    message: `
${grammar.focus}

Im Lesetext steht:

… behalten manche Menschen ältere Modelle, weil ein Austausch teuer ist und der Spareffekt sich erst nach Jahren zeigt.

weil leitet einen Nebensatz ein. Das finite Verb steht am Ende: ist.
Der Grund ist nicht der Gegensatz. Der Gegensatz steht bei obwohl. weil antwortet auf die Frage: Warum?

Weitere Beispiele:
Sie schalten die Geräte aus, weil der Stand-by-Modus Strom verbraucht.
Viele helfen im Verein, weil bezahltes Personal fehlt.
`,
  },

  grammarExercise: fixedReading(
    "b2-day01-grammatik-weil",
    "Grammatik — weil",
    "Wähle die Form, die zu einem weil-Satz passt. Die passende Antwort kommt danach, ohne eine Bewertung in richtig oder falsch.",
    "weil ein Austausch teuer ist",
    [
      choice("g1", "", "Welche Fortsetzung ist ein korrekter weil-Satz?", ["weil ein Austausch teuer ist", "weil ein Austausch ist teuer", "weil ist ein Austausch teuer", "weil teuer ein Austausch"], "weil ein Austausch teuer ist", "Nach weil steht das Subjekt, dann die übrigen Angaben, und das finite Verb am Ende."),
      choice("g2", "", "Welche Frage beantwortet weil?", ["Warum?", "Wo?", "Wer?", "Wie viele?"], "Warum?", "weil nennt einen Grund."),
      choice("g3", "", "Welche Aussage passt zu obwohl und weil im Lesetext?", ["obwohl nennt den Gegensatz, weil nennt den Grund.", "beide nennen nur einen Grund", "obwohl nennt den Grund, weil nennt den Ort", "keines von beiden verändert die Wortstellung"], "obwohl nennt den Gegensatz, weil nennt den Grund.", "Die Geräte sparen Strom, trotzdem bleiben alte Modelle, und zwar wegen der Kosten."),
    ]
  ),
  grammarKey: fixedKey("Grammatik — Die passende Form", "grammarExercise"),

  hoeren1Play: audioStop(
    "Hören 1 — Erstes Hören",
    "Höre den Beitrag einmal. Das Transkript bleibt verdeckt. Danach markierst du die Sätze, die wirklich vorkommen.",
    "tts:b2-day01-hoeren-1",
    hoerenOneScript
  ),

  hoeren1Phrases: listeningExercise(
    "b2-day01-hoeren1-saetze",
    "Hören 1 — Welche Sätze waren enthalten?",
    "Markiere alle Sätze, die im Beitrag vorkommen. Es sind auch Sätze dabei, die nicht vorkommen.",
    hoerenOneScript,
    "tts:b2-day01-hoeren-1",
    [
      {
        id: "h1-phrases",
        type: "multi-select",
        question: "Welche Sätze kommen im Beitrag vor?",
        options: [
          "Ein loser Schalter lässt sich oft reparieren.",
          "Nicht jede Reparatur lohnt sich.",
          "Die Entscheidung bleibt bei den Besitzerinnen und Besitzern.",
          "Die Werkstatt verbietet jeden Neukauf.",
          "Der Beitrag handelt von Flugreisen.",
        ],
        correctAnswer: [
          "Ein loser Schalter lässt sich oft reparieren.",
          "Nicht jede Reparatur lohnt sich.",
          "Die Entscheidung bleibt bei den Besitzerinnen und Besitzern.",
        ],
        explanation: "Die ersten drei Sätze stehen so im Beitrag. Neukauf wird nicht verboten, und Flugreisen kommen nicht vor.",
      },
    ]
  ),
  hoeren1PhraseKey: fixedKey("Hören 1 — Diese Sätze waren im Beitrag", "hoeren1Phrases"),

  hoeren1Gaps: listeningExercise(
    "b2-day01-hoeren1-luecken",
    "Hören 1 — Zweites Hören",
    "Höre noch einmal. Wähle das fehlende Stück aus dem Beitrag.",
    hoerenOneScript,
    "tts:b2-day01-hoeren-1",
    [
      choice("gap1", "", "Ein ___ Schalter lässt sich oft reparieren.", ["loser", "neuer", "teurer", "öffentlicher"], "loser", "Im Beitrag ist der Schalter lose, nicht neu."),
      choice("gap2", "", "Nicht jede Reparatur ___ .", ["lohnt sich", "ist verboten", "dauert ein Jahr", "kostet nichts"], "lohnt sich", "Der Beitrag schränkt die Reparatur ein."),
      choice("gap3", "", "Die Entscheidung bleibt bei ___ .", ["den Besitzerinnen und Besitzern", "der Stadtverwaltung", "den Herstellern", "den Nachbarn"], "den Besitzerinnen und Besitzern", "So endet der Beitrag."),
    ]
  ),
  hoeren1GapKey: fixedKey("Hören 1 — Die fehlenden Stücke", "hoeren1Gaps"),

  hoeren1Meaning: listeningExercise(
    "b2-day01-hoeren1-bedeutung",
    "Hören 1 — Drittes Hören",
    "Höre ein letztes Mal und beantworte die Fragen zum Inhalt.",
    hoerenOneScript,
    "tts:b2-day01-hoeren-1",
    [
      choice("hm1", "", "Worum geht es hauptsächlich?", ["Darum, wann sich eine Reparatur lohnt und wer entscheidet.", "Darum, dass jeder Neukauf verboten ist.", "Darum, Flugreisen zu vermeiden.", "Darum, dass kein Gerät repariert werden kann."], "Darum, wann sich eine Reparatur lohnt und wer entscheidet.", "Der Beitrag nennt Reparatur, Grenze und Entscheidung."),
      choice("hm2", "", "Wann kann ein Neukauf sinnvoller sein?", ["wenn ein altes Gerät sehr viel Strom verbraucht", "wenn ein Schalter lose ist", "immer", "nie"], "wenn ein altes Gerät sehr viel Strom verbraucht", "Das ist die Bedingung im Beitrag."),
      choice("hm3", "", "Wer entscheidet am Ende?", ["die Besitzerinnen und Besitzer", "nur die Werkstatt", "die Nachbarn", "der Hersteller"], "die Besitzerinnen und Besitzer", "Der letzte Satz sagt das."),
    ]
  ),
  hoeren1MeaningKey: fixedKey("Hören 1 — Passende Antworten", "hoeren1Meaning"),

  hoeren2Play: audioStop(
    "Hören 2 — Erstes Hören",
    "Höre das Gespräch zwischen Anna und Markus. Danach ordnest du die Sätze den Personen zu.",
    "tts:b2-day01-hoeren-2",
    hoerenTwoScript
  ),

  hoeren2Speakers: {
    exercise: {
      id: "b2-day01-hoeren2-stimmen",
      type: "listening",
      track: "PRUFI",
      title: "Hören 2 — Wer sagt das?",
      instruction: "Wähle für jeden Satz die Person, die ihn sagt.",
      neutralFeedback: "Die passende Zuordnung steht auf der nächsten Seite.",
      contentType: "audio",
      content: {
        audio: {
          source: "tts:b2-day01-hoeren-2",
          script: hoerenTwoScript,
          playback: { allowReplay: true, maxReplays: 3 },
        },
        questions: [
          choice("sp1", "", "Ich spare den Weg und kann mich zu Hause besser konzentrieren.", ["Anna", "Markus"], "Anna", "Anna nennt den Vorteil des Homeoffice."),
          choice("sp2", "", "Zu Hause lenkt mich der Haushalt ab.", ["Anna", "Markus"], "Markus", "Das ist Markus' Einwand."),
          choice("sp3", "", "Bei uns gibt es feste Bürotage für Besprechungen.", ["Anna", "Markus"], "Anna", "Anna beschreibt ihre Regelung."),
          choice("sp4", "", "Das wäre für mich nur in Ordnung, wenn dringende Fragen schnell geklärt werden.", ["Anna", "Markus"], "Markus", "Markus nennt seine Bedingung."),
        ],
      },
      response: { type: "text", required: true },
      assessment: {
        signals: ["listening_detail"],
        scored: true,
        contributesToLearnerState: true,
      },
    },
  },
  hoeren2SpeakerKey: fixedKey("Hören 2 — Wer was sagt", "hoeren2Speakers"),

  hoeren2Check: listeningExercise(
    "b2-day01-hoeren2-wahr",
    "Hören 2 — Zweites Hören",
    "Höre noch einmal. Entscheide, ob die Aussage zum Gespräch passt.",
    hoerenTwoScript,
    "tts:b2-day01-hoeren-2",
    [
      choice("tf1", "", "Anna lehnt Homeoffice ab.", ["Stimmt", "Stimmt nicht"], "Stimmt nicht", "Anna arbeitet bereits zwei Tage im Homeoffice und nennt Vorteile."),
      choice("tf2", "", "Markus ist sofort ohne Bedingung einverstanden.", ["Stimmt", "Stimmt nicht"], "Stimmt nicht", "Er nennt eine Bedingung: Dringende Fragen müssen schnell geklärt werden."),
      choice("tf3", "", "Anna sagt, Homeoffice ergänzt das Büro.", ["Stimmt", "Stimmt nicht"], "Stimmt", "So schließt sie das Gespräch."),
      choice("tf4", "", "Markus sagt, dass ihn zu Hause der Haushalt ablenkt.", ["Stimmt", "Stimmt nicht"], "Stimmt", "Das ist sein konkreter Einwand."),
    ]
  ),
  hoeren2CheckKey: fixedKey("Hören 2 — Was zum Gespräch passt", "hoeren2Check"),

  hoeren2Final: listeningExercise(
    "b2-day01-hoeren2-schluss",
    "Hören 2 — Letztes Hören",
    "Höre ein letztes Mal und beantworte die Fragen zum Gespräch.",
    hoerenTwoScript,
    "tts:b2-day01-hoeren-2",
    [
      choice("f1", "", "Worin sind Anna und Markus nicht einig?", ["ob Homeoffice für die eigene Arbeit gut passt", "ob es Büros gibt", "ob Besprechungen existieren", "ob Wege Zeit kosten"], "ob Homeoffice für die eigene Arbeit gut passt", "Anna nutzt es gern, Markus fühlt sich zu Hause abgelenkt."),
      choice("f2", "", "Welche Lösung nennt Anna?", ["feste Bürotage und eine kurze tägliche Besprechung", "Homeoffice an allen Tagen ohne Kontakt", "die Abschaffung des Büros", "keine Besprechungen mehr"], "feste Bürotage und eine kurze tägliche Besprechung", "Beides sagt sie im Gespräch."),
      choice("f3", "", "Was ist eine faire Zusammenfassung?", ["Homeoffice kann das Büro ergänzen, wenn dringende Fragen geklärt werden.", "Homeoffice ist für beide unmöglich.", "Markus möchte nur von zu Hause arbeiten.", "Anna möchte das Büro jeden Tag."], "Homeoffice kann das Büro ergänzen, wenn dringende Fragen geklärt werden.", "Das verbindet Annas Schluss mit Markus' Bedingung."),
    ]
  ),
  hoeren2FinalKey: fixedKey("Hören 2 — Passende Antworten", "hoeren2Final"),

  dayClose: {
    type: "message",
    title: "Tag 1 ist geschafft",
    message: `
Du hast zwei Lesetexte, die Grammatik mit weil und zwei Hörtexte bearbeitet.

Du musst nicht jedes Wort getroffen haben. Was unsicher geblieben ist, kann später wiederkommen.

Als Nächstes gibt es nur zwei Wege: den nächsten PRÜFI-Tag oder ein Gespräch mit FLIESI. Es gibt kein offenes Fragefeld.
`,
  },

  completion: {
    sessionCompletion: {
      enabled: true,
      message:
        "Möchtest du mit Tag 2 bei PRÜFI weiterlesen oder mit FLIESI über das heutige Thema sprechen?",
      choices: [
        { type: "continue_prufi", target: "next_day" },
        { type: "practice_fliesi", returnTo: "next_day" },
      ],
    },
  },
};
