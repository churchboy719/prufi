/**
 * PRÜFI — FLIESI
 * Language Seed Bank
 *
 * FLIESI does not follow a fixed sequence.
 *
 * Seeds are small language elements that the FLIESI engine
 * can combine with:
 *
 *   - situations
 *   - vocabulary
 *   - conversation goals
 *   - grammar patterns
 *   - learner weaknesses
 *   - previously learned language
 *
 * A seed is NOT a lesson.
 *
 * A seed is a reusable building block for generating
 * natural German practice.
 *
 * IMPORTANT:
 * Do not assign "day numbers" here.
 */

export type FliesiSeedType =
  | "word"
  | "chunk"
  | "verb"
  | "verb-preposition"
  | "particle"
  | "preposition"
  | "connector"
  | "sentence-pattern"
  | "directional"
  | "conversation-function";

export type FliesiDomain =
  | "prepositions"
  | "verb-prepositions"
  | "verb-particles"
  | "tenses"
  | "modal-verbs"
  | "sentence-structure"
  | "connectors"
  | "pragmatics"
  | "cases"
  | "reflexive-language"
  | "vocabulary"
  | "conversation"
  | "naturalness"
  | "register"
  | "advanced-structures";

export type FliesiLevel =
  | "A1"
  | "A2"
  | "B1"
  | "B2"
  | "C1"
  | "C2";

export interface FliesiSeed {
  id: string;

  value: string;

  type: FliesiSeedType;

  domain: FliesiDomain;

  levels: FliesiLevel[];

  priority: "core" | "high" | "extended";

  /**
   * What communicative purpose the seed commonly serves.
   */
  functions: string[];

  /**
   * Useful contexts in which the AI can naturally activate it.
   */
  contexts: string[];

  /**
   * Other seeds that combine naturally with this one.
   */
  relatedSeeds?: string[];

  /**
   * What the learner should ultimately be able to do with it.
   */
  fluencyGoal: string;
}


/**
 * ============================================================
 * PREPOSITIONS
 * ============================================================
 */

export const PREPOSITION_SEEDS: FliesiSeed[] = [

  {
    id: "prep-in",
    value: "in",
    type: "preposition",
    domain: "prepositions",
    levels: ["A1", "A2", "B1", "B2"],
    priority: "core",
    functions: ["location", "movement", "time", "context"],
    contexts: ["home", "city", "work", "travel", "appointments"],
    relatedSeeds: ["prep-auf", "prep-an", "prep-nach"],
    fluencyGoal: "Use in naturally for location, movement and time."
  },

  {
    id: "prep-auf",
    value: "auf",
    type: "preposition",
    domain: "prepositions",
    levels: ["A1", "A2", "B1", "B2"],
    priority: "core",
    functions: ["location", "movement", "activity", "relationship"],
    contexts: ["work", "shopping", "school", "travel", "home"],
    relatedSeeds: ["prep-in", "verb-warten-auf"],
    fluencyGoal: "Choose auf naturally and control the associated case."
  },

  {
    id: "prep-an",
    value: "an",
    type: "preposition",
    domain: "prepositions",
    levels: ["A1", "A2", "B1", "B2"],
    priority: "core",
    functions: ["location", "movement", "time", "contact"],
    contexts: ["home", "travel", "appointments", "weather"],
    relatedSeeds: ["prep-in", "prep-auf"],
    fluencyGoal: "Distinguish an from related location and time prepositions."
  },

  {
    id: "prep-zu",
    value: "zu",
    type: "preposition",
    domain: "prepositions",
    levels: ["A1", "A2", "B1", "B2"],
    priority: "core",
    functions: ["direction", "destination", "people", "appointments"],
    contexts: ["work", "doctor", "school", "friends", "shopping"],
    relatedSeeds: ["prep-nach", "prep-in"],
    fluencyGoal: "Use zu automatically when describing destinations and people."
  },

  {
    id: "prep-nach",
    value: "nach",
    type: "preposition",
    domain: "prepositions",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["direction", "time"],
    contexts: ["travel", "home", "daily routine"],
    relatedSeeds: ["prep-zu", "prep-von"],
    fluencyGoal: "Distinguish nach from zu and von in everyday movement."
  },

  {
    id: "prep-von",
    value: "von",
    type: "preposition",
    domain: "prepositions",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["origin", "source", "relationship"],
    contexts: ["travel", "work", "communication", "people"],
    relatedSeeds: ["prep-zu", "prep-nach"],
    fluencyGoal: "Express origin and source naturally."
  },

  {
    id: "prep-mit",
    value: "mit",
    type: "preposition",
    domain: "prepositions",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["accompaniment", "means", "transport"],
    contexts: ["transport", "friends", "work", "travel"],
    relatedSeeds: ["prep-ohne", "prep-fuer"],
    fluencyGoal: "Use mit naturally for people, instruments and transport."
  },

  {
    id: "prep-fuer",
    value: "für",
    type: "preposition",
    domain: "prepositions",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["purpose", "recipient", "duration"],
    contexts: ["shopping", "gifts", "work", "planning"],
    relatedSeeds: ["prep-mit", "verb-sich-interessieren-fuer"],
    fluencyGoal: "Use für naturally to express purpose and intended recipient."
  },

  {
    id: "prep-ohne",
    value: "ohne",
    type: "preposition",
    domain: "prepositions",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["absence", "condition"],
    contexts: ["food", "travel", "daily life"],
    relatedSeeds: ["prep-mit"],
    fluencyGoal: "Express absence naturally."
  },

  {
    id: "prep-ueber",
    value: "über",
    type: "preposition",
    domain: "prepositions",
    levels: ["A2", "B1", "B2", "C1"],
    priority: "high",
    functions: ["topic", "movement", "location"],
    contexts: ["conversation", "news", "work", "travel"],
    relatedSeeds: ["verb-sprechen-ueber"],
    fluencyGoal: "Use über for topics and relevant spatial meanings."
  },

  {
    id: "prep-gegen",
    value: "gegen",
    type: "preposition",
    domain: "prepositions",
    levels: ["A2", "B1", "B2"],
    priority: "high",
    functions: ["approximate-time", "opposition", "direction"],
    contexts: ["appointments", "sports", "opinions"],
    fluencyGoal: "Use gegen naturally for approximate time and opposition."
  },

  {
    id: "prep-bei",
    value: "bei",
    type: "preposition",
    domain: "prepositions",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["location", "people", "work", "circumstances"],
    contexts: ["work", "home", "appointments", "people"],
    relatedSeeds: ["prep-zu", "prep-mit"],
    fluencyGoal: "Use bei naturally for being at someone's place or in a context."
  },

  {
    id: "prep-zwischen",
    value: "zwischen",
    type: "preposition",
    domain: "prepositions",
    levels: ["A2", "B1", "B2"],
    priority: "high",
    functions: ["location", "movement", "relationship"],
    contexts: ["home", "city", "work"],
    relatedSeeds: ["prep-neben", "prep-unter"],
    fluencyGoal: "Control location versus movement with zwischen."
  },

  {
    id: "prep-neben",
    value: "neben",
    type: "preposition",
    domain: "prepositions",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["location", "movement"],
    contexts: ["home", "furniture", "city"],
    relatedSeeds: ["prep-zwischen", "prep-vor"],
    fluencyGoal: "Describe relative position and movement naturally."
  },

  {
    id: "prep-vor",
    value: "vor",
    type: "preposition",
    domain: "prepositions",
    levels: ["A2", "B1", "B2"],
    priority: "high",
    functions: ["location", "movement", "time"],
    contexts: ["home", "appointments", "history", "daily routine"],
    relatedSeeds: ["prep-hinter", "time-vor"],
    fluencyGoal: "Use vor naturally for location, movement and past time."
  },

  {
    id: "prep-hinter",
    value: "hinter",
    type: "preposition",
    domain: "prepositions",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["location", "movement"],
    contexts: ["home", "city", "directions"],
    relatedSeeds: ["prep-vor", "prep-neben"],
    fluencyGoal: "Describe position and movement behind something."
  },

  {
    id: "prep-unter",
    value: "unter",
    type: "preposition",
    domain: "prepositions",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["location", "movement", "relationship"],
    contexts: ["home", "work", "groups"],
    relatedSeeds: ["prep-ueber", "prep-neben"],
    fluencyGoal: "Use unter naturally for spatial and abstract relationships."
  }
];


/**
 * ============================================================
 * VERB + PREPOSITION
 * ============================================================
 */

export const VERB_PREPOSITION_SEEDS: FliesiSeed[] = [

  {
    id: "verb-warten-auf",
    value: "warten auf",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["waiting", "expectation"],
    contexts: ["transport", "appointments", "daily life"],
    relatedSeeds: ["prep-auf", "pragmatic-schon"],
    fluencyGoal: "Use warten auf automatically and form natural questions."
  },

  {
    id: "verb-denken-an",
    value: "denken an",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["A2", "B1", "B2"],
    priority: "core",
    functions: ["thought", "memory", "attention"],
    contexts: ["relationships", "work", "planning"],
    fluencyGoal: "Talk naturally about what someone is thinking about."
  },

  {
    id: "verb-sich-erinnern-an",
    value: "sich erinnern an",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["memory", "past experiences"],
    contexts: ["childhood", "travel", "relationships"],
    fluencyGoal: "Talk naturally about memories and past experiences."
  },

  {
    id: "verb-sich-freuen-auf",
    value: "sich freuen auf",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["anticipation", "positive expectation"],
    contexts: ["travel", "weekend", "work", "events"],
    fluencyGoal: "Express anticipation naturally."
  },

  {
    id: "verb-sich-freuen-ueber",
    value: "sich freuen über",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["positive reaction"],
    contexts: ["news", "gifts", "events", "relationships"],
    fluencyGoal: "Distinguish present/future anticipation from reaction to something."
  },

  {
    id: "verb-sich-interessieren-fuer",
    value: "sich interessieren für",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["interest", "preferences"],
    contexts: ["hobbies", "work", "study"],
    fluencyGoal: "Talk naturally about interests."
  },

  {
    id: "verb-sich-kuemmern-um",
    value: "sich kümmern um",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["responsibility", "care"],
    contexts: ["work", "family", "home"],
    fluencyGoal: "Describe responsibility and care."
  },

  {
    id: "verb-abhaengen-von",
    value: "abhängen von",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["condition", "dependency"],
    contexts: ["work", "money", "planning", "decisions"],
    fluencyGoal: "Explain what something depends on."
  },

  {
    id: "verb-sprechen-mit",
    value: "sprechen mit",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["communication", "interaction"],
    contexts: ["work", "family", "friends"],
    fluencyGoal: "Describe communication with people."
  },

  {
    id: "verb-sprechen-ueber",
    value: "sprechen über",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["discussion", "topic"],
    contexts: ["work", "friends", "news"],
    fluencyGoal: "Talk naturally about topics and discussions."
  },

  {
    id: "verb-teilnehmen-an",
    value: "teilnehmen an",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["participation"],
    contexts: ["work", "school", "events"],
    fluencyGoal: "Talk about participation in activities and events."
  },

  {
    id: "verb-sich-bewerben-um",
    value: "sich bewerben um",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["application", "career"],
    contexts: ["work", "Ausbildung", "study"],
    fluencyGoal: "Talk naturally about applications and opportunities."
  },

  {
    id: "verb-sich-bewerben-bei",
    value: "sich bewerben bei",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["application", "institution"],
    contexts: ["work", "Ausbildung", "study"],
    fluencyGoal: "Distinguish the institution from the position being applied for."
  },

  {
    id: "verb-sich-vorbereiten-auf",
    value: "sich vorbereiten auf",
    type: "verb-preposition",
    domain: "verb-prepositions",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["preparation", "planning"],
    contexts: ["work", "study", "travel"],
    fluencyGoal: "Describe preparation for upcoming situations."
  }
];


/**
 * ============================================================
 * SEPARABLE / INSEPARABLE VERBS
 * ============================================================
 */

export const VERB_PARTICLE_SEEDS: FliesiSeed[] = [

  {
    id: "particle-rein",
    value: "rein",
    type: "directional",
    domain: "verb-particles",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["movement-inward", "invitation"],
    contexts: ["home", "work", "shops", "social situations"],
    relatedSeeds: ["particle-raus", "verb-reinkommen"],
    fluencyGoal: "Use rein naturally to describe movement into a space."
  },

  {
    id: "particle-raus",
    value: "raus",
    type: "directional",
    domain: "verb-particles",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["movement-outward"],
    contexts: ["home", "work", "social situations"],
    relatedSeeds: ["particle-rein", "verb-rausgehen"],
    fluencyGoal: "Use raus naturally for movement out of a space."
  },

  {
    id: "particle-rauf",
    value: "rauf",
    type: "directional",
    domain: "verb-particles",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["upward-movement"],
    contexts: ["home", "stairs", "travel"],
    relatedSeeds: ["particle-runter"],
    fluencyGoal: "Describe upward movement naturally."
  },

  {
    id: "particle-runter",
    value: "runter",
    type: "directional",
    domain: "verb-particles",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["downward-movement"],
    contexts: ["home", "stairs", "travel"],
    relatedSeeds: ["particle-rauf"],
    fluencyGoal: "Describe downward movement naturally."
  },

  {
    id: "particle-rueber",
    value: "rüber",
    type: "directional",
    domain: "verb-particles",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["movement-across", "movement-toward"],
    contexts: ["home", "friends", "city"],
    fluencyGoal: "Use rüber naturally for movement across or toward."
  },

  {
    id: "particle-zurueck",
    value: "zurück",
    type: "directional",
    domain: "verb-particles",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["return"],
    contexts: ["travel", "home", "work"],
    fluencyGoal: "Describe returning naturally."
  },

  {
    id: "particle-weg",
    value: "weg",
    type: "directional",
    domain: "verb-particles",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["departure", "removal"],
    contexts: ["home", "objects", "travel"],
    fluencyGoal: "Use weg naturally for leaving or removing something."
  },

  {
    id: "verb-reinkommen",
    value: "reinkommen",
    type: "verb",
    domain: "verb-particles",
    levels: ["A1", "A2"],
    priority: "core",
    functions: ["entering"],
    contexts: ["home", "work", "shops"],
    relatedSeeds: ["particle-rein", "particle-raus"],
    fluencyGoal: "Use reinkommen naturally across main, perfect and subordinate clauses."
  },

  {
    id: "verb-rausgehen",
    value: "rausgehen",
    type: "verb",
    domain: "verb-particles",
    levels: ["A1", "A2"],
    priority: "core",
    functions: ["leaving", "going-out"],
    contexts: ["home", "friends", "weather"],
    relatedSeeds: ["particle-raus", "verb-reinkommen"],
    fluencyGoal: "Use rausgehen automatically in everyday conversation."
  },

  {
    id: "verb-vorbeikommen",
    value: "vorbeikommen",
    type: "verb",
    domain: "verb-particles",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["visiting", "passing-by"],
    contexts: ["friends", "work", "neighbours"],
    fluencyGoal: "Invite and talk about stopping by naturally."
  },

  {
    id: "verb-zurueckkommen",
    value: "zurückkommen",
    type: "verb",
    domain: "verb-particles",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["return"],
    contexts: ["work", "home", "travel"],
    fluencyGoal: "Talk naturally about returning."
  },

  {
    id: "verb-aufmachen",
    value: "aufmachen",
    type: "verb",
    domain: "verb-particles",
    levels: ["A1", "A2"],
    priority: "core",
    functions: ["opening"],
    contexts: ["home", "shops", "work"],
    fluencyGoal: "Use a common separable verb naturally."
  },

  {
    id: "verb-zumachen",
    value: "zumachen",
    type: "verb",
    domain: "verb-particles",
    levels: ["A1", "A2"],
    priority: "core",
    functions: ["closing"],
    contexts: ["home", "work", "shops"],
    fluencyGoal: "Use a common separable verb naturally."
  },

  {
    id: "verb-einkaufen",
    value: "einkaufen",
    type: "verb",
    domain: "verb-particles",
    levels: ["A1", "A2"],
    priority: "core",
    functions: ["shopping"],
    contexts: ["supermarket", "city", "daily routine"],
    fluencyGoal: "Use einkaufen naturally in everyday narration."
  },

  {
    id: "verb-anrufen",
    value: "anrufen",
    type: "verb",
    domain: "verb-particles",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["communication"],
    contexts: ["work", "family", "appointments"],
    fluencyGoal: "Talk naturally about calling people."
  },

  {
    id: "verb-besuchen",
    value: "besuchen",
    type: "verb",
    domain: "verb-particles",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["visiting"],
    contexts: ["friends", "family", "travel"],
    fluencyGoal: "Contrast besuchen with separable movement verbs."
  }
];


/**
 * ============================================================
 * TENSE & TIME SEEDS
 * ============================================================
 */

export const TENSE_SEEDS: FliesiSeed[] = [

  {
    id: "time-gerade",
    value: "gerade",
    type: "word",
    domain: "tenses",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["current-action", "recent-action"],
    contexts: ["daily routine", "phone", "work"],
    relatedSeeds: ["pragmatic-schon", "time-noch"],
    fluencyGoal: "Use gerade naturally to locate an action in time."
  },

  {
    id: "time-schon",
    value: "schon",
    type: "word",
    domain: "tenses",
    levels: ["A1", "A2", "B1", "B2"],
    priority: "core",
    functions: ["completion", "temporal-emphasis"],
    contexts: ["daily routine", "plans", "experience"],
    relatedSeeds: ["pragmatic-schon-mal", "time-noch"],
    fluencyGoal: "Use schon naturally to express completed or already-occurring actions."
  },

  {
    id: "time-noch",
    value: "noch",
    type: "word",
    domain: "tenses",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["continuation", "remaining-time"],
    contexts: ["daily life", "work", "plans"],
    relatedSeeds: ["time-schon", "time-noch-nicht"],
    fluencyGoal: "Express continuation and remaining states naturally."
  },

  {
    id: "time-noch-nicht",
    value: "noch nicht",
    type: "chunk",
    domain: "tenses",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["incompletion"],
    contexts: ["plans", "work", "appointments"],
    relatedSeeds: ["time-noch", "time-schon"],
    fluencyGoal: "Express that something has not happened yet."
  },

  {
    id: "time-nicht-mehr",
    value: "nicht mehr",
    type: "chunk",
    domain: "tenses",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["cessation", "change"],
    contexts: ["habits", "work", "relationships"],
    fluencyGoal: "Express that a previous state or action has stopped."
  },

  {
    id: "time-immer-noch",
    value: "immer noch",
    type: "chunk",
    domain: "tenses",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["continuation", "surprise"],
    contexts: ["problems", "plans", "relationships"],
    fluencyGoal: "Express continued states naturally."
  },

  {
    id: "time-frueher",
    value: "früher",
    type: "word",
    domain: "tenses",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["past-habit", "comparison"],
    contexts: ["childhood", "work", "lifestyle"],
    fluencyGoal: "Talk naturally about how things used to be."
  },

  {
    id: "time-damals",
    value: "damals",
    type: "word",
    domain: "tenses",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["past-reference"],
    contexts: ["childhood", "history", "memories"],
    fluencyGoal: "Anchor narratives in a specific past period."
  },

  {
    id: "time-bisher",
    value: "bisher",
    type: "word",
    domain: "tenses",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["experience", "progress"],
    contexts: ["work", "study", "life"],
    fluencyGoal: "Talk about what has happened up to now."
  },

  {
    id: "time-inzwischen",
    value: "inzwischen",
    type: "word",
    domain: "tenses",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["change-over-time"],
    contexts: ["work", "life", "technology"],
    fluencyGoal: "Express developments that occurred over time."
  },

  {
    id: "tense-perfekt",
    value: "Perfekt",
    type: "sentence-pattern",
    domain: "tenses",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["past-narration", "experience"],
    contexts: ["daily life", "travel", "work"],
    fluencyGoal: "Narrate everyday past events naturally."
  },

  {
    id: "tense-praeteritum-modal",
    value: "Präteritum mit Modalverben",
    type: "sentence-pattern",
    domain: "tenses",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["spoken-past", "necessity", "ability"],
    contexts: ["work", "stories", "daily life"],
    fluencyGoal: "Use common past forms of modal verbs naturally."
  },

  {
    id: "tense-plusquamperfekt",
    value: "Plusquamperfekt",
    type: "sentence-pattern",
    domain: "tenses",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["earlier-past", "narration"],
    contexts: ["stories", "problems", "travel"],
    fluencyGoal: "Clearly sequence two past events."
  },

  {
    id: "tense-futur",
    value: "Futur",
    type: "sentence-pattern",
    domain: "tenses",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["prediction", "planning"],
    contexts: ["work", "future", "society"],
    fluencyGoal: "Talk about predictions and future possibilities."
  }
];


/**
 * ============================================================
 * MODAL VERBS
 * ============================================================
 */

export const MODAL_VERB_SEEDS: FliesiSeed[] = [

  {
    id: "modal-koennen",
    value: "können",
    type: "verb",
    domain: "modal-verbs",
    levels: ["A1", "A2", "B1", "B2"],
    priority: "core",
    functions: ["ability", "possibility", "request"],
    contexts: ["daily life", "work", "appointments"],
    fluencyGoal: "Express ability, possibility and polite requests naturally."
  },

  {
    id: "modal-muessen",
    value: "müssen",
    type: "verb",
    domain: "modal-verbs",
    levels: ["A1", "A2", "B1", "B2"],
    priority: "core",
    functions: ["necessity", "obligation"],
    contexts: ["work", "daily life", "rules"],
    fluencyGoal: "Express necessity and obligation precisely."
  },

  {
    id: "modal-nicht-muessen",
    value: "nicht müssen",
    type: "sentence-pattern",
    domain: "modal-verbs",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["absence-of-necessity"],
    contexts: ["work", "appointments", "rules"],
    fluencyGoal: "Distinguish not having to from prohibition."
  },

  {
    id: "modal-duerfen",
    value: "dürfen",
    type: "verb",
    domain: "modal-verbs",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["permission", "prohibition"],
    contexts: ["rules", "work", "public places"],
    fluencyGoal: "Express permission and prohibition naturally."
  },

  {
    id: "modal-sollen",
    value: "sollen",
    type: "verb",
    domain: "modal-verbs",
    levels: ["A2", "B1", "B2"],
    priority: "high",
    functions: ["instruction", "expectation", "reported-information"],
    contexts: ["work", "family", "news"],
    fluencyGoal: "Use sollen for instructions, expectations and reported information."
  },

  {
    id: "modal-wollen",
    value: "wollen",
    type: "verb",
    domain: "modal-verbs",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["intention", "desire"],
    contexts: ["plans", "shopping", "work"],
    fluencyGoal: "Express intention clearly and naturally."
  },

  {
    id: "modal-moegen",
    value: "mögen",
    type: "verb",
    domain: "modal-verbs",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["preference", "liking"],
    contexts: ["food", "hobbies", "people"],
    fluencyGoal: "Express preferences naturally."
  },

  {
    id: "modal-moechten",
    value: "möchten",
    type: "verb",
    domain: "modal-verbs",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["polite-request", "desire"],
    contexts: ["restaurant", "shopping", "appointments"],
    fluencyGoal: "Make polite requests naturally."
  }
];


/**
 * ============================================================
 * PRAGMATIC / SMALL-WORD SEEDS
 * ============================================================
 */

export const PRAGMATIC_SEEDS: FliesiSeed[] = [

  {
    id: "pragmatic-schon",
    value: "schon",
    type: "particle",
    domain: "pragmatics",
    levels: ["A2", "B1", "B2", "C1"],
    priority: "core",
    functions: ["emphasis", "reassurance", "temporal-nuance"],
    contexts: ["conversation", "plans", "reactions"],
    relatedSeeds: ["pragmatic-mal", "pragmatic-doch"],
    fluencyGoal: "Use schon according to conversational meaning rather than translation."
  },

  {
    id: "pragmatic-mal",
    value: "mal",
    type: "particle",
    domain: "pragmatics",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["softening", "casualness"],
    contexts: ["friends", "requests", "conversation"],
    relatedSeeds: ["pragmatic-doch", "pragmatic-einfach"],
    fluencyGoal: "Use mal naturally to soften casual requests and suggestions."
  },

  {
    id: "pragmatic-schon-mal",
    value: "schon mal",
    type: "chunk",
    domain: "pragmatics",
    levels: ["A2", "B1", "B2"],
    priority: "core",
    functions: ["past-experience", "casual-question"],
    contexts: ["travel", "food", "experiences", "hobbies"],
    relatedSeeds: ["tense-perfekt", "time-schon"],
    fluencyGoal: "Ask naturally whether someone has had an experience before."
  },

  {
    id: "pragmatic-gerade",
    value: "gerade",
    type: "particle",
    domain: "pragmatics",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["current-action", "recent-action"],
    contexts: ["phone", "work", "daily routine"],
    relatedSeeds: ["time-gerade"],
    fluencyGoal: "Use gerade naturally in real-time conversation."
  },

  {
    id: "pragmatic-eigentlich",
    value: "eigentlich",
    type: "particle",
    domain: "pragmatics",
    levels: ["B1", "B2", "C1"],
    priority: "core",
    functions: ["topic-shift", "qualification", "softening"],
    contexts: ["conversation", "opinions", "questions"],
    fluencyGoal: "Use eigentlich to introduce or qualify conversational ideas."
  },

  {
    id: "pragmatic-doch",
    value: "doch",
    type: "particle",
    domain: "pragmatics",
    levels: ["B1", "B2", "C1"],
    priority: "core",
    functions: ["contradiction", "emphasis", "encouragement", "softening"],
    contexts: ["conversation", "disagreement", "suggestions"],
    fluencyGoal: "Understand and use the major conversational meanings of doch."
  },

  {
    id: "pragmatic-eben",
    value: "eben",
    type: "particle",
    domain: "pragmatics",
    levels: ["B2", "C1"],
    priority: "high",
    functions: ["resignation", "obviousness", "conclusion"],
    contexts: ["conversation", "problems", "opinions"],
    fluencyGoal: "Use eben to express a matter-of-fact conclusion."
  },

  {
    id: "pragmatic-halt",
    value: "halt",
    type: "particle",
    domain: "pragmatics",
    levels: ["B2", "C1"],
    priority: "high",
    functions: ["resignation", "explanation", "casualness"],
    contexts: ["conversation", "problems", "opinions"],
    fluencyGoal: "Use halt naturally in informal spoken German."
  },

  {
    id: "pragmatic-noch-mal",
    value: "noch mal",
    type: "chunk",
    domain: "pragmatics",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["repetition", "request-for-repetition"],
    contexts: ["conversation", "class", "work"],
    fluencyGoal: "Ask for repetition naturally."
  },

  {
    id: "pragmatic-einfach",
    value: "einfach",
    type: "particle",
    domain: "pragmatics",
    levels: ["A2", "B1", "B2"],
    priority: "high",
    functions: ["simplification", "suggestion", "emphasis"],
    contexts: ["advice", "conversation", "problems"],
    fluencyGoal: "Use einfach to make suggestions and explanations sound natural."
  },

  {
    id: "pragmatic-erst",
    value: "erst",
    type: "particle",
    domain: "pragmatics",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["limitation", "time", "quantity"],
    contexts: ["plans", "time", "daily life"],
    fluencyGoal: "Distinguish erst from nur and schon."
  },

  {
    id: "pragmatic-nur",
    value: "nur",
    type: "particle",
    domain: "pragmatics",
    levels: ["A2", "B1", "B2"],
    priority: "core",
    functions: ["limitation", "emphasis", "warning"],
    contexts: ["conversation", "rules", "requests"],
    fluencyGoal: "Use nur to limit or emphasise meaning naturally."
  },

  {
    id: "pragmatic-wohl",
    value: "wohl",
    type: "particle",
    domain: "pragmatics",
    levels: ["B2", "C1"],
    priority: "high",
    functions: ["assumption", "uncertainty"],
    contexts: ["conversation", "prediction", "news"],
    fluencyGoal: "Express qualified assumptions naturally."
  },

  {
    id: "pragmatic-ja",
    value: "ja",
    type: "particle",
    domain: "pragmatics",
    levels: ["B1", "B2", "C1"],
    priority: "high",
    functions: ["shared-knowledge", "emphasis", "reaction"],
    contexts: ["conversation", "opinions", "explanations"],
    fluencyGoal: "Recognise and use conversational ja appropriately."
  }
];


/**
 * ============================================================
 * CONNECTORS
 * ============================================================
 */

export const CONNECTOR_SEEDS: FliesiSeed[] = [

  {
    id: "connector-und",
    value: "und",
    type: "connector",
    domain: "connectors",
    levels: ["A1", "A2"],
    priority: "core",
    functions: ["addition", "sequence"],
    contexts: ["daily life", "narration"],
    fluencyGoal: "Connect simple ideas naturally."
  },

  {
    id: "connector-aber",
    value: "aber",
    type: "connector",
    domain: "connectors",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["contrast"],
    contexts: ["conversation", "opinions"],
    fluencyGoal: "Express everyday contrast naturally."
  },

  {
    id: "connector-denn",
    value: "denn",
    type: "connector",
    domain: "connectors",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["reason"],
    contexts: ["conversation", "opinions"],
    fluencyGoal: "Give reasons naturally without always relying on weil."
  },

  {
    id: "connector-weil",
    value: "weil",
    type: "connector",
    domain: "connectors",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["reason"],
    contexts: ["daily life", "opinions", "explanations"],
    fluencyGoal: "Give reasons while maintaining correct subordinate-clause structure."
  },

  {
    id: "connector-deshalb",
    value: "deshalb",
    type: "connector",
    domain: "connectors",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["consequence"],
    contexts: ["opinions", "problems", "narration"],
    fluencyGoal: "Connect cause and consequence naturally."
  },

  {
    id: "connector-trotzdem",
    value: "trotzdem",
    type: "connector",
    domain: "connectors",
    levels: ["B1", "B2"],
    priority: "core",
    functions: ["contrast", "concession"],
    contexts: ["opinions", "problems", "stories"],
    fluencyGoal: "Express contrast while maintaining German word order."
  },

  {
    id: "connector-obwohl",
    value: "obwohl",
    type: "connector",
    domain: "connectors",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["concession"],
    contexts: ["opinions", "arguments", "stories"],
    fluencyGoal: "Express concession naturally with subordinate clauses."
  },

  {
    id: "connector-wenn",
    value: "wenn",
    type: "connector",
    domain: "connectors",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["condition", "recurring-time"],
    contexts: ["plans", "habits", "advice"],
    fluencyGoal: "Express conditions and recurring situations."
  },

  {
    id: "connector-falls",
    value: "falls",
    type: "connector",
    domain: "connectors",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["condition", "uncertainty"],
    contexts: ["planning", "work", "appointments"],
    fluencyGoal: "Express conditional possibilities naturally."
  },

  {
    id: "connector-waehrend",
    value: "während",
    type: "connector",
    domain: "connectors",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["simultaneous-time", "contrast"],
    contexts: ["stories", "work", "daily life"],
    fluencyGoal: "Describe simultaneous actions and contrasts."
  },

  {
    id: "connector-bevor",
    value: "bevor",
    type: "connector",
    domain: "connectors",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["sequence"],
    contexts: ["routine", "instructions", "stories"],
    fluencyGoal: "Describe what happens before something else."
  },

  {
    id: "connector-nachdem",
    value: "nachdem",
    type: "connector",
    domain: "connectors",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["sequence"],
    contexts: ["stories", "daily routine"],
    fluencyGoal: "Describe completed actions in sequence."
  },

  {
    id: "connector-ausserdem",
    value: "außerdem",
    type: "connector",
    domain: "connectors",
    levels: ["B1", "B2"],
    priority: "core",
    functions: ["addition", "argumentation"],
    contexts: ["opinions", "work", "discussion"],
    fluencyGoal: "Add another point naturally."
  }
];


/**
 * ============================================================
 * SENTENCE / CONVERSATION PATTERNS
 * ============================================================
 */

export const CONVERSATION_PATTERN_SEEDS: FliesiSeed[] = [

  {
    id: "pattern-hast-du-schon-mal",
    value: "Hast du schon mal ...?",
    type: "sentence-pattern",
    domain: "conversation",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["asking-about-experience"],
    contexts: ["travel", "food", "hobbies", "work"],
    relatedSeeds: ["pragmatic-schon-mal", "tense-perfekt"],
    fluencyGoal: "Ask naturally about previous experiences."
  },

  {
    id: "pattern-was-machst-du-gerade",
    value: "Was machst du gerade?",
    type: "sentence-pattern",
    domain: "conversation",
    levels: ["A1", "A2"],
    priority: "core",
    functions: ["current-action"],
    contexts: ["phone", "friends", "daily life"],
    relatedSeeds: ["pragmatic-gerade"],
    fluencyGoal: "Ask naturally about what someone is doing now."
  },

  {
    id: "pattern-worauf-wartest-du",
    value: "Worauf wartest du?",
    type: "sentence-pattern",
    domain: "conversation",
    levels: ["B1"],
    priority: "high",
    functions: ["asking-about-object"],
    contexts: ["transport", "appointments", "daily life"],
    relatedSeeds: ["verb-warten-auf"],
    fluencyGoal: "Use wo-compounds naturally with verb-preposition combinations."
  },

  {
    id: "pattern-worauf-freust-du-dich",
    value: "Worauf freust du dich?",
    type: "sentence-pattern",
    domain: "conversation",
    levels: ["B1"],
    priority: "high",
    functions: ["asking-about-anticipation"],
    contexts: ["travel", "weekend", "events"],
    relatedSeeds: ["verb-sich-freuen-auf"],
    fluencyGoal: "Ask naturally about future anticipation."
  },

  {
    id: "pattern-warum",
    value: "Warum ...?",
    type: "sentence-pattern",
    domain: "conversation",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["asking-for-reason"],
    contexts: ["daily life", "work", "opinions"],
    relatedSeeds: ["connector-weil"],
    fluencyGoal: "Ask for reasons naturally and follow up."
  },

  {
    id: "pattern-wie-meinst-du-das",
    value: "Wie meinst du das?",
    type: "sentence-pattern",
    domain: "conversation",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["clarification"],
    contexts: ["conversation", "work", "opinions"],
    fluencyGoal: "Clarify meaning without abandoning the conversation."
  },

  {
    id: "pattern-kommt-darauf-an",
    value: "Das kommt darauf an.",
    type: "sentence-pattern",
    domain: "conversation",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["qualification", "uncertainty"],
    contexts: ["opinions", "decisions", "planning"],
    relatedSeeds: ["verb-abhaengen-von"],
    fluencyGoal: "Qualify an answer naturally instead of giving an absolute statement."
  },

  {
    id: "pattern-ich-meine",
    value: "Ich meine ...",
    type: "sentence-pattern",
    domain: "conversation",
    levels: ["A2", "B1", "B2"],
    priority: "high",
    functions: ["clarification", "reformulation"],
    contexts: ["conversation", "opinions"],
    fluencyGoal: "Repair or clarify speech naturally."
  },

  {
    id: "pattern-einerseits-andererseits",
    value: "Einerseits ..., andererseits ...",
    type: "sentence-pattern",
    domain: "conversation",
    levels: ["B2", "C1"],
    priority: "high",
    functions: ["balanced-argument"],
    contexts: ["opinions", "work", "society"],
    fluencyGoal: "Express two competing perspectives clearly."
  },

  {
    id: "pattern-es-kommt-darauf-an",
    value: "Es kommt darauf an, ob ...",
    type: "sentence-pattern",
    domain: "conversation",
    levels: ["B2", "C1"],
    priority: "high",
    functions: ["qualification", "conditional-thinking"],
    contexts: ["opinions", "decisions", "work"],
    fluencyGoal: "Express nuanced conditional judgments."
  }
];


/**
 * ============================================================
 * NATURALNESS / REFORMULATION
 * ============================================================
 */

export const NATURALNESS_SEEDS: FliesiSeed[] = [

  {
    id: "naturalness-eigentlich",
    value: "eigentlich",
    type: "particle",
    domain: "naturalness",
    levels: ["B1", "B2", "C1"],
    priority: "core",
    functions: ["softening", "topic-shift", "qualification"],
    contexts: ["casual conversation", "questions", "opinions"],
    fluencyGoal: "Make questions and topic shifts sound more conversational."
  },

  {
    id: "naturalness-richtig",
    value: "richtig",
    type: "word",
    domain: "naturalness",
    levels: ["A2", "B1", "B2"],
    priority: "high",
    functions: ["intensification"],
    contexts: ["conversation", "opinions", "reactions"],
    fluencyGoal: "Use common spoken intensification naturally."
  },

  {
    id: "naturalness-total",
    value: "total",
    type: "word",
    domain: "naturalness",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["informal-intensification"],
    contexts: ["friends", "casual conversation"],
    fluencyGoal: "Recognise and appropriately use informal intensification."
  },

  {
    id: "naturalness-echt",
    value: "echt",
    type: "word",
    domain: "naturalness",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["intensification", "reaction"],
    contexts: ["friends", "conversation"],
    fluencyGoal: "Use echt naturally for emphasis and reaction."
  },

  {
    id: "naturalness-auf-jeden-fall",
    value: "auf jeden Fall",
    type: "chunk",
    domain: "naturalness",
    levels: ["B1", "B2"],
    priority: "core",
    functions: ["agreement", "certainty"],
    contexts: ["conversation", "opinions", "planning"],
    fluencyGoal: "Express strong agreement or certainty naturally."
  },

  {
    id: "naturalness-kein-problem",
    value: "Kein Problem.",
    type: "chunk",
    domain: "naturalness",
    levels: ["A1", "A2"],
    priority: "core",
    functions: ["reassurance", "acceptance"],
    contexts: ["work", "friends", "service"],
    fluencyGoal: "React naturally to requests and apologies."
  },

  {
    id: "naturalness-mal-sehen",
    value: "Mal sehen.",
    type: "chunk",
    domain: "naturalness",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["uncertainty", "delay"],
    contexts: ["plans", "decisions", "conversation"],
    fluencyGoal: "Express uncertainty naturally."
  },

  {
    id: "naturalness-genau",
    value: "Genau.",
    type: "chunk",
    domain: "naturalness",
    levels: ["A1", "A2", "B1"],
    priority: "core",
    functions: ["agreement", "confirmation"],
    contexts: ["conversation", "work", "daily life"],
    fluencyGoal: "React naturally by confirming another speaker."
  }
];


/**
 * ============================================================
 * REGISTER / SOCIAL LANGUAGE
 * ============================================================
 */

export const REGISTER_SEEDS: FliesiSeed[] = [

  {
    id: "register-koenntest-du",
    value: "Könntest du ...?",
    type: "sentence-pattern",
    domain: "register",
    levels: ["A2", "B1", "B2"],
    priority: "core",
    functions: ["polite-request"],
    contexts: ["work", "friends", "service"],
    fluencyGoal: "Make polite requests without sounding unnecessarily formal."
  },

  {
    id: "register-waeren-sie-so-freundlich",
    value: "Wären Sie so freundlich ...?",
    type: "sentence-pattern",
    domain: "register",
    levels: ["B2", "C1"],
    priority: "extended",
    functions: ["formal-request"],
    contexts: ["official situations", "customer service", "business"],
    fluencyGoal: "Recognise and use appropriately formal requests."
  },

  {
    id: "register-kein-problem",
    value: "Kein Problem.",
    type: "chunk",
    domain: "register",
    levels: ["A1", "A2"],
    priority: "core",
    functions: ["casual-reassurance"],
    contexts: ["friends", "work", "service"],
    fluencyGoal: "Respond naturally to minor problems or requests."
  },

  {
    id: "register-danke-dir",
    value: "Danke dir.",
    type: "chunk",
    domain: "register",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["informal-gratitude"],
    contexts: ["friends", "colleagues"],
    fluencyGoal: "Express informal gratitude naturally."
  }
];


/**
 * ============================================================
 * CASE / PRONOUN SEEDS
 * ============================================================
 */

export const CASE_SEEDS: FliesiSeed[] = [

  {
    id: "case-dative-person",
    value: "jemandem etwas geben",
    type: "sentence-pattern",
    domain: "cases",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["transfer", "giving"],
    contexts: ["shopping", "family", "work"],
    fluencyGoal: "Produce dative and accusative objects naturally."
  },

  {
    id: "case-accusative-object",
    value: "etwas kaufen",
    type: "sentence-pattern",
    domain: "cases",
    levels: ["A1", "A2"],
    priority: "core",
    functions: ["action", "object"],
    contexts: ["shopping", "daily life"],
    fluencyGoal: "Control common accusative objects automatically."
  },

  {
    id: "case-dative-location",
    value: "an einem Ort sein",
    type: "sentence-pattern",
    domain: "cases",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["location"],
    contexts: ["home", "city", "work"],
    fluencyGoal: "Use dative naturally for location."
  },

  {
    id: "case-wechsel-location",
    value: "auf dem Tisch",
    type: "sentence-pattern",
    domain: "cases",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["location"],
    contexts: ["home", "objects"],
    relatedSeeds: ["case-wechsel-movement"],
    fluencyGoal: "Automatically use the correct case for static location."
  },

  {
    id: "case-wechsel-movement",
    value: "auf den Tisch",
    type: "sentence-pattern",
    domain: "cases",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["movement"],
    contexts: ["home", "objects"],
    relatedSeeds: ["case-wechsel-location"],
    fluencyGoal: "Automatically distinguish movement from static location."
  }
];


/**
 * ============================================================
 * REFLEXIVE LANGUAGE
 * ============================================================
 */

export const REFLEXIVE_SEEDS: FliesiSeed[] = [

  {
    id: "reflexive-sich-erinnern",
    value: "sich erinnern",
    type: "verb",
    domain: "reflexive-language",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["memory"],
    contexts: ["childhood", "travel", "stories"],
    relatedSeeds: ["verb-sich-erinnern-an"],
    fluencyGoal: "Talk naturally about memories."
  },

  {
    id: "reflexive-sich-vorstellen",
    value: "sich vorstellen",
    type: "verb",
    domain: "reflexive-language",
    levels: ["A2", "B1"],
    priority: "core",
    functions: ["introduction", "imagination"],
    contexts: ["work", "social situations"],
    fluencyGoal: "Distinguish introducing oneself from imagining something."
  },

  {
    id: "reflexive-sich-beschweren",
    value: "sich beschweren",
    type: "verb",
    domain: "reflexive-language",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["complaint"],
    contexts: ["service", "work", "housing"],
    fluencyGoal: "Describe and make complaints naturally."
  },

  {
    id: "reflexive-sich-vorbereiten",
    value: "sich vorbereiten",
    type: "verb",
    domain: "reflexive-language",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["preparation"],
    contexts: ["work", "study", "travel"],
    fluencyGoal: "Talk about preparation naturally."
  },

  {
    id: "reflexive-sich-verabschieden",
    value: "sich verabschieden",
    type: "verb",
    domain: "reflexive-language",
    levels: ["A2", "B1"],
    priority: "high",
    functions: ["leaving", "social-interaction"],
    contexts: ["work", "friends", "family"],
    fluencyGoal: "Describe and perform natural farewells."
  }
];


/**
 * ============================================================
 * ADVANCED STRUCTURE SEEDS
 * ============================================================
 */

export const ADVANCED_SEEDS: FliesiSeed[] = [

  {
    id: "advanced-relative",
    value: "der/die/das ...",
    type: "sentence-pattern",
    domain: "advanced-structures",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["description", "reference"],
    contexts: ["people", "objects", "stories"],
    fluencyGoal: "Add precise information without starting a new sentence."
  },

  {
    id: "advanced-passive",
    value: "wird gemacht",
    type: "sentence-pattern",
    domain: "advanced-structures",
    levels: ["B2", "C1"],
    priority: "high",
    functions: ["process", "impersonal-description"],
    contexts: ["work", "news", "instructions"],
    fluencyGoal: "Describe processes naturally when the actor is unimportant."
  },

  {
    id: "advanced-konjunktiv-ii",
    value: "würde",
    type: "sentence-pattern",
    domain: "advanced-structures",
    levels: ["B1", "B2"],
    priority: "high",
    functions: ["hypothesis", "politeness", "unreal-condition"],
    contexts: ["advice", "plans", "imaginary situations"],
    fluencyGoal: "Express hypothetical situations and polite language."
  },

  {
    id: "advanced-koennte",
    value: "könnte",
    type: "sentence-pattern",
    domain: "advanced-structures",
    levels: ["B1", "B2"],
    priority: "core",
    functions: ["possibility", "suggestion", "politeness"],
    contexts: ["advice", "work", "planning"],
    fluencyGoal: "Express possibilities and suggestions more naturally."
  },

  {
    id: "advanced-sollte",
    value: "sollte",
    type: "sentence-pattern",
    domain: "advanced-structures",
    levels: ["B1", "B2"],
    priority: "core",
    functions: ["advice", "expectation"],
    contexts: ["work", "health", "planning"],
    fluencyGoal: "Give advice and express reasonable expectations."
  },

  {
    id: "advanced-indirect-speech",
    value: "er sagt, dass ...",
    type: "sentence-pattern",
    domain: "advanced-structures",
    levels: ["B2", "C1"],
    priority: "high",
    functions: ["reported-information"],
    contexts: ["work", "news", "conversation"],
    fluencyGoal: "Report what another person said naturally."
  }
];


/**
 * ============================================================
 * MASTER SEED BANK
 * ============================================================
 *
 * The engine should import only this collection.
 */

export const FLIESI_SEEDS: FliesiSeed[] = [

  ...PREPOSITION_SEEDS,

  ...VERB_PREPOSITION_SEEDS,

  ...VERB_PARTICLE_SEEDS,

  ...TENSE_SEEDS,

  ...MODAL_VERB_SEEDS,

  ...PRAGMATIC_SEEDS,

  ...CONNECTOR_SEEDS,

  ...CONVERSATION_PATTERN_SEEDS,

  ...NATURALNESS_SEEDS,

  ...REGISTER_SEEDS,

  ...CASE_SEEDS,

  ...REFLEXIVE_SEEDS,

  ...ADVANCED_SEEDS
];


/**
 * ============================================================
 * HELPERS
 * ============================================================
 */

export const getSeedsByDomain = (
  domain: FliesiDomain
): FliesiSeed[] =>
  FLIESI_SEEDS.filter((seed) => seed.domain === domain);


export const getSeedsByLevel = (
  level: FliesiLevel
): FliesiSeed[] =>
  FLIESI_SEEDS.filter((seed) =>
    seed.levels.includes(level)
  );


export const getCoreSeeds = (): FliesiSeed[] =>
  FLIESI_SEEDS.filter(
    (seed) => seed.priority === "core"
  );


export const getRelatedSeeds = (
  seedId: string
): FliesiSeed[] => {

  const seed = FLIESI_SEEDS.find(
    (item) => item.id === seedId
  );

  if (!seed?.relatedSeeds) {
    return [];
  }

  return FLIESI_SEEDS.filter((item) =>
    seed.relatedSeeds?.includes(item.id)
  );
};