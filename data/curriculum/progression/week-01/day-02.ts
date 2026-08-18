/**
 * PRÜFI — B2 EXAM TRACK
 * DAY 02
 *
 * Topic: Klimawandel
 * English: Climate Change
 *
 * Main skills:
 *
 *   SPRECHEN — Teil 1: Vortrag halten
 *   SCHREIBEN — Teil 1: Forumsbeitrag / Blogbeitrag
 *
 * Day 02 has a strong production focus.
 *
 * The learner moves from:
 *
 *   understanding a model
 *        ↓
 *   identifying its structure
 *        ↓
 *   collecting language
 *        ↓
 *   controlled reconstruction
 *        ↓
 *   independent writing
 *        ↓
 *   independent speaking
 *        ↓
 *   voice-note submission
 *        ↓
 *   feedback
 *        ↓
 *   repetition
 *
 * IMPORTANT:
 *
 * This lesson is NOT intended to make the learner memorise
 * one presentation word-for-word.
 *
 * The purpose is to teach a reusable presentation architecture
 * that can later be transferred to completely different topics.
 *
 * Goethe B2 Sprechen Teil 1:
 *
 *   - approximately 4 minutes
 *   - introduction
 *   - main part
 *   - conclusion
 *   - presentation followed by questions
 *
 * Prüfi additionally breaks the presentation into teachable
 * functional blocks so the learner understands HOW to build
 * a presentation rather than memorising one script.
 */


export const day02 = {

  id: "b2-day-02",


  /* ============================================================
   * META
   * ============================================================
   */

  meta: {

    day: 2,

    levelTarget: "B2",

    topic: "Klimawandel",

    englishTopic: "Climate Change",

    skills: [
      "sprechen",
      "schreiben",
      "vocabulary",
      "grammar-in-use",
      "argumentation",
      "presentation",
      "voice-practice",
    ],

    examModules: [
      "Goethe B2 Sprechen Teil 1",
      "Goethe B2 Schreiben Teil 1",
    ],

    estimatedMinutes: 100,

    difficulty:
      "B2",

    previousDay:
      "Umweltverschmutzung",

    pedagogicalPrinciple:
      "Teach the learner a reusable production framework before demanding independent production.",

    coreGoal:
      "The learner should be able to construct and deliver a structured B2 presentation and a related written forum contribution without copying the model.",

    transferGoal:
      "The learner should be able to reuse the presentation and writing architecture with a new topic.",

    progressionGoal: [
      "Move from recognition to controlled production.",
      "Move from controlled production to spontaneous production.",
      "Collect evidence for speaking, writing and spoken automaticity.",
    ],
  },


  /* ============================================================
   * BLOCK 0 — WELCOME
   * ============================================================
   */

  welcome: {

    type: "message",

    message: `
Willkommen zu Tag 2 von Prüfi! 👋

Heute verlassen wir den Bereich des reinen Verstehens
und beginnen mit der aktiven Sprachproduktion.

Unser heutiges Thema ist:

🌍 KLIMAWANDEL

Heute trainieren wir zwei wichtige B2-Prüfungsbereiche:

🗣️ SPRECHEN
✍️ SCHREIBEN

Dabei geht es nicht nur darum, gute Sätze zu kennen.

Du sollst lernen, wie du deine Gedanken:

• strukturierst,
• miteinander verbindest,
• begründest,
• vergleichst,
• Vor- und Nachteile erklärst,
• deine Meinung ausdrückst
• und am Ende überzeugend zusammenfasst.

Das Wichtigste heute:

Du sollst nicht eine einzige Präsentation auswendig lernen.

Du sollst ein System lernen, mit dem du viele verschiedene
B2-Themen bearbeiten kannst.

Am Ende wirst du:

1. eine Modellpräsentation analysieren,
2. ihre Bausteine kennenlernen,
3. verschiedene Formulierungen für jeden Baustein sammeln,
4. deine eigene Präsentation schreiben,
5. sie sprechen,
6. eine Sprachnachricht aufnehmen
7. und anschließend gezieltes Feedback von Prüfi bekommen.

Bereit?

Dann beginnen wir.
`
  },


  /* ============================================================
   * BLOCK 1 — GOETHE EXAM ORIENTATION
   * ============================================================
   */

  examOrientation: {

    type: "teaching",

    title:
      "Was ist Sprechen Teil 1?",

    message: `
Bevor wir mit unserem Thema beginnen, schauen wir uns kurz
die Prüfungsaufgabe an.

Im Goethe-Zertifikat B2 besteht Sprechen Teil 1 aus einem
kurzen Vortrag.

Du hast ungefähr vier Minuten für deinen Vortrag.

Du bekommst ein Thema mit bestimmten Punkten, die du
bearbeiten sollst.

Danach stellen dir die anderen Teilnehmenden bzw. die
Prüfenden Fragen zu deinem Vortrag.

Für deinen Vortrag brauchst du deshalb drei große Bereiche:

1. EINLEITUNG
2. HAUPTTEIL
3. SCHLUSS

Aber wir werden diese drei Bereiche für das Lernen noch
genauer aufteilen.

Unser Prüfi-System arbeitet heute mit fünf Bausteinen:

① Allgemeine Einleitung
② Thematische Einleitung
③ Möglichkeiten / Aspekte
④ Vorteile, Nachteile und Bewertung
⑤ Schluss

Diese fünf Bausteine helfen dir dabei, auch unter
Prüfungsstress den Überblick zu behalten.

Wichtig:

Du sollst in der echten Prüfung NICHT einfach einen
auswendig gelernten Text aufsagen.

Du sollst frei sprechen und deine Stichpunkte als Hilfe
verwenden.

Deshalb trainieren wir heute verschiedene Formulierungen
für dieselbe Funktion.
`
  },


  /* ============================================================
   * BLOCK 2 — THE GOETHE TASK
   * ============================================================
   */

  speakingTask: {

    type: "exam-task",

    title:
      "Goethe B2 Sprechen Teil 1 — Klimawandel",

    task: `
Sie nehmen an einem Seminar teil und sollen dort einen
kurzen Vortrag halten.

Thema:

KLIMAWANDEL

Sprechen Sie über verschiedene Möglichkeiten bzw.
Maßnahmen gegen den Klimawandel.

Gehen Sie dabei auf folgende Punkte ein:

• Beschreiben Sie mehrere Möglichkeiten.
• Nennen Sie Vorteile und Nachteile.
• Bewerten Sie die Möglichkeiten.
• Beschreiben Sie eine Möglichkeit genauer.
• Sagen Sie Ihre Meinung dazu.
`,

    examInstruction: `
Bereiten Sie sich auf einen Vortrag von ungefähr vier Minuten vor.

Machen Sie sich während der Vorbereitungszeit nur
Stichpunkte.

Versuchen Sie später frei zu sprechen.

Lesen Sie den Vortrag nicht einfach ab.
`
  },


  /* ============================================================
   * BLOCK 3 — MODEL PRESENTATION
   * ============================================================
   */

  modelPresentation: {

    type: "model",

    title:
      "Modellpräsentation — Klimawandel",

    targetDuration:
      "ca. 4 Minuten",

    script: `

[1 — ALLGEMEINE EINLEITUNG]

Guten Tag zusammen.

Heute möchte ich über ein Thema sprechen, das uns alle
betrifft und in den letzten Jahren immer wichtiger geworden ist.

Ich habe mich für dieses Thema entschieden, weil es nicht nur
für die Politik und die Wirtschaft relevant ist, sondern auch
unseren Alltag direkt beeinflusst.


[2 — THEMATISCHE EINLEITUNG]

Mein Thema lautet Klimawandel.

Wenn man heute über die Zukunft unserer Gesellschaft spricht,
kommt man an diesem Thema kaum vorbei.

Steigende Temperaturen, extreme Wetterereignisse und die
Veränderung unserer natürlichen Lebensgrundlagen zeigen,
dass der Klimawandel keine weit entfernte Zukunftsfrage mehr ist.

Deshalb stellt sich die Frage:

Was können wir eigentlich tun, um den Klimawandel zu
begrenzen?


[3 — MÖGLICHKEITEN]

Meiner Meinung nach gibt es verschiedene Möglichkeiten,
wie wir den Klimaschutz im Alltag und in der Gesellschaft
verbessern können.

Eine Möglichkeit besteht darin, häufiger öffentliche
Verkehrsmittel zu benutzen oder mit dem Fahrrad zu fahren.

Eine zweite Möglichkeit wäre, weniger Energie zu verbrauchen,
zum Beispiel indem man Strom spart, weniger heizt und
energieeffiziente Geräte verwendet.

Eine weitere Möglichkeit besteht darin, bewusster zu
konsumieren. Dazu gehört beispielsweise, weniger
wegzuwerfen, regionale Produkte zu kaufen und Produkte
länger zu benutzen.


[4 — VORTEILE, NACHTEILE UND BEWERTUNG]

Diese Möglichkeiten haben sowohl Vorteile als auch Nachteile.

Ein großer Vorteil des öffentlichen Nahverkehrs ist, dass
dadurch weniger Autos auf den Straßen unterwegs sind und
somit weniger CO₂ ausgestoßen wird.

Allerdings gibt es auch Nachteile. In manchen Regionen sind
öffentliche Verkehrsmittel nicht zuverlässig oder nicht
ausreichend vorhanden. Außerdem können Fahrten mit Bus
und Bahn manchmal länger dauern.

Auch Energiesparen hat viele Vorteile. Man schützt nicht nur
das Klima, sondern kann gleichzeitig die eigenen Energiekosten
senken.

Auf der anderen Seite braucht es manchmal Zeit und Geld,
um beispielsweise alte Geräte durch energieeffiziente Geräte
zu ersetzen.

Beim Konsum ist es ähnlich. Bewusster Konsum kann die Umwelt
entlasten und langfristig Ressourcen sparen. Allerdings ist es
nicht immer einfach, im Alltag konsequent darauf zu achten.


[5 — EINE MÖGLICHKEIT GENAUER + MEINE MEINUNG]

Ich persönlich halte die Nutzung öffentlicher Verkehrsmittel
und des Fahrrads für eine besonders sinnvolle Möglichkeit.

Der Grund dafür ist, dass diese Maßnahme relativ einfach in
den Alltag integriert werden kann.

Natürlich ist das nicht für jeden Menschen gleich gut möglich.
Wer auf dem Land lebt oder weit von seinem Arbeitsplatz
entfernt wohnt, ist teilweise auf ein Auto angewiesen.

Trotzdem bin ich der Auffassung, dass wir dort, wo es möglich
ist, häufiger auf das Auto verzichten sollten.

Aus meiner Sicht ist Klimaschutz keine Aufgabe, die nur die
Politik oder große Unternehmen betrifft.

Auch jeder Einzelne kann einen Beitrag leisten.


[6 — SCHLUSS]

Zusammenfassend lässt sich sagen, dass es verschiedene
Möglichkeiten gibt, den Klimawandel zu bekämpfen.

Keine einzelne Maßnahme wird das Problem allein lösen.

Entscheidend ist vielmehr, dass Politik, Unternehmen und
Privatpersonen gemeinsam handeln.

Ich bin davon überzeugt, dass auch kleine Veränderungen im
Alltag langfristig eine große Wirkung haben können.

Damit bin ich am Ende meines Vortrags.

Vielen Dank für Ihre Aufmerksamkeit.
`
  },


  /* ============================================================
   * BLOCK 4 — MODEL ANALYSIS
   * ============================================================
   */

  presentationStructure: {

    type: "analysis",

    instruction: `
Prüfi zerlegt jetzt die Präsentation.

Lies jeweils einen Abschnitt.

Versuche zuerst selbst zu erkennen:

• Welche Funktion hat dieser Abschnitt?
• Warum steht er an dieser Stelle?
• Welche Informationen gibt er dem Zuhörer?
• Welche Formulierungen könnte man austauschen?
`,

    sections: [

      {
        id: "generic-opening",

        number: 1,

        title:
          "Allgemeine Einleitung",

        purpose:
          "Die Präsentation eröffnen und das Thema allgemein einführen.",

        model:

          "Guten Tag zusammen. Heute möchte ich über ein Thema sprechen, das uns alle betrifft und in den letzten Jahren immer wichtiger geworden ist.",

        explanation: `
Diese Einleitung ist noch nicht sehr spezifisch.

Sie könnte zu sehr vielen B2-Themen passen.

Genau das macht sie nützlich.

Du brauchst in der Prüfung nicht jedes Mal eine völlig
neue Einleitung zu erfinden.

Du kannst eine allgemeine Struktur vorbereiten und sie
anschließend an das konkrete Thema anpassen.
`,

        alternatives: [

          "Guten Tag zusammen. Heute möchte ich über ein Thema sprechen, das in unserer heutigen Gesellschaft eine wichtige Rolle spielt.",

          "Hallo zusammen. In meinem heutigen Vortrag geht es um ein Thema, das heutzutage immer mehr an Bedeutung gewinnt.",

          "Guten Tag. Ich möchte heute ein Thema vorstellen, über das in unserer Gesellschaft häufig diskutiert wird.",

          "Heute möchte ich mich mit einem Thema beschäftigen, das sowohl unseren Alltag als auch unsere Zukunft betrifft.",

          "Mein heutiger Vortrag beschäftigt sich mit einem Thema, das aus unserem modernen Leben kaum noch wegzudenken ist.",

          "Ich möchte heute über ein Thema sprechen, das meiner Meinung nach für unsere Gesellschaft von großer Bedeutung ist.",

          "In meinem heutigen Vortrag möchte ich ein Thema näher betrachten, das uns alle in unterschiedlicher Weise betrifft.",

          "Heute geht es in meinem Vortrag um ein aktuelles Thema, das sowohl Chancen als auch Herausforderungen mit sich bringt.",
        ],

        learnerTask: `
Welche dieser Einleitungen gefällt dir am besten?

Wähle zwei aus und erkläre kurz, warum.
`
      },


      {
        id: "topic-introduction",

        number: 2,

        title:
          "Thematische Einleitung",

        purpose:
          "Das allgemeine Thema konkret benennen und seine Relevanz erklären.",

        model:

          "Mein Thema lautet Klimawandel. Wenn man heute über die Zukunft unserer Gesellschaft spricht, kommt man an diesem Thema kaum vorbei.",

        explanation: `
Jetzt wird die Einleitung konkreter.

Der erste Abschnitt könnte fast zu jedem Thema passen.

Hier muss der Vortrag deutlich auf das konkrete Thema
Klimawandel eingehen.

Eine gute thematische Einleitung kann:

• das Thema definieren,
• seine Aktualität nennen,
• seine Bedeutung erklären,
• eine Frage aufwerfen
• oder zu den Möglichkeiten überleiten.
`,

        alternatives: [

          "Mein heutiges Thema ist der Klimawandel, der inzwischen zu den größten Herausforderungen unserer Zeit gehört.",

          "Heute möchte ich über den Klimawandel sprechen, weil dieses Thema sowohl unsere Gegenwart als auch unsere Zukunft betrifft.",

          "Der Klimawandel ist heutzutage ein viel diskutiertes Thema, weil seine Auswirkungen immer deutlicher zu spüren sind.",

          "Wenn wir über die Zukunft unseres Planeten sprechen, spielt der Klimawandel eine zentrale Rolle.",

          "Der Klimawandel betrifft nicht nur die Umwelt, sondern auch Wirtschaft, Politik und unseren persönlichen Alltag.",

          "In den vergangenen Jahren ist der Klimawandel immer stärker in den Mittelpunkt der öffentlichen Diskussion gerückt.",

          "Extreme Wetterereignisse und steigende Temperaturen zeigen, dass der Klimawandel längst keine rein theoretische Frage mehr ist.",

          "Deshalb stellt sich für mich die Frage, welche Möglichkeiten wir haben, dieser Entwicklung entgegenzuwirken.",
        ],

        learnerTask: `
Wähle eine andere thematische Einleitung als die aus
der Modellpräsentation.

Schreibe sie für dein eigenes Manuskript auf.
`
      },


      {
        id: "possibilities",

        number: 3,

        title:
          "Möglichkeiten / Maßnahmen",

        purpose:
          "Mehrere Möglichkeiten nennen und sinnvoll strukturieren.",

        model:

          "Eine Möglichkeit besteht darin, häufiger öffentliche Verkehrsmittel zu benutzen oder mit dem Fahrrad zu fahren. Eine zweite Möglichkeit wäre, weniger Energie zu verbrauchen. Eine weitere Möglichkeit besteht darin, bewusster zu konsumieren.",

        explanation: `
Im Goethe-Teil-1-Vortrag musst du die geforderten Aspekte
klar bearbeiten.

Deshalb solltest du nicht einfach drei Ideen ohne Verbindung
aneinanderreihen.

Nutze sprachliche Signale.

Beispielsweise:

• eine Möglichkeit besteht darin ...
• eine weitere Möglichkeit wäre ...
• außerdem ...
• darüber hinaus ...
• eine andere Maßnahme wäre ...
• nicht zuletzt ...
`,

        alternatives: [

          "Eine Möglichkeit besteht darin, ...",

          "Eine weitere Möglichkeit wäre, ...",

          "Darüber hinaus könnte man ...",

          "Eine andere Maßnahme wäre, ...",

          "Außerdem besteht die Möglichkeit, ...",

          "Nicht zuletzt könnte man ...",

          "Man könnte beispielsweise ...",

          "Eine besonders interessante Möglichkeit wäre ...",

          "Zu den wichtigsten Maßnahmen gehört meiner Meinung nach ...",

          "Es gibt verschiedene Ansätze. Dazu gehört unter anderem ...",
        ],

        climateChangePossibilities: [

          "öffentliche Verkehrsmittel benutzen",

          "mehr Fahrrad fahren",

          "Energie sparen",

          "weniger Fleisch konsumieren",

          "weniger Produkte wegwerfen",

          "regionale Produkte kaufen",

          "erneuerbare Energien nutzen",

          "weniger fliegen",

          "Gebäude energieeffizienter machen",

          "Plastik und Einwegprodukte reduzieren",

          "mehr Bäume pflanzen",

          "Unternehmen stärker zum Klimaschutz verpflichten",
        ],

        learnerTask: `
Wähle drei Möglichkeiten aus.

Verbinde jede Möglichkeit mit einer anderen
Einleitungsformulierung.

Verwende nicht dreimal:

"Eine Möglichkeit ist ..."
`
      },


      {
        id: "advantages-disadvantages",

        number: 4,

        title:
          "Vorteile, Nachteile und Bewertung",

        purpose:
          "Argumente entwickeln und Möglichkeiten bewerten.",

        explanation: `
Auf B2 reicht es nicht, nur zu sagen:

"Das ist gut."

Du musst erklären:

WARUM?

Ein gutes Argument besteht deshalb häufig aus:

Aussage
+
Begründung
+
möglicherweise Beispiel oder Folge.

Beispiel:

Ein großer Vorteil des Fahrrads ist, dass es
umweltfreundlich ist.

Warum?

Weil dabei keine direkten CO₂-Emissionen entstehen.

Noch stärker:

Ein großer Vorteil des Fahrrads ist, dass es
umweltfreundlich ist, weil dadurch viele kurze
Autofahrten vermieden werden können.
`,

        advantageStarters: [

          "Ein großer Vorteil ist, dass ...",

          "Ein wesentlicher Vorteil besteht darin, dass ...",

          "Dafür spricht vor allem, dass ...",

          "Ein weiterer Vorteil ist ...",

          "Besonders positiv finde ich, dass ...",

          "Ein wichtiger Pluspunkt ist, dass ...",

          "Nicht zu unterschätzen ist außerdem, dass ...",

          "Ein weiterer Aspekt, der dafür spricht, ist ...",
        ],

        disadvantageStarters: [

          "Allerdings gibt es auch einige Nachteile.",

          "Auf der anderen Seite darf man nicht vergessen, dass ...",

          "Ein Nachteil besteht darin, dass ...",

          "Dagegen spricht, dass ...",

          "Problematisch kann jedoch sein, dass ...",

          "Ein weiterer Nachteil ist ...",

          "Kritisch sehe ich vor allem, dass ...",

          "Natürlich gibt es auch eine andere Seite.",
        ],

        evaluationStarters: [

          "Meiner Meinung nach überwiegen jedoch die Vorteile.",

          "Insgesamt halte ich diese Möglichkeit für sinnvoll.",

          "Für mich sind die Vorteile größer als die Nachteile.",

          "Trotz dieser Nachteile halte ich diese Lösung für sinnvoll.",

          "Ob diese Möglichkeit sinnvoll ist, hängt stark von der jeweiligen Situation ab.",

          "Ich persönlich würde diese Möglichkeit bevorzugen, weil ...",

          "Aus meiner Sicht ist diese Maßnahme besonders effektiv, weil ...",
        ],

        learnerTask: `
Wähle zwei Möglichkeiten aus deiner Liste.

Nenne für jede:

• einen Vorteil
• einen Nachteil
• deine Bewertung

Versuche, unterschiedliche Formulierungen zu verwenden.
`
      },


      {
        id: "specific-option",

        number: 5,

        title:
          "Eine Möglichkeit genauer beschreiben",

        purpose:
          "Eine ausgewählte Möglichkeit detaillierter erklären.",

        explanation: `
Im Goethe-Format kann verlangt werden, eine Möglichkeit
genauer zu beschreiben.

Hier solltest du nicht einfach den gleichen Satz wiederholen.

Du kannst erklären:

• wie die Möglichkeit funktioniert,
• warum sie sinnvoll ist,
• für wen sie geeignet ist,
• welche Probleme entstehen können,
• und warum du sie bevorzugst oder nicht bevorzugst.
`,

        starters: [

          "Auf eine Möglichkeit möchte ich nun genauer eingehen.",

          "Eine dieser Möglichkeiten möchte ich etwas genauer beschreiben.",

          "Besonders interessant finde ich dabei ...",

          "Ich möchte an dieser Stelle näher auf ... eingehen.",

          "Von den genannten Möglichkeiten halte ich ... für besonders interessant.",

          "Lassen Sie mich eine dieser Möglichkeiten etwas genauer betrachten.",
        ],

        learnerTask: `
Wähle eine Möglichkeit.

Erkläre sie in vier bis fünf Sätzen genauer.
`
      },


      {
        id: "conclusion",

        number: 6,

        title:
          "Schluss",

        purpose:
          "Die Präsentation abrunden und die eigene Position klar zusammenfassen.",

        model:

          "Zusammenfassend lässt sich sagen, dass es verschiedene Möglichkeiten gibt, den Klimawandel zu bekämpfen. Keine einzelne Maßnahme wird das Problem allein lösen. Entscheidend ist vielmehr, dass Politik, Unternehmen und Privatpersonen gemeinsam handeln.",

        explanation: `
Ein guter Schluss sollte nicht plötzlich aufhören.

Er sollte dem Zuhörer zeigen:

"Jetzt ist meine Präsentation abgeschlossen."

Ein Schluss kann:

• zusammenfassen,
• die eigene Meinung wiederholen,
• einen Ausblick geben,
• eine Empfehlung formulieren
• oder die Bedeutung des Themas hervorheben.
`,

        alternatives: [

          "Zusammenfassend lässt sich sagen, dass ...",

          "Abschließend möchte ich betonen, dass ...",

          "Zum Schluss möchte ich noch einmal hervorheben, dass ...",

          "Alles in allem bin ich der Meinung, dass ...",

          "Aus meiner Sicht lässt sich abschließend sagen, dass ...",

          "Zusammenfassend denke ich, dass ...",

          "Abschließend möchte ich festhalten, dass ...",

          "Zum Schluss bleibt für mich festzuhalten, dass ...",

          "Damit komme ich zum Ende meines Vortrags.",

          "Vielen Dank für Ihre Aufmerksamkeit.",
        ],

        learnerTask: `
Wähle eine andere Schlussformulierung als die
aus der Modellpräsentation.

Schreibe deinen eigenen Schluss.
`
      },
    ],
  },


  /* ============================================================
   * BLOCK 5 — LANGUAGE BANK
   * ============================================================
   */

  speakingLanguageBank: {

    type: "reference",

    title:
      "B2 Präsentationssprache",

    opening: [

      "Heute möchte ich über ... sprechen.",

      "In meinem heutigen Vortrag geht es um ...",

      "Ich möchte mich heute mit dem Thema ... beschäftigen.",

      "Mein heutiger Vortrag beschäftigt sich mit ...",

      "Heute geht es um ein Thema, das ...",

      "Ich möchte heute ein Thema vorstellen, das ...",
    ],

    introducingTopic: [

      "Das Thema ist heutzutage besonders relevant, weil ...",

      "Dieses Thema gewinnt zunehmend an Bedeutung, weil ...",

      "Wenn man über ... spricht, darf man nicht vergessen, dass ...",

      "Das Thema betrifft sowohl ... als auch ...",

      "In den vergangenen Jahren hat dieses Thema an Bedeutung gewonnen.",
    ],

    listing: [

      "Es gibt verschiedene Möglichkeiten, ...",

      "Eine Möglichkeit besteht darin, ...",

      "Eine weitere Möglichkeit wäre, ...",

      "Darüber hinaus könnte man ...",

      "Außerdem besteht die Möglichkeit, ...",

      "Nicht zuletzt sollte man ...",

      "Eine weitere Maßnahme wäre ...",
    ],

    advantages: [

      "Ein großer Vorteil ist, dass ...",

      "Ein wesentlicher Vorteil besteht darin, dass ...",

      "Dafür spricht vor allem, dass ...",

      "Ein weiterer Pluspunkt ist ...",

      "Besonders positiv finde ich, dass ...",
    ],

    disadvantages: [

      "Allerdings gibt es auch einige Nachteile.",

      "Auf der anderen Seite ...",

      "Dagegen spricht, dass ...",

      "Ein Nachteil besteht darin, dass ...",

      "Problematisch kann jedoch sein, dass ...",

      "Kritisch sehe ich vor allem, dass ...",
    ],

    opinion: [

      "Meiner Meinung nach ...",

      "Meines Erachtens ...",

      "Ich bin der Auffassung, dass ...",

      "Ich vertrete die Ansicht, dass ...",

      "Aus meiner Sicht ...",

      "Ich persönlich halte ... für ...",

      "Ich bin davon überzeugt, dass ...",
    ],

    conclusion: [

      "Zusammenfassend lässt sich sagen, dass ...",

      "Abschließend möchte ich betonen, dass ...",

      "Zum Schluss möchte ich noch einmal hervorheben, dass ...",

      "Alles in allem bin ich der Meinung, dass ...",

      "Damit komme ich zum Ende meines Vortrags.",

      "Vielen Dank für Ihre Aufmerksamkeit.",
    ],
  },


  /* ============================================================
   * BLOCK 6 — MICRO GRAMMAR FOR THE PRESENTATION
   * ============================================================
   */

  grammarInUse: {

    type: "grammar",

    title:
      "Grammatik in der Präsentation",

    objectives: [

      "Nebensätze mit weil, obwohl, während und sodass",

      "Konjunktiv II für Vorschläge und Möglichkeiten",

      "Passiv zur Beschreibung gesellschaftlicher Maßnahmen",

      "Modalverben zur Bewertung und Empfehlung",

      "Konnektoren zur logischen Verbindung von Argumenten",

      "Infinitiv mit zu",
    ],

    examples: [

      {
        target:
          "weil",

        example:
          "Wir sollten weniger Auto fahren, weil dadurch weniger CO₂ ausgestoßen wird.",

        task:
          "Formuliere einen eigenen Satz mit weil zum Thema Klimawandel."
      },

      {
        target:
          "obwohl",

        example:
          "Obwohl öffentliche Verkehrsmittel Vorteile haben, sind sie nicht überall zuverlässig.",

        task:
          "Formuliere einen eigenen Satz mit obwohl."
      },

      {
        target:
          "Konjunktiv II",

        example:
          "Man könnte häufiger mit dem Fahrrad fahren.",

        task:
          "Formuliere zwei Vorschläge mit könnte."
      },

      {
        target:
          "Passiv",

        example:
          "In vielen Städten werden neue Fahrradwege gebaut.",

        task:
          "Bilde einen weiteren Passivsatz zum Klimaschutz."
      },

      {
        target:
          "Infinitiv mit zu",

        example:
          "Es ist wichtig, weniger Energie zu verbrauchen.",

        task:
          "Bilde einen Satz mit Es ist wichtig, ... zu ..."
      },
    ],
  },


  /* ============================================================
   * BLOCK 7 — GUIDED SPEAKING PRACTICE
   * ============================================================
   */

  guidedSpeaking: {

    type: "practice",

    title:
      "Vom Modell zur eigenen Präsentation",

    stages: [

      {
        id: "stage-1",

        title:
          "Bausteine erkennen",

        task: `
Ordne die folgenden Aussagen den fünf Bereichen zu:

• Allgemeine Einleitung
• Thematische Einleitung
• Möglichkeiten
• Vorteile/Nachteile
• Schluss
`,

        purpose:
          "Recognise presentation architecture.",
      },


      {
        id: "stage-2",

        title:
          "Einleitung auswählen",

        task: `
Wähle:

• eine allgemeine Einleitung
• eine thematische Einleitung

Verwende NICHT die beiden Formulierungen aus
der Modellpräsentation.
`,

        purpose:
          "Build controlled variation.",
      },


      {
        id: "stage-3",

        title:
          "Möglichkeiten entwickeln",

        task: `
Nenne drei Maßnahmen gegen den Klimawandel.

Verwende für jede Möglichkeit einen anderen
sprachlichen Einstieg.
`,

        minimumIdeas:
          3,

        purpose:
          "Develop structured idea generation.",
      },


      {
        id: "stage-4",

        title:
          "Argumente entwickeln",

        task: `
Wähle zwei deiner Möglichkeiten.

Für jede Möglichkeit:

1. Vorteil
2. Begründung
3. Nachteil
4. Begründung
5. Bewertung
`,

        purpose:
          "Move from claims to developed arguments.",
      },


      {
        id: "stage-5",

        title:
          "Eine Möglichkeit genauer beschreiben",

        task: `
Wähle eine Möglichkeit.

Sprich oder schreibe 4–5 Sätze darüber.

Erkläre:

• Was ist die Möglichkeit?
• Wie funktioniert sie?
• Warum ist sie sinnvoll?
• Welche Grenzen gibt es?
• Wie bewertest du sie?
`,

        purpose:
          "Develop extended production.",
      },


      {
        id: "stage-6",

        title:
          "Schluss formulieren",

        task: `
Wähle einen anderen Schlusssatz als in der
Modellpräsentation.

Formuliere einen persönlichen Schluss.
`,

        purpose:
          "Build independent closure.",
      },
    ],
  },


  /* ============================================================
   * BLOCK 8 — FIRST SPEAKING MANUSCRIPT
   * ============================================================
   */

  speakingManuscript: {

    type: "production",

    title:
      "Dein eigenes Manuskript",

    instruction: `
Jetzt erstellst du dein eigenes Manuskript zum Thema:

KLIMAWANDEL

Wichtig:

Du darfst die Ideen aus der Modellpräsentation verwenden.

Aber du sollst NICHT die Formulierungen der
Modellpräsentation einfach kopieren.

Wähle:

① eine andere allgemeine Einleitung
② eine andere thematische Einleitung
③ drei eigene Möglichkeiten
④ andere Vorteile und Nachteile
⑤ eine Möglichkeit, die du genauer beschreibst
⑥ einen anderen Schluss

Dein Manuskript sollte ungefähr 4 Minuten Sprechzeit
ermöglichen.

Schreibe zunächst vollständig.

Prüfi korrigiert anschließend:

• Grammatik
• Wortwahl
• Satzverbindungen
• B2-Ausdruck
• Argumentationsstruktur
• Wiederholungen
• Natürlichkeit
`,

    requiredStructure: [

      "allgemeine Einleitung",

      "thematische Einleitung",

      "Möglichkeiten",

      "Vorteile",

      "Nachteile",

      "Bewertung",

      "eine Möglichkeit genauer",

      "eigene Meinung",

      "Schluss",
    ],

    originalityRule:
      "The learner must not copy the complete model presentation.",

    assessment: {

      content:
        "Alle relevanten Punkte wurden behandelt.",

      structure:
        "Der Vortrag ist klar gegliedert.",

      vocabulary:
        "Passender und ausreichend vielfältiger B2-Wortschatz.",

      grammar:
        "B2-relevante Strukturen werden korrekt eingesetzt.",

      cohesion:
        "Ideen werden sinnvoll miteinander verbunden.",

      independence:
        "Der Lernende verwendet eigene Formulierungen.",
    },
  },


  /* ============================================================
   * BLOCK 9 — MANUSCRIPT REVIEW
   * ============================================================
   */

  manuscriptReview: {

    type: "feedback",

    aiInstruction: `
Wenn der Lernende sein Manuskript einreicht:

1. Prüfe zuerst die Aufgabenabdeckung.

2. Prüfe anschließend die Struktur.

3. Prüfe dann Grammatik.

4. Prüfe anschließend Wortschatz und Ausdruck.

5. Prüfe Konnektoren und logische Verbindungen.

6. Prüfe Wiederholungen.

7. Prüfe, ob der Text realistisch in ungefähr
   vier Minuten gesprochen werden kann.

8. Unterscheide zwischen:
   - Fehler
   - verständlicher, aber unnatürlicher Ausdruck
   - akzeptabler Alternative
   - besonders guter B2-Formulierung

9. Korrigiere nicht alles gleichzeitig.

10. Gib dem Lernenden maximal fünf wichtigste
    Verbesserungen für die erste Überarbeitung.

11. Fordere anschließend eine verbesserte Version an.
`,

    feedbackFormat: {

      strengths: true,

      priorityCorrections: 5,

      naturalAlternatives: true,

      estimatedSpeakingTime: true,

      taskCoverage: true,

      revisedVersionRequired: true,
    },
  },


  /* ============================================================
   * BLOCK 10 — VOICE NOTE
   * ============================================================
   */

  voicePractice: {

    type: "audio-production",

    title:
      "Jetzt sprechen",

    introduction: `
Sehr gut.

Jetzt kommt ein wichtiger Schritt.

Eine gute schriftliche Präsentation bedeutet noch nicht,
dass du sie automatisch gut sprechen kannst.

Deshalb möchtest du jetzt deine Präsentation als
Sprachnachricht aufnehmen.

🎙️ Sprich ungefähr vier Minuten.

Versuche:

• nicht abzulesen,
• natürlich zu sprechen,
• Pausen zu machen,
• deine Sätze miteinander zu verbinden,
• nicht bei jedem kleinen Fehler stehenzubleiben.
`,

    submission: {

      type: "voice-note",

      required:
        true,

      targetDurationSeconds: {
        min: 180,
        max: 300,
      },

      preferredDurationSeconds:
        240,
    },

    aiEvaluation: {

      categories: [

        "Aufgabenbewältigung",

        "Struktur",

        "Flüssigkeit",

        "Sprechtempo",

        "Pausen",

        "Grammatik",

        "Wortschatz",

        "Konnektoren",

        "Natürlichkeit",

        "Aussprache",

        "Selbstkorrektur",
      ],

      importantRule: `
Do not treat every hesitation as an error.

Distinguish:

productive thinking pause
from
communication breakdown.

Do not interrupt the learner's fluency analysis
with excessive correction.
`,
    },
  },


  /* ============================================================
   * BLOCK 11 — VOICE FEEDBACK
   * ============================================================
   */

  voiceFeedback: {

    type: "feedback",

    instruction: `
Nach der Sprachnachricht analysiert Prüfi zunächst
die Gesamtleistung.

Danach gibt Prüfi:

1. drei Stärken,
2. maximal drei wichtige Verbesserungen,
3. zwei konkrete Aussprache- oder Flüssigkeitstipps,
4. eine besonders natürliche Formulierung,
5. einen Bereich, den der Lernende erneut sprechen soll.

Das Feedback soll motivierend, konkret und umsetzbar sein.

Keine lange Grammatikvorlesung.
`,

    outputStructure: {

      strengths: 3,

      priorityImprovements: 3,

      fluencyTips: 2,

      naturalExpression: 1,

      retrySection: 1,
    },
  },


  /* ============================================================
   * BLOCK 12 — SPEAKING REPETITION
   * ============================================================
   */

  speakingRepetition: {

    type: "adaptive-practice",

    principle: `
Der Lernende soll die Präsentation nicht einfach
dreimal identisch wiederholen.

Jede Wiederholung verändert die Aufgabe leicht.
`,

    rounds: [

      {
        round: 1,

        mode:
          "supported",

        instruction:
          "Nutze dein korrigiertes Manuskript und sprich möglichst frei."
      },

      {
        round: 2,

        mode:
          "keywords",

        instruction:
          "Verwende nur Stichpunkte. Kein vollständiges Manuskript."
      },

      {
        round: 3,

        mode:
          "independent",

        instruction:
          "Sprich ohne Manuskript. Verwende nur die fünf Präsentationsbausteine als mentale Struktur."
      },

      {
        round: 4,

        mode:
          "variation",

        instruction:
          "Verändere mindestens zwei Möglichkeiten und deine persönliche Bewertung."
      },

      {
        round: 5,

        mode:
          "exam",

        instruction:
          "Simuliere die Prüfung. Vier Minuten. Keine Unterbrechung."
      },
    ],
  },


  /* ============================================================
   * BLOCK 13 — FOLLOW-UP QUESTIONS
   * ============================================================
   */

  followUpQuestions: {

    type: "speaking",

    purpose:
      "Prepare the learner for questions after the presentation.",

    questions: [

      "Was kann Ihrer Meinung nach jeder Einzelne gegen den Klimawandel tun?",

      "Welche Maßnahme halten Sie persönlich für besonders wirksam?",

      "Würden Sie für den Klimaschutz auf Ihr Auto verzichten?",

      "Welche Rolle sollte die Politik beim Klimaschutz spielen?",

      "Sind höhere Preise für klimaschädliche Produkte gerechtfertigt?",

      "Was kann man tun, wenn öffentliche Verkehrsmittel nicht gut ausgebaut sind?",

      "Glauben Sie, dass kleine Veränderungen im Alltag wirklich etwas bewirken können?",

      "Welche Maßnahme würden Sie in Ihrer eigenen Stadt zuerst umsetzen?",
    ],

    responseFramework: [

      "Das ist eine interessante Frage.",

      "Meiner Meinung nach ...",

      "Ich persönlich denke, dass ...",

      "Das hängt meiner Ansicht nach davon ab, ob ...",

      "Einerseits ..., andererseits ...",

      "Ich würde sagen, dass ...",

      "Ein wichtiger Punkt ist meiner Meinung nach ...",
    ],
  },


  /* ============================================================
   * BLOCK 14 — WRITING INTRODUCTION
   * ============================================================
   */

  writingIntroduction: {

    type: "teaching",

    title:
      "Jetzt wechseln wir von Sprechen zu Schreiben",

    message: `
Nachdem du das Thema gesprochen hast, verwenden wir
dieselbe thematische Grundlage für das Schreiben.

Das hat einen wichtigen pädagogischen Vorteil:

Du musst nicht für jeden Prüfungsteil völlig neue
Gedanken entwickeln.

Du lernst:

Thema
→ Ideen
→ Argumente
→ sprachliche Mittel
→ Schreiben

Heute trainieren wir Schreiben Teil 1 als Forumsbeitrag.

Beim Goethe B2 sollst du in Teil 1 deine Meinung zu einem
aktuellen gesellschaftlichen Thema äußern und begründen.

Der Text braucht eine klare Einleitung, einen gut entwickelten
Hauptteil und einen passenden Schluss.

Bei der Bewertung spielen unter anderem Aufgabenbewältigung,
sprachliche Richtigkeit und die Verbindung der Gedanken eine Rolle.
`
  },


  /* ============================================================
   * BLOCK 15 — WRITING TASK
   * ============================================================
   */

  writingTask: {

    type: "writing",

    title:
      "Goethe B2 Schreiben Teil 1 — Klimaschutz im Alltag",

    prompt: `
Sie schreiben einen Beitrag für ein Online-Forum zum Thema:

„Was kann jeder Einzelne gegen den Klimawandel tun?“

Schreiben Sie Ihre Meinung dazu.

Gehen Sie auf folgende Punkte ein:

• Welche Möglichkeiten gibt es, im Alltag klimafreundlicher zu leben?
• Welche Vorteile haben diese Möglichkeiten?
• Welche Nachteile oder Schwierigkeiten gibt es?
• Welche Möglichkeit halten Sie persönlich für besonders sinnvoll?

Schreiben Sie einen zusammenhängenden Forumsbeitrag.

Achten Sie auf eine passende Einleitung und einen passenden Schluss.
`,

    targetWords: {
      minimum: 150,

      recommended:
        "180–220",
    },
  },


  /* ============================================================
   * BLOCK 16 — WRITING STRUCTURE
   * ============================================================
   */

  writingStructure: {

    type: "analysis",

    sections: [

      {
        id: "writing-opening",

        title:
          "Einleitung",

        purpose:
          "Thema vorstellen und seine Relevanz zeigen.",

        examples: [

          "Das Thema Klimawandel wird heutzutage immer häufiger diskutiert.",

          "Der Klimawandel gehört meiner Meinung nach zu den größten Herausforderungen unserer Zeit.",

          "In den letzten Jahren ist das Thema Klimaschutz immer wichtiger geworden.",

          "Kaum ein Thema betrifft unsere Zukunft so stark wie der Klimawandel.",
        ],
      },


      {
        id: "writing-opinion",

        title:
          "Meinung",

        purpose:
          "Klare Position formulieren.",

        examples: [

          "Ich bin der Meinung, dass jeder Einzelne einen Beitrag zum Klimaschutz leisten kann.",

          "Meines Erachtens reicht es nicht aus, die Verantwortung allein bei der Politik zu sehen.",

          "Ich vertrete die Ansicht, dass persönliche Veränderungen zwar klein wirken, aber langfristig wichtig sind.",

          "Aus meiner Sicht sollten wir unsere Gewohnheiten stärker hinterfragen.",
        ],
      },


      {
        id: "writing-arguments",

        title:
          "Argumente",

        purpose:
          "Behauptungen erklären und begründen.",

        examples: [

          "Ein wichtiger Grund dafür ist, dass ...",

          "Dafür spricht vor allem, dass ...",

          "Ein weiterer Aspekt ist ...",

          "Außerdem darf man nicht vergessen, dass ...",

          "Hinzu kommt, dass ...",

          "Das liegt vor allem daran, dass ...",
        ],
      },


      {
        id: "writing-alternatives",

        title:
          "Möglichkeiten",

        purpose:
          "Mehrere Lösungen oder Maßnahmen darstellen.",

        examples: [

          "Es gibt verschiedene Möglichkeiten, ...",

          "Eine Möglichkeit wäre, ...",

          "Darüber hinaus könnte man ...",

          "Eine weitere Maßnahme besteht darin, ...",

          "Nicht zuletzt sollte man ...",

          "Eine besonders sinnvolle Alternative wäre ...",
        ],
      },


      {
        id: "writing-contrast",

        title:
          "Gegensatz / Einschränkung",

        purpose:
          "Nachteile oder Gegenargumente einführen.",

        examples: [

          "Allerdings darf man nicht vergessen, dass ...",

          "Auf der anderen Seite ...",

          "Trotz dieser Vorteile gibt es auch einige Probleme.",

          "Allerdings ist es nicht immer einfach, ...",

          "Ein Nachteil besteht darin, dass ...",

          "Dennoch sollte man berücksichtigen, dass ...",
        ],
      },


      {
        id: "writing-conclusion",

        title:
          "Schluss",

        purpose:
          "Position zusammenfassen.",

        examples: [

          "Zusammenfassend lässt sich sagen, dass ...",

          "Abschließend bin ich der Meinung, dass ...",

          "Alles in allem halte ich es für wichtig, dass ...",

          "Zum Schluss möchte ich betonen, dass ...",

          "Aus meiner Sicht sollte jeder dort anfangen, wo Veränderungen im Alltag möglich sind.",
        ],
      },
    ],
  },


  /* ============================================================
   * BLOCK 17 — WRITING LANGUAGE BANK
   * ============================================================
   */

  writingLanguageBank: {

    type: "reference",

    connectors: [

      "zunächst",

      "erstens",

      "zweitens",

      "außerdem",

      "darüber hinaus",

      "hinzu kommt, dass",

      "einerseits ... andererseits",

      "nicht nur ... sondern auch",

      "sowohl ... als auch",

      "deshalb",

      "dadurch",

      "dennoch",

      "allerdings",

      "trotzdem",

      "abschließend",
    ],

    opinionExpressions: [

      "Ich bin der Meinung, dass ...",

      "Meiner Ansicht nach ...",

      "Meines Erachtens ...",

      "Ich vertrete die Auffassung, dass ...",

      "Ich stehe auf dem Standpunkt, dass ...",

      "Aus meiner Sicht ...",

      "Ich persönlich bin davon überzeugt, dass ...",
    ],
  },


  /* ============================================================
   * BLOCK 18 — WRITING PRACTICE
   * ============================================================
   */

  writingPractice: {

    type: "practice",

    stages: [

      {
        id: "writing-stage-1",

        title:
          "Satzebene",

        task: `
Formuliere jeweils einen Satz:

1. Meinung zum Klimaschutz
2. Vorteil des Fahrradfahrens
3. Nachteil des öffentlichen Verkehrs
4. Möglichkeit, Energie zu sparen
5. Schlussfolgerung
`,

        purpose:
          "Build sentence-level control.",
      },


      {
        id: "writing-stage-2",

        title:
          "Absatzebene",

        task: `
Schreibe einen Absatz von 50–70 Wörtern.

Thema:

„Eine Möglichkeit, im Alltag klimafreundlicher zu leben“
`,

        purpose:
          "Build connected writing.",
      },


      {
        id: "writing-stage-3",

        title:
          "Argumentation",

        task: `
Schreibe einen Absatz mit:

• Behauptung
• Begründung
• Beispiel
• Gegenargument
• eigene Bewertung
`,

        purpose:
          "Develop B2 argumentation.",
      },


      {
        id: "writing-stage-4",

        title:
          "Kompletter Forumsbeitrag",

        task: `
Schreibe jetzt den vollständigen Forumsbeitrag
zur Goethe-B2-Aufgabe.

Ziel:

150–220 Wörter.
`,

        purpose:
          "Full exam-style production.",
      },
    ],
  },


  /* ============================================================
   * BLOCK 19 — WRITING REVIEW
   * ============================================================
   */

  writingReview: {

    type: "feedback",

    aiInstruction: `
Wenn der Lernende seinen Forumsbeitrag einreicht,
bewerte ihn systematisch.

Prüfe:

1. Wurden alle Inhaltspunkte bearbeitet?

2. Ist die Meinung klar?

3. Gibt es ausreichende Begründungen?

4. Gibt es konkrete Beispiele oder Erklärungen?

5. Sind Vorteile und Nachteile klar?

6. Sind die Absätze logisch verbunden?

7. Werden passende Konnektoren verwendet?

8. Gibt es grammatische Fehler?

9. Gibt es unnatürliche Formulierungen?

10. Gibt es unnötige Wiederholungen?

11. Entspricht der Text ungefähr dem erwarteten Umfang?

Gib zunächst positives Feedback.

Danach maximal fünf Prioritätskorrekturen.

Danach soll der Lernende eine verbesserte Version schreiben.
`,

    evaluationDimensions: [

      "Aufgabenbewältigung",

      "Textaufbau",

      "Kohärenz",

      "Wortschatz",

      "Grammatik",

      "Ausdruck",

      "Argumentation",
    ],
  },


  /* ============================================================
   * BLOCK 20 — SPEAKING + WRITING TRANSFER
   * ============================================================
   */

  transferPractice: {

    type: "integrated-practice",

    title:
      "Vom Schreiben zurück zum Sprechen",

    instruction: `
Du hast jetzt über dasselbe Thema geschrieben.

Nutze deinen eigenen Forumsbeitrag als Grundlage.

Schließe ihn jetzt und sprich:

„Wenn ich über dieses Thema spreche, dann ...“

Erkläre deine wichtigsten Gedanken frei.

Du darfst deine geschriebenen Ideen verwenden.

Aber versuche nicht, den Text Wort für Wort vorzulesen.
`,

    objectives: [

      "schriftliche Ideen mündlich abrufen",

      "Konnektoren spontan verwenden",

      "Argumente ohne vollständiges Manuskript erklären",

      "Übergang zwischen Schreiben und Sprechen trainieren",
    ],
  },


  /* ============================================================
   * BLOCK 21 — FINAL MINI EXAM
   * ============================================================
   */

  finalAssessment: {

    type: "assessment",

    title:
      "Mini-Prüfung — Klimawandel",

    instructions: `
Jetzt simulieren wir einen kleinen Teil der Prüfung.

SPRECHEN:

Du hast fünf Minuten Vorbereitungszeit.

Erstelle nur Stichpunkte.

Danach:

4 Minuten sprechen.

Kein vollständiges Ablesen.

Anschließend beantwortest du zwei Rückfragen.

SCHREIBEN:

Schreibe anschließend einen kurzen Forumsbeitrag
zum Thema Klimaschutz.

Verwende nicht die Formulierungen aus der
Modellpräsentation.
`,

    speaking: {

      preparationMinutes:
        5,

      speakingMinutes:
        4,

      notesOnly:
        true,

      followUpQuestions:
        2,
    },

    writing: {

      minimumWords:
        150,

      recommendedWords:
        180,

      independentProduction:
        true,
    },
  },


  /* ============================================================
   * BLOCK 22 — ADAPTIVE REMEDIATION
   * ============================================================
   */

  adaptiveRemediation: {

    type: "adaptive",

    rules: [

      {
        condition:
          "learner cannot structure presentation",

        action:
          "Return to the five presentation blocks and practise one block at a time.",
      },

      {
        condition:
          "learner has ideas but weak connectors",

        action:
          "Run a connector-focused speaking drill.",
      },

      {
        condition:
          "learner has strong writing but weak speaking",

        action:
          "Convert the written arguments into short spontaneous voice responses.",
      },

      {
        condition:
          "learner speaks fluently but has grammar problems",

        action:
          "Give targeted grammar correction followed by immediate spoken reuse.",
      },

      {
        condition:
          "learner has weak vocabulary",

        action:
          "Extract 8–12 high-value climate vocabulary items and practise retrieval in context.",
      },

      {
        condition:
          "learner speaks too slowly",

        action:
          "Use short timed responses before repeating the full presentation.",
      },

      {
        condition:
          "learner reads the manuscript instead of speaking freely",

        action:
          "Remove the manuscript and reduce the task to five keywords.",
      },

      {
        condition:
          "learner performs strongly",

        action:
          "Require a second presentation with different possibilities and a different personal evaluation.",
      },
    ],
  },


  /* ============================================================
   * BLOCK 23 — LEARNER STATE OUTPUT
   * ============================================================
   */

  learnerState: {

    type: "assessment-output",

    track: [

      "speaking-automaticity",

      "presentation-structure",

      "argumentation",

      "vocabulary",

      "connectors",

      "grammar-in-use",

      "writing",

      "naturalness",

      "pronunciation",

      "self-correction",
    ],

    evidenceSources: [

      "guided speaking",

      "speaking manuscript",

      "voice note",

      "follow-up questions",

      "forumsbeitrag",

      "final mini exam",
    ],

    importantRule: `
Do not treat the completion of Day 2 as proof of mastery.

Record demonstrated performance.

The learner may need to recycle:

• presentation structure,
• connectors,
• argumentation,
• speaking automaticity,
• vocabulary
or
• writing cohesion

in later days.
`,
  },


  /* ============================================================
   * BLOCK 24 — DAY COMPLETION
   * ============================================================
   */

  completion: {

    type: "message",

    message: `
🎉 Sehr gut!

Du hast heute nicht nur über den Klimawandel gesprochen.

Du hast gelernt, wie man einen B2-Vortrag aufbaut.

Du hast außerdem:

✓ eine Präsentation analysiert
✓ verschiedene Einleitungen kennengelernt
✓ Möglichkeiten beschrieben
✓ Vorteile und Nachteile formuliert
✓ eine Möglichkeit genauer erklärt
✓ deine eigene Meinung ausgedrückt
✓ einen Schluss formuliert
✓ ein eigenes Manuskript erstellt
✓ eine Sprachnachricht aufgenommen
✓ Feedback erhalten
✓ einen Forumsbeitrag geschrieben
✓ deine schriftlichen Ideen wieder mündlich verwendet

Das ist genau der Unterschied zwischen:

„Ich kenne Deutsch.“

und:

„Ich kann Deutsch verwenden.“

Bevor wir den Tag beenden, speichert Prüfi deine
wichtigsten Lernfortschritte.

Danach kannst du entscheiden:

➡️ Mit Tag 3 weitermachen

oder

➡️ zu FLIESI wechseln und dein Deutsch frei weiterüben.
`
  },
};


/* ============================================================
 * DEFAULT EXPORT
 * ============================================================
 */

export default day02;
