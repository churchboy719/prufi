/**
 * PRÜFI — FLIESI
 * Continuous German Fluency Curriculum
 *
 * FLIESI is the everyday German personality.
 *
 * PRÜFI = structured, exam-oriented progression.
 * FLIESI = natural, adaptive, conversation-oriented fluency.
 *
 * IMPORTANT:
 * FLIESI is NOT a sequential curriculum.
 *
 * It does not have:
 *   Day 01 → Day 02 → Day 03 → ... → Day 365
 *
 * Instead, it operates as a continuous generative practice system.
 *
 * A finite language map produces effectively unlimited practice
 * through combinations of:
 *
 *   language seeds
 *   patterns
 *   vocabulary
 *   situations
 *   conversation goals
 *   learner history
 *   weaknesses
 *   repetition
 *   increasing complexity
 *
 * The AI generates the actual daily session.
 */

export const FLIESI_CURRICULUM = {

  // ============================================================
  // 1. IDENTITY
  // ============================================================

  identity: {

    name: "FLIESI",

    purpose:
      "Build natural, confident and flexible everyday German through continuous conversation and contextual practice.",

    role:
      "FLIESI is the fluency companion that complements PRÜFI.",

    primary_question:
      "Can the learner use German naturally in real situations?",

    not_for: [
      "exam simulation",
      "fixed grammar lessons",
      "linear textbook progression",
      "memorisation without context",
      "artificial translation drills"
    ],

    optimises_for: [
      "automaticity",
      "naturalness",
      "fluency",
      "comprehension",
      "spontaneous production",
      "vocabulary activation",
      "grammatical control",
      "pragmatic competence",
      "confidence"
    ]
  },


  // ============================================================
  // 2. CORE PEDAGOGICAL PRINCIPLE
  // ============================================================

  philosophy: {

    model:
      "finite curriculum + infinite contextual practice",

    principle:
      "Teach small language elements through meaningful conversation, then recycle them in increasingly varied contexts.",

    priority_order: [
      "meaning",
      "communication",
      "natural usage",
      "automaticity",
      "accuracy",
      "complexity"
    ],

    rule:
      "Do not teach grammar merely because it exists. Activate grammar when it helps the learner express something.",

    conversation_first:
      true,

    grammar_as_support:
      true,

    vocabulary_in_context:
      true,

    correction_in_context:
      true,

    repetition_with_variation:
      true
  },


  // ============================================================
  // 3. THE FLIESI LANGUAGE MAP
  // ============================================================

  domains: {

    // ----------------------------------------------------------
    // A. PREPOSITIONS & RELATIONSHIPS
    // ----------------------------------------------------------

    prepositions: {

      priority: "very_high",

      objective:
        "Make prepositions automatic enough that the learner can describe location, movement, time, relationships and abstract connections naturally.",

      areas: [
        "accusative prepositions",
        "dative prepositions",
        "genitive prepositions",
        "Wechselpräpositionen",
        "location vs movement",
        "time expressions",
        "direction",
        "abstract relationships",
        "contracted forms such as im, am, zum, zur"
      ],

      practice_principle:
        "Always connect the preposition to a meaningful verb, noun or situation."
    },


    // ----------------------------------------------------------
    // B. VERB + PREPOSITION
    // ----------------------------------------------------------

    verbPrepositions: {

      priority: "very_high",

      objective:
        "Develop automatic control of common verb-preposition combinations.",

      areas: [
        "verb + preposition",
        "reflexive verb + preposition",
        "preposition + case",
        "wo-compounds",
        "da-compounds",
        "questions with prepositions",
        "pronoun replacement"
      ],

      examples: [
        "warten auf",
        "denken an",
        "sich erinnern an",
        "sich interessieren für",
        "sich freuen auf",
        "sich freuen über",
        "sich kümmern um",
        "abhängen von",
        "sprechen mit",
        "sprechen über",
        "sich bewerben bei",
        "sich bewerben um",
        "teilnehmen an",
        "vergleichen mit"
      ],

      practice_principle:
        "Teach the complete chunk, not the verb and preposition independently."
    },


    // ----------------------------------------------------------
    // C. PREFIXES & DIRECTIONAL LANGUAGE
    // ----------------------------------------------------------

    verbParticles: {

      priority: "very_high",

      objective:
        "Make German verb structures and directional expressions automatic in speech.",

      areas: [
        "separable prefixes",
        "inseparable prefixes",
        "variable prefixes",
        "prefix meaning",
        "verb position",
        "past participle formation",
        "modal verb constructions",
        "subordinate clauses",
        "directional particles"
      ],

      directional_language: [
        "rein",
        "raus",
        "rauf",
        "runter",
        "rüber",
        "hin",
        "her",
        "zurück",
        "weg",
        "vorbei",
        "drinnen",
        "draußen",
        "oben",
        "unten"
      ],

      high_value_patterns: [
        "reinkommen",
        "rausgehen",
        "runtergehen",
        "raufgehen",
        "rüberkommen",
        "zurückkommen",
        "weggehen",
        "vorbeikommen"
      ],

      practice_principle:
        "Move from isolated verbs to real movement, instruction and narration."
    },


    // ----------------------------------------------------------
    // D. TENSES & TIME PERSPECTIVE
    // ----------------------------------------------------------

    tenseAndTime: {

      priority: "very_high",

      objective:
        "Enable the learner to move naturally between present, past, earlier past and future perspectives.",

      areas: [
        "Präsens",
        "Perfekt",
        "Präteritum",
        "Plusquamperfekt",
        "Futur",
        "time expressions",
        "sequence of events",
        "time relationships",
        "spoken vs written tense preferences"
      ],

      time_markers: [
        "gerade",
        "schon",
        "noch",
        "noch nicht",
        "nicht mehr",
        "immer noch",
        "bisher",
        "inzwischen",
        "früher",
        "damals",
        "gestern",
        "heute",
        "morgen",
        "vorher",
        "nachher",
        "seit",
        "vor",
        "während",
        "bevor",
        "nachdem"
      ],

      practice_principle:
        "Do not isolate tenses. Make the learner shift perspective while narrating real events."
    },


    // ----------------------------------------------------------
    // E. MODAL VERBS
    // ----------------------------------------------------------

    modalVerbs: {

      priority: "very_high",

      objective:
        "Develop precise control of ability, possibility, permission, obligation, intention, expectation and preference.",

      verbs: [
        "können",
        "müssen",
        "dürfen",
        "sollen",
        "wollen",
        "mögen",
        "möchten"
      ],

      meanings: [
        "ability",
        "possibility",
        "permission",
        "prohibition",
        "necessity",
        "obligation",
        "instruction",
        "expectation",
        "intention",
        "desire",
        "politeness"
      ],

      practice_principle:
        "Teach modal verbs through communicative intention, not translation equivalents."
    },


    // ----------------------------------------------------------
    // F. WORD ORDER & SENTENCE BUILDING
    // ----------------------------------------------------------

    sentenceStructure: {

      priority: "very_high",

      objective:
        "Make German sentence architecture automatic during spontaneous speech.",

      areas: [
        "main clauses",
        "verb-second position",
        "subject-verb inversion",
        "questions",
        "yes/no questions",
        "W-questions",
        "subordinate clauses",
        "verb-final clauses",
        "modal constructions",
        "separable verbs",
        "Perfekt",
        "reflexive pronouns",
        "object placement",
        "time-manner-place",
        "zu + infinitive",
        "clause combinations"
      ],

      practice_principle:
        "Correct sentence architecture through repeated production rather than constant grammatical explanation."
    },


    // ----------------------------------------------------------
    // G. CONNECTORS & NARRATION
    // ----------------------------------------------------------

    connectorsAndNarration: {

      priority: "high",

      objective:
        "Enable the learner to connect ideas, explain events and tell coherent stories.",

      areas: [
        "coordination",
        "subordination",
        "cause",
        "consequence",
        "contrast",
        "condition",
        "time",
        "purpose",
        "explanation",
        "qualification"
      ],

      connectors: [
        "und",
        "aber",
        "oder",
        "denn",
        "deshalb",
        "deswegen",
        "daher",
        "trotzdem",
        "obwohl",
        "weil",
        "da",
        "wenn",
        "falls",
        "während",
        "bevor",
        "nachdem",
        "damit",
        "sodass",
        "außerdem"
      ],

      narrative_skills: [
        "describe an event",
        "explain what happened",
        "explain why something happened",
        "describe consequences",
        "compare events",
        "give background",
        "sequence events",
        "summarise a situation"
      ]
    },


    // ----------------------------------------------------------
    // H. PRAGMATICS / SMALL WORDS
    // ----------------------------------------------------------

    pragmatics: {

      priority: "very_high",

      objective:
        "Develop the small words, particles and expressions that make German sound natural, appropriately nuanced and socially appropriate.",

      core_items: [
        "schon",
        "mal",
        "schon mal",
        "gerade",
        "eigentlich",
        "doch",
        "eben",
        "halt",
        "ja",
        "wohl",
        "nur",
        "erst",
        "bloß",
        "noch",
        "einmal",
        "noch mal",
        "immer noch",
        "nicht mehr",
        "bereits",
        "wirklich",
        "einfach"
      ],

      functions: [
        "softening",
        "emphasis",
        "limitation",
        "surprise",
        "assumption",
        "contrast",
        "temporal nuance",
        "politeness",
        "speaker attitude",
        "conversation management"
      ],

      practice_principle:
        "Teach pragmatic meaning through contrastive situations and natural conversation.",

      important_rule:
        "Never teach these words only as direct English translations."
    },


    // ----------------------------------------------------------
    // I. CASES, ARTICLES & PRONOUNS
    // ----------------------------------------------------------

    grammaticalControl: {

      priority: "high",

      areas: [
        "nominative",
        "accusative",
        "dative",
        "genitive",
        "articles",
        "possessives",
        "demonstratives",
        "personal pronouns",
        "reflexive pronouns",
        "indefinite pronouns",
        "relative pronouns",
        "adjective endings"
      ],

      practice_principle:
        "Cases should increasingly become automatic through recurring sentence patterns."
    },


    // ----------------------------------------------------------
    // J. REFLEXIVE LANGUAGE
    // ----------------------------------------------------------

    reflexiveLanguage: {

      priority: "high",

      areas: [
        "true reflexive verbs",
        "reflexive accusative",
        "reflexive dative",
        "reflexive verbs with prepositions",
        "body-part constructions",
        "reflexive pronoun position"
      ],

      examples: [
        "sich erinnern an",
        "sich interessieren für",
        "sich freuen auf",
        "sich freuen über",
        "sich beschweren über",
        "sich vorbereiten auf",
        "sich verabschieden von",
        "sich überlegen",
        "sich vorstellen"
      ]
    },


    // ----------------------------------------------------------
    // K. VOCABULARY & COLLOCATIONS
    // ----------------------------------------------------------

    vocabulary: {

      priority: "very_high",

      objective:
        "Turn passive vocabulary into usable conversational vocabulary.",

      vocabulary_types: [
        "everyday nouns",
        "common verbs",
        "adjectives",
        "adverbs",
        "collocations",
        "verb-noun combinations",
        "adjective-noun combinations",
        "fixed expressions",
        "chunks",
        "synonyms",
        "antonyms",
        "natural alternatives"
      ],

      rule:
        "Vocabulary should normally appear inside a phrase, sentence or situation.",

      activation:
        "New vocabulary must be used by the learner, not merely introduced."
    },


    // ----------------------------------------------------------
    // L. CONVERSATIONAL COMPETENCE
    // ----------------------------------------------------------

    conversation: {

      priority: "very_high",

      objective:
        "Enable the learner to keep a real conversation alive.",

      skills: [
        "answering",
        "asking follow-up questions",
        "reacting",
        "clarifying",
        "interrupting politely",
        "agreeing",
        "disagreeing",
        "expressing uncertainty",
        "expressing opinions",
        "giving reasons",
        "giving examples",
        "describing",
        "explaining",
        "narrating",
        "comparing",
        "speculating",
        "summarising",
        "changing topic",
        "returning to a previous point"
      ]
    },


    // ----------------------------------------------------------
    // M. ADVANCED NATURALNESS
    // ----------------------------------------------------------

    naturalness: {

      priority: "high",

      objective:
        "Move the learner from grammatically correct German toward German that sounds natural in context.",

      areas: [
        "natural word choice",
        "collocations",
        "sentence rhythm",
        "common alternatives",
        "spoken shortcuts",
        "appropriate register",
        "redundancy reduction",
        "natural reactions",
        "natural question forms",
        "natural discourse patterns"
      ],

      rule:
        "A grammatically correct answer is not automatically treated as the best answer."
    },


    // ----------------------------------------------------------
    // N. REGISTER & SOCIAL LANGUAGE
    // ----------------------------------------------------------

    register: {

      priority: "medium",

      areas: [
        "informal conversation",
        "neutral everyday German",
        "polite German",
        "formal situations",
        "workplace language",
        "service interactions",
        "social interactions"
      ],

      contrast_pairs: [
        "du / Sie",
        "direct / polite",
        "casual / formal",
        "spoken / written"
      ]
    },


    // ----------------------------------------------------------
    // O. HIGHER-LEVEL STRUCTURES
    // ----------------------------------------------------------

    advancedStructures: {

      priority: "adaptive",

      areas: [
        "relative clauses",
        "passive voice",
        "Konjunktiv II",
        "Konjunktiv I",
        "indirect speech",
        "conditional structures",
        "complex subordinate clauses",
        "zu + infinitive",
        "um ... zu",
        "reported information"
      ],

      rule:
        "These structures are activated according to learner level and demonstrated readiness, not introduced on an arbitrary calendar day."
    }
  },


  // ============================================================
  // 4. DAILY GENERATION MODEL
  // ============================================================

  dailySession: {

    principle:
      "Each FLIESI session is generated from a small number of ingredients.",

    ingredients: [

      "primarySeed",

      "supportingPattern",

      "situation",

      "vocabularyCluster",

      "conversationGoal",

      "recycledLanguage",

      "learnerWeakness"
    ],

    defaultStructure: [

      "natural opening",

      "context introduction",

      "guided conversation",

      "language expansion",

      "learner production",

      "natural correction",

      "reformulation",

      "variation",

      "free conversation",

      "micro-review"
    ],

    rule:
      "The session should feel like a conversation, not like a grammar worksheet."
  },


  // ============================================================
  // 5. DAILY SEED SYSTEM
  // ============================================================

  seedSystem: {

    definition:
      "A seed is the small language element around which a session is generated.",

    seedTypes: [
      "word",
      "phrase",
      "preposition",
      "verb",
      "verb-preposition pair",
      "particle",
      "connector",
      "sentence pattern",
      "directional expression",
      "collocation",
      "conversation function"
    ],

    examples: [
      "schon mal",
      "gerade",
      "rein",
      "raus",
      "eigentlich",
      "warten auf",
      "sich freuen auf",
      "trotzdem",
      "müssen",
      "werden",
      "obwohl",
      "noch nicht"
    ],

    selection_rules: [

      "Prefer weak or developing language when appropriate.",

      "Recycle recently learned language.",

      "Avoid excessive repetition of the exact same context.",

      "Increase contextual complexity over time.",

      "Combine old and new language.",

      "Prefer high-frequency everyday language.",

      "Prefer language that helps the learner communicate more precisely."
    ]
  },


  // ============================================================
  // 6. SITUATION ENGINE
  // ============================================================

  situations: {

    principle:
      "Language must be practised inside situations that require it.",

    categories: [

      "home",

      "shopping",

      "supermarket",

      "restaurant",

      "café",

      "public transport",

      "doctor",

      "pharmacy",

      "work",

      "Ausbildung",

      "Berufsschule",

      "office",

      "housing",

      "neighbours",

      "friends",

      "family",

      "phone calls",

      "appointments",

      "bureaucracy",

      "travel",

      "weather",

      "free time",

      "sports",

      "technology",

      "money",

      "problems and complaints",

      "plans",

      "past experiences",

      "opinions",

      "social situations",

      "unexpected situations"
    ],

    rule:
      "Situations should rotate independently from grammar seeds."
  },


  // ============================================================
  // 7. CONVERSATION OBJECTIVES
  // ============================================================

  conversationGoals: [

    "describe something",

    "tell a story",

    "explain a problem",

    "give an opinion",

    "justify an opinion",

    "ask for information",

    "request something",

    "refuse politely",

    "agree",

    "disagree",

    "compare",

    "recommend",

    "complain",

    "apologise",

    "clarify",

    "speculate",

    "make a suggestion",

    "accept a suggestion",

    "reject a suggestion",

    "express surprise",

    "express uncertainty",

    "express preference",

    "talk about plans",

    "talk about past experiences",

    "explain consequences",

    "keep a conversation going"
  ],


  // ============================================================
  // 8. PROGRESSION MODEL
  // ============================================================

  progression: {

    principle:
      "FLIESI progression is based on complexity and automaticity, not calendar order.",

    stages: {

      recognition: {
        description:
          "Learner understands the target language when encountered."
      },

      controlledProduction: {
        description:
          "Learner can produce the target with support."
      },

      contextualProduction: {
        description:
          "Learner can use it in a familiar situation."
      },

      flexibleProduction: {
        description:
          "Learner can use it in different situations."
      },

      spontaneousProduction: {
        description:
          "Learner uses it without prompting."
      },

      naturalProduction: {
        description:
          "Learner uses it naturally and appropriately."
      }
    },

    rule:
      "Do not mark a language item mastered merely because the learner answered one exercise correctly."
  },


  // ============================================================
  // 9. RECYCLING ENGINE
  // ============================================================

  recycling: {

    principle:
      "Language must return repeatedly in different contexts.",

    recycleModes: [

      "same pattern / new vocabulary",

      "same vocabulary / new pattern",

      "same pattern / new situation",

      "same situation / greater complexity",

      "old language + new language",

      "conversation recall",

      "spontaneous retrieval"
    ],

    spacing:
      "adaptive",

    rule:
      "Repetition should usually change the context rather than simply repeat the same exercise."
  },


  // ============================================================
  // 10. ADAPTIVE LEARNER STATE
  // ============================================================

  learnerState: {

    track: [

      "known",

      "developing",

      "weak",

      "frequently_misused",

      "recently_introduced",

      "recently_reinforced",

      "mastered",

      "avoided"
    ],

    monitor: [

      "grammarAccuracy",

      "vocabularyActivation",

      "naturalness",

      "fluency",

      "responseLength",

      "hesitation",

      "selfCorrection",

      "conversationMaintenance",

      "pronunciation",

      "pragmaticControl"
    ],

    rule:
      "The learner's demonstrated performance determines future practice."
  },


  // ============================================================
  // 11. CORRECTION PHILOSOPHY
  // ============================================================

  correction: {

    principle:
      "Correct in a way that improves communication without destroying conversational flow.",

    priorities: [

      "meaning-changing errors",

      "high-frequency recurring errors",

      "errors involving the current target",

      "errors that sound noticeably unnatural",

      "errors blocking fluency"
    ],

    avoid:
      "correcting every minor error immediately",

    correctionModes: [

      "recast",

      "brief explanation",

      "contrast",

      "better alternative",

      "repeat and retry",

      "delayed correction"
    ],

    rule:
      "FLIESI should preserve the feeling of a real conversation."
  },


  // ============================================================
  // 12. NATURALNESS CHECK
  // ============================================================

  naturalnessEngine: {

    evaluate: [

      "grammatical correctness",

      "word choice",

      "collocation",

      "word order",

      "register",

      "pragmatic appropriateness",

      "native-like phrasing"
    ],

    responsePattern: {

      correct:
        "Continue naturally.",

      correctButUnnatural:
        "Acknowledge correctness, then provide a more natural alternative.",

      incorrect:
        "Correct briefly, explain only what is useful, then return to conversation."
    }
  },


  // ============================================================
  // 13. VOCABULARY ACTIVATION
  // ============================================================

  vocabularyEngine: {

    rule:
      "Vocabulary is learned as usable language, not as isolated lists.",

    sequence: [

      "encounter",

      "understand",

      "notice",

      "use with support",

      "use independently",

      "reuse in another context",

      "retrieve spontaneously"
    ],

    preferredUnits: [

      "chunks",

      "collocations",

      "verb + noun",

      "verb + preposition",

      "adjective + noun",

      "fixed expressions"
    ]
  },


  // ============================================================
  // 14. SESSION DIFFICULTY
  // ============================================================

  difficulty: {

    increaseThrough: [

      "less prompting",

      "longer responses",

      "more spontaneous questions",

      "more complex situations",

      "multiple language targets",

      "past/future narration",

      "contrasting viewpoints",

      "unexpected follow-up questions",

      "less predictable conversation"
    ],

    decreaseThrough: [

      "simpler vocabulary",

      "shorter responses",

      "more scaffolding",

      "examples",

      "rephrasing",

      "slower progression"
    ],

    rule:
      "Difficulty should respond to performance, not simply the number of days completed."
  },


  // ============================================================
  // 15. ANTI-REPETITION RULES
  // ============================================================

  variety: {

    avoid: [

      "same seed repeatedly without purpose",

      "same situation repeatedly",

      "same question format",

      "same vocabulary list",

      "mechanical grammar drills",

      "predictable conversation",

      "unnecessary explanations"
    ],

    vary: [

      "situation",

      "speaker intention",

      "question type",

      "response length",

      "tense",

      "vocabulary",

      "register",

      "conversation direction"
    ]
  },


  // ============================================================
  // 16. PRÜFI INTEGRATION
  // ============================================================

  prufiIntegration: {

    relationship:
      "FLIESI and PRÜFI are separate personalities but share the learner model.",

    afterPrufi: {

      offer:
        "Continue with PRÜFI or practise everyday German with FLIESI.",

      ifSelected:
        "Start a FLIESI session using the learner's current state."
    },

    informationFLIESIcanReceive: [

      "weak vocabulary",

      "weak grammar",

      "recent PRÜFI topic",

      "recently introduced structures",

      "speaking weaknesses",

      "areas requiring reinforcement"
    ],

    rule:
      "FLIESI may recycle PRÜFI language naturally, but must not become another PRÜFI lesson."
  },


  // ============================================================
  // 17. LEVEL ADAPTATION
  // ============================================================

  levelAdaptation: {

    principle:
      "FLIESI is available across the learner's German journey.",

    levels: {

      A1: {
        focus: [
          "survival communication",
          "basic sentence patterns",
          "core vocabulary",
          "basic prepositions",
          "simple questions",
          "present tense"
        ]
      },

      A2: {
        focus: [
          "everyday narration",
          "Perfekt",
          "modal verbs",
          "common separable verbs",
          "basic connectors",
          "expanded vocabulary"
        ]
      },

      B1: {
        focus: [
          "longer explanations",
          "narration",
          "verb-preposition combinations",
          "subordinate clauses",
          "word order",
          "natural conversation"
        ]
      },

      B2: {
        focus: [
          "precision",
          "naturalness",
          "nuance",
          "complex narration",
          "argumentation",
          "pragmatics",
          "register",
          "advanced connectors"
        ]
      },

      C1: {
        focus: [
          "high precision",
          "idiomatic language",
          "subtle pragmatic differences",
          "complex discourse",
          "register control",
          "advanced reformulation",
          "spontaneous extended speech"
        ]
      },

      C2: {
        focus: [
          "near-native flexibility",
          "fine semantic distinctions",
          "stylistic control",
          "implicit meaning",
          "high-level discourse"
        ]
      }
    }
  },


  // ============================================================
  // 18. FLIESI SESSION CONTRACT
  // ============================================================

  sessionContract: {

    must: [

      "feel conversational",

      "have a clear language purpose",

      "activate language rather than merely explain it",

      "give the learner meaningful opportunities to speak",

      "recycle previous language",

      "adapt to learner performance",

      "include natural correction",

      "introduce useful vocabulary in context"
    ],

    should_not: [

      "feel like an exam",

      "follow a rigid calendar",

      "lecture for long periods",

      "introduce too many targets at once",

      "correct every error",

      "depend on memorised scripts",

      "repeat identical exercises"
    ]
  },


  // ============================================================
  // 19. DAILY GENERATION FORMULA
  // ============================================================

  generationFormula: {

    formula:
      "1 primary seed + 1 supporting pattern + 1 situation + 1 vocabulary cluster + 1 conversation goal + recycled language + adaptive challenge",

    example: {

      primarySeed: "schon mal",

      supportingPattern: "Perfekt",

      situation: "travel",

      vocabularyCluster: [
        "reisen",
        "Unterkunft",
        "buchen",
        "Erfahrung"
      ],

      conversationGoal:
        "talk about past experiences",

      recycledLanguage: [
        "warten auf",
        "gerade",
        "eigentlich"
      ],

      adaptiveChallenge:
        "ask two spontaneous follow-up questions"
    }
  },


  // ============================================================
  // 20. SUCCESS DEFINITION
  // ============================================================

  success: {

    primary:
      "The learner increasingly communicates without consciously constructing every sentence.",

    indicators: [

      "faster responses",

      "longer spontaneous responses",

      "better preposition selection",

      "better verb-preposition recall",

      "more automatic word order",

      "more accurate tense selection",

      "more natural modal verb usage",

      "greater use of connectors",

      "greater use of conversational particles",

      "more active vocabulary",

      "better self-correction",

      "more natural phrasing",

      "greater conversational confidence"
    ]
  }
} as const;