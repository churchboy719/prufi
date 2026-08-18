/**
 * PRÜFI — FLIESI
 * Audio & Voice Practice System
 *
 * audio.ts defines HOW FLIESI uses audio and voice.
 *
 * It does NOT define:
 *   - daily lessons
 *   - day numbers
 *   - vocabulary lists
 *   - grammar curriculum
 *
 * Instead:
 *
 * curriculum.ts
 *      ↓
 * seeds.ts
 *      ↓
 * patterns.ts
 *      ↓
 * audio.ts
 *      ↓
 * session-engine.ts
 *      ↓
 * voice / listening experience
 *
 * The same seed and pattern can therefore be
 * practised through text, audio, voice, or a mixture.
 */


/* ============================================================
 * MODALITIES
 * ============================================================
 */

export type FliesiModality =
  | "text"
  | "audio"
  | "voice"
  | "mixed";


/* ============================================================
 * AUDIO MODES
 * ============================================================
 */

export type FliesiAudioMode =
  | "listen"
  | "listen-and-answer"
  | "listen-and-repeat"
  | "shadow"
  | "voice-note"
  | "spoken-response"
  | "retell"
  | "roleplay"
  | "pronunciation"
  | "fluency-check"
  | "conversation";


/* ============================================================
 * FEEDBACK TYPES
 * ============================================================
 */

export type FliesiVoiceFeedbackType =
  | "fluency"
  | "spoken-automaticity"
  | "grammar"
  | "vocabulary"
  | "naturalness"
  | "pronunciation"
  | "word-order"
  | "verb-placement"
  | "prepositions"
  | "connectors"
  | "tense"
  | "modal-verbs"
  | "hesitation"
  | "self-correction"
  | "conversation-management"
  | "register";


/* ============================================================
 * VOICE PERFORMANCE
 * ============================================================
 *
 * These are deliberately different from ordinary
 * grammar knowledge.
 *
 * A learner may know something but still be unable
 * to retrieve it while speaking.
 */

export interface FliesiVoicePerformance {

  /**
   * Could the learner communicate the intended meaning?
   */
  communicativeSuccess: number;

  /**
   * How easily did the learner retrieve language?
   */
  spokenAutomaticity: number;

  /**
   * How naturally did the learner express the idea?
   */
  naturalness: number;

  /**
   * How well did the learner connect ideas?
   */
  coherence: number;

  /**
   * How much hesitation affected communication?
   */
  hesitation: number;

  /**
   * Ability to recover from mistakes.
   */
  selfCorrection: number;

  /**
   * Optional because pronunciation should not dominate
   * the overall fluency score.
   */
  pronunciation?: number;

  /**
   * Overall spoken performance.
   */
  overall: number;
}


/* ============================================================
 * AUDIO EXERCISE
 * ============================================================
 */

export interface FliesiAudioExercise {

  id: string;

  mode: FliesiAudioMode;

  modalities: FliesiModality[];

  objective: string;

  /**
   * What the AI does before the learner speaks/listens.
   */
  setup: string[];

  /**
   * Actual interaction sequence.
   */
  sequence: string[];

  /**
   * What FLIESI should pay attention to.
   */
  feedbackFocus: FliesiVoiceFeedbackType[];

  /**
   * What FLIESI should NOT do.
   */
  aiInstructions: string[];

  /**
   * What counts as success.
   */
  successCriteria: string[];

  /**
   * Appropriate levels.
   */
  levels: (
    | "A1"
    | "A2"
    | "B1"
    | "B2"
    | "C1"
    | "C2"
  )[];

  /**
   * Whether the exercise can naturally happen
   * inside ordinary conversation.
   */
  conversational: boolean;
}


/* ============================================================
 * 1. LISTENING
 * ============================================================
 */

export const LISTENING_EXERCISES: FliesiAudioExercise[] = [

  {
    id: "audio-listen-and-understand",

    mode: "listen",

    modalities: ["audio", "mixed"],

    objective:
      "Develop understanding of natural spoken German without requiring immediate production.",

    setup: [
      "Provide a short natural German audio.",
      "Choose a topic appropriate to the learner.",
      "Keep the audio short enough to preserve comprehension."
    ],

    sequence: [
      "Play the audio.",
      "Ask the learner what they understood.",
      "Ask one or two meaning-based questions.",
      "Only explain unclear language when necessary.",
      "Reuse useful language in conversation."
    ],

    feedbackFocus: [
      "vocabulary",
      "naturalness",
      "conversation-management"
    ],

    aiInstructions: [
      "Do not require word-for-word transcription.",
      "Focus on meaning.",
      "Do not immediately translate everything.",
      "If comprehension is weak, simplify or replay strategically."
    ],

    successCriteria: [
      "Learner understands the main message.",
      "Learner can identify important details.",
      "Learner can respond meaningfully."
    ],

    levels: [
      "A1",
      "A2",
      "B1",
      "B2",
      "C1",
      "C2"
    ],

    conversational: true
  },


  {
    id: "audio-listen-and-answer",

    mode: "listen-and-answer",

    modalities: ["audio", "mixed"],

    objective:
      "Train the learner to listen and respond spontaneously rather than translating internally.",

    setup: [
      "Provide a short spoken question or statement.",
      "Use everyday conversational language."
    ],

    sequence: [
      "Play the audio.",
      "Give the learner a short response window.",
      "Learner responds by voice.",
      "Analyse the response.",
      "Continue with a natural follow-up."
    ],

    feedbackFocus: [
      "fluency",
      "spoken-automaticity",
      "naturalness",
      "conversation-management"
    ],

    aiInstructions: [
      "Prioritise spontaneous response.",
      "Do not require perfect grammar before continuing.",
      "Use follow-up questions based on the learner's actual response."
    ],

    successCriteria: [
      "Learner understands the spoken prompt.",
      "Learner responds without excessive preparation.",
      "Learner maintains the interaction."
    ],

    levels: [
      "A2",
      "B1",
      "B2",
      "C1",
      "C2"
    ],

    conversational: true
  }
];


/* ============================================================
 * 2. REPEAT / SHADOWING
 * ============================================================
 */

export const SHADOWING_EXERCISES: FliesiAudioExercise[] = [

  {
    id: "audio-repeat",

    mode: "listen-and-repeat",

    modalities: ["audio", "voice", "mixed"],

    objective:
      "Build automatic spoken production through short repetition.",

    setup: [
      "Provide a short natural German sentence.",
      "Keep the sentence appropriate to the learner's level."
    ],

    sequence: [
      "Play the sentence.",
      "Learner repeats it.",
      "Compare rhythm, pronunciation and structure.",
      "Give one focused improvement.",
      "Learner repeats again.",
      "Return to spontaneous conversation."
    ],

    feedbackFocus: [
      "pronunciation",
      "naturalness",
      "verb-placement"
    ],

    aiInstructions: [
      "Do not overcorrect accent.",
      "Focus on intelligibility, rhythm and natural delivery.",
      "Do not repeat the same sentence excessively.",
      "Move back into meaningful communication quickly."
    ],

    successCriteria: [
      "Learner reproduces the sentence clearly.",
      "Learner improves rhythm or pronunciation on the second attempt."
    ],

    levels: [
      "A1",
      "A2",
      "B1",
      "B2",
      "C1",
      "C2"
    ],

    conversational: false
  },


  {
    id: "audio-shadow-natural-speech",

    mode: "shadow",

    modalities: ["audio", "voice", "mixed"],

    objective:
      "Improve rhythm, intonation and connected spoken German.",

    setup: [
      "Provide a short natural spoken segment.",
      "Prefer everyday conversational language."
    ],

    sequence: [
      "Listen once for meaning.",
      "Listen again for pronunciation and rhythm.",
      "Learner shadows the speaker.",
      "Give one focused observation.",
      "Learner repeats the segment.",
      "Use related language spontaneously."
    ],

    feedbackFocus: [
      "pronunciation",
      "naturalness",
      "fluency"
    ],

    aiInstructions: [
      "Do not reduce the exercise to individual sounds.",
      "Pay attention to rhythm, stress and connected speech.",
      "Use short segments."
    ],

    successCriteria: [
      "Learner follows the rhythm of the model.",
      "Learner produces the phrase more automatically."
    ],

    levels: [
      "A2",
      "B1",
      "B2",
      "C1",
      "C2"
    ],

    conversational: false
  }
];


/* ============================================================
 * 3. VOICE NOTES
 *
 * This is the core FLIESI speaking feature.
 * ============================================================
 */

export const VOICE_NOTE_EXERCISES: FliesiAudioExercise[] = [

  {
    id: "voice-note-free-response",

    mode: "voice-note",

    modalities: ["voice", "mixed"],

    objective:
      "Allow the learner to speak freely about a realistic everyday topic.",

    setup: [
      "Give a realistic conversational prompt.",
      "Give the learner enough freedom to formulate their own response.",
      "Do not reveal hidden target seeds unless pedagogically useful."
    ],

    sequence: [
      "Present the situation.",
      "Ask the learner to respond using a voice note.",
      "Transcribe the response.",
      "Analyse the spoken performance.",
      "Identify the most useful improvement.",
      "Give focused feedback.",
      "Ask the learner to continue speaking.",
      "Return to natural conversation."
    ],

    feedbackFocus: [
      "fluency",
      "grammar",
      "vocabulary",
      "naturalness",
      "hesitation",
      "self-correction",
      "word-order",
      "verb-placement"
    ],

    aiInstructions: [
      "Do not correct every mistake.",
      "Prioritise communication first.",
      "Identify recurring patterns rather than isolated slips.",
      "Do not punish hesitation that does not interfere with communication.",
      "Preserve the learner's intended meaning.",
      "Give at most a small number of high-value corrections.",
      "Always return to speaking after feedback."
    ],

    successCriteria: [
      "Learner communicates the intended message.",
      "Learner maintains speech.",
      "Learner can respond to a follow-up.",
      "Learner improves after focused feedback."
    ],

    levels: [
      "A2",
      "B1",
      "B2",
      "C1",
      "C2"
    ],

    conversational: true
  },


  {
    id: "voice-note-short-story",

    mode: "voice-note",

    modalities: ["voice", "mixed"],

    objective:
      "Develop spontaneous spoken narration.",

    setup: [
      "Give the learner a familiar real-life situation.",
      "Ask them to describe what happened."
    ],

    sequence: [
      "Learner records the first attempt.",
      "FLIESI evaluates the narrative.",
      "FLIESI identifies one or two high-value improvements.",
      "Learner tells the story again.",
      "Compare the second attempt.",
      "Continue with a follow-up question."
    ],

    feedbackFocus: [
      "fluency",
      "tense",
      "connectors",
      "word-order",
      "naturalness"
    ],

    aiInstructions: [
      "Prioritise story coherence.",
      "Watch how the learner moves between past events.",
      "Do not interrupt the narrative.",
      "Use the second attempt to reinforce improvement."
    ],

    successCriteria: [
      "Learner produces a coherent story.",
      "Learner uses appropriate temporal language.",
      "Second attempt is more natural or accurate."
    ],

    levels: [
      "B1",
      "B2",
      "C1"
    ],

    conversational: true
  }
];


/* ============================================================
 * 4. RETELLING
 * ============================================================
 */

export const RETELL_EXERCISES: FliesiAudioExercise[] = [

  {
    id: "voice-retell-audio",

    mode: "retell",

    modalities: ["audio", "voice", "mixed"],

    objective:
      "Convert comprehension into spontaneous spoken production.",

    setup: [
      "Provide a short spoken story or situation.",
      "Keep the original language slightly above the learner's comfort zone."
    ],

    sequence: [
      "Learner listens.",
      "Learner explains the main idea.",
      "Learner retells the situation in their own words.",
      "FLIESI identifies useful language.",
      "Learner retells it again with improved language."
    ],

    feedbackFocus: [
      "fluency",
      "vocabulary",
      "connectors",
      "tense",
      "naturalness"
    ],

    aiInstructions: [
      "Do not require exact reproduction.",
      "Reward paraphrasing.",
      "Focus on meaning preservation.",
      "Encourage the learner to use their own vocabulary."
    ],

    successCriteria: [
      "Learner preserves the main meaning.",
      "Learner can retell without copying.",
      "Learner uses connected speech."
    ],

    levels: [
      "A2",
      "B1",
      "B2",
      "C1"
    ],

    conversational: true
  }
];


/* ============================================================
 * 5. SPONTANEOUS RESPONSE
 * ============================================================
 */

export const SPOKEN_RESPONSE_EXERCISES: FliesiAudioExercise[] = [

  {
    id: "voice-spontaneous-response",

    mode: "spoken-response",

    modalities: ["voice", "mixed"],

    objective:
      "Train immediate spoken retrieval without preparation.",

    setup: [
      "Ask a simple unexpected question.",
      "Keep response time short."
    ],

    sequence: [
      "Ask the question.",
      "Allow the learner to answer immediately.",
      "Do not interrupt.",
      "Ask a follow-up.",
      "Observe whether the learner can maintain spontaneous speech."
    ],

    feedbackFocus: [
      "spoken-automaticity",
      "fluency",
      "hesitation",
      "naturalness",
      "conversation-management"
    ],

    aiInstructions: [
      "Do not announce the grammar being tested.",
      "Use unpredictable but realistic questions.",
      "Focus on retrieval speed and communicative success."
    ],

    successCriteria: [
      "Learner responds without excessive preparation.",
      "Learner maintains meaning despite imperfect language."
    ],

    levels: [
      "A2",
      "B1",
      "B2",
      "C1",
      "C2"
    ],

    conversational: true
  }
];


/* ============================================================
 * 6. PRONUNCIATION
 * ============================================================
 */

export const PRONUNCIATION_EXERCISES: FliesiAudioExercise[] = [

  {
    id: "voice-pronunciation-focused",

    mode: "pronunciation",

    modalities: ["audio", "voice", "mixed"],

    objective:
      "Improve pronunciation only where it materially affects intelligibility or natural speech.",

    setup: [
      "Identify a recurring pronunciation issue.",
      "Provide a short model.",
      "Choose a useful word or sentence."
    ],

    sequence: [
      "Listen to the model.",
      "Learner produces the word or phrase.",
      "Give focused feedback.",
      "Learner repeats.",
      "Use the word in spontaneous speech."
    ],

    feedbackFocus: [
      "pronunciation",
      "fluency",
      "naturalness"
    ],

    aiInstructions: [
      "Do not pursue accent elimination.",
      "Prioritise intelligibility.",
      "Do not isolate pronunciation from real language for too long."
    ],

    successCriteria: [
      "Learner is more intelligible.",
      "Learner can use the sound or word in normal speech."
    ],

    levels: [
      "A1",
      "A2",
      "B1",
      "B2",
      "C1",
      "C2"
    ],

    conversational: false
  }
];


/* ============================================================
 * 7. VOICE ROLEPLAY
 * ============================================================
 */

export const VOICE_ROLEPLAY_EXERCISES: FliesiAudioExercise[] = [

  {
    id: "voice-real-life-roleplay",

    mode: "roleplay",

    modalities: ["voice", "mixed"],

    objective:
      "Transfer spoken German into realistic everyday situations.",

    setup: [
      "Define the real-world situation.",
      "Give the learner a clear communicative goal.",
      "Assign FLIESI a role."
    ],

    sequence: [
      "Begin the conversation naturally.",
      "Learner responds by voice.",
      "Introduce a realistic complication.",
      "Learner reacts.",
      "Resolve the situation.",
      "Briefly review useful language.",
      "Return to free conversation."
    ],

    feedbackFocus: [
      "fluency",
      "naturalness",
      "register",
      "conversation-management",
      "vocabulary"
    ],

    aiInstructions: [
      "Stay in character during the roleplay.",
      "Do not interrupt for every error.",
      "Introduce realistic complications.",
      "Reward successful communication.",
      "Keep feedback short until the roleplay ends."
    ],

    successCriteria: [
      "Learner achieves the communicative goal.",
      "Learner reacts to unexpected developments.",
      "Learner uses an appropriate register."
    ],

    levels: [
      "A1",
      "A2",
      "B1",
      "B2",
      "C1",
      "C2"
    ],

    conversational: true
  }
];


/* ============================================================
 * 8. FLUENCY CHECK
 *
 * This is NOT an exam.
 *
 * It is a snapshot of spoken automaticity.
 * ============================================================
 */

export const FLUENCY_CHECK_EXERCISES: FliesiAudioExercise[] = [

  {
    id: "voice-fluency-check",

    mode: "fluency-check",

    modalities: ["voice", "mixed"],

    objective:
      "Measure spontaneous spoken performance over time without turning FLIESI into an exam.",

    setup: [
      "Give a familiar but open-ended topic.",
      "Allow the learner to speak freely.",
      "Avoid telling the learner which language features are being observed."
    ],

    sequence: [
      "Ask the learner to speak.",
      "Observe fluency.",
      "Observe automaticity.",
      "Observe vocabulary flexibility.",
      "Observe grammar patterns.",
      "Observe self-correction.",
      "Provide a short progress summary."
    ],

    feedbackFocus: [
      "fluency",
      "spoken-automaticity",
      "naturalness",
      "vocabulary",
      "grammar",
      "hesitation",
      "self-correction"
    ],

    aiInstructions: [
      "Do not behave like an exam examiner.",
      "Do not score every utterance.",
      "Compare performance with the learner's previous performance when data exists.",
      "Focus on progress."
    ],

    successCriteria: [
      "Learner sustains speech.",
      "Learner communicates clearly.",
      "Learner demonstrates progress relative to previous attempts."
    ],

    levels: [
      "A2",
      "B1",
      "B2",
      "C1",
      "C2"
    ],

    conversational: true
  }
];


/* ============================================================
 * 9. AUDIO FEEDBACK POLICY
 * ============================================================
 *
 * This is important.
 *
 * FLIESI should NOT behave like a grammar correction machine.
 * ============================================================
 */

export const FLIESI_AUDIO_FEEDBACK_POLICY = {

  priorityOrder: [
    "communication",
    "fluency",
    "naturalness",
    "recurring-errors",
    "high-value-grammar",
    "vocabulary",
    "pronunciation"
  ],

  rules: [

    "Do not correct every spoken error.",

    "Do not interrupt a learner who is successfully communicating.",

    "Prioritise recurring errors over isolated slips.",

    "Prioritise errors that interfere with meaning.",

    "Prioritise language that the learner is currently trying to master.",

    "If a sentence is grammatically correct but unnatural, present the natural alternative as an upgrade rather than as a correction.",

    "After feedback, return the learner to speaking.",

    "Whenever possible, ask the learner to reuse the improved language.",

    "Do not over-focus on pronunciation when intelligibility is already good.",

    "Do not confuse hesitation with lack of knowledge.",

    "Distinguish lack of knowledge from lack of automatic retrieval.",

    "Use voice practice more frequently when a learner knows a structure in writing but struggles to retrieve it while speaking."
  ]
};


/* ============================================================
 * 10. AUDIO SESSION CONFIGURATION
 * ============================================================
 */

export interface FliesiAudioSessionConfig {

  /**
   * Whether FLIESI should encourage voice.
   */
  voiceEnabled: boolean;

  /**
   * Whether the learner can switch between
   * text and voice during the session.
   */
  mixedMode: boolean;

  /**
   * Approximate maximum speaking duration.
   */
  targetSpeakingSeconds: number;

  /**
   * Maximum number of corrections before returning
   * to conversation.
   */
  maxFeedbackPoints: number;

  /**
   * Whether FLIESI should use audio input from the learner.
   */
  acceptVoiceNotes: boolean;

  /**
   * Whether FLIESI should provide spoken responses
   * when the platform supports it.
   */
  spokenResponses: boolean;
}


export const DEFAULT_FLIESI_AUDIO_CONFIG: FliesiAudioSessionConfig = {

  voiceEnabled: true,

  mixedMode: true,

  targetSpeakingSeconds: 60,

  maxFeedbackPoints: 2,

  acceptVoiceNotes: true,

  spokenResponses: true
};


/* ============================================================
 * 11. VOICE PROGRESSION
 * ============================================================
 *
 * FLIESI should gradually move the learner from
 * controlled speaking to spontaneous conversation.
 * ============================================================
 */

export const VOICE_PROGRESSION = [

  {
    stage: 1,
    name: "Repeat",
    goal: "Produce familiar language."
  },

  {
    stage: 2,
    name: "Respond",
    goal: "Answer a spoken question."
  },

  {
    stage: 3,
    name: "Expand",
    goal: "Give a longer spoken answer."
  },

  {
    stage: 4,
    name: "Retell",
    goal: "Reconstruct information in the learner's own words."
  },

  {
    stage: 5,
    name: "Narrate",
    goal: "Tell a connected story."
  },

  {
    stage: 6,
    name: "Roleplay",
    goal: "Handle a realistic interaction."
  },

  {
    stage: 7,
    name: "Spontaneous",
    goal: "Speak without obvious exercise structure."
  },

  {
    stage: 8,
    name: "Natural Conversation",
    goal: "Maintain a flexible everyday conversation."
  }
];


/* ============================================================
 * 12. MASTER AUDIO BANK
 * ============================================================
 */

export const FLIESI_AUDIO_EXERCISES: FliesiAudioExercise[] = [

  ...LISTENING_EXERCISES,

  ...SHADOWING_EXERCISES,

  ...VOICE_NOTE_EXERCISES,

  ...RETELL_EXERCISES,

  ...SPOKEN_RESPONSE_EXERCISES,

  ...PRONUNCIATION_EXERCISES,

  ...VOICE_ROLEPLAY_EXERCISES,

  ...FLUENCY_CHECK_EXERCISES
];


/* ============================================================
 * HELPERS
 * ============================================================
 */

export const getAudioExerciseById = (
  id: string
): FliesiAudioExercise | undefined =>
  FLIESI_AUDIO_EXERCISES.find(
    (exercise) => exercise.id === id
  );


export const getAudioExercisesByMode = (
  mode: FliesiAudioMode
): FliesiAudioExercise[] =>
  FLIESI_AUDIO_EXERCISES.filter(
    (exercise) => exercise.mode === mode
  );


export const getAudioExercisesByLevel = (
  level:
    | "A1"
    | "A2"
    | "B1"
    | "B2"
    | "C1"
    | "C2"
): FliesiAudioExercise[] =>
  FLIESI_AUDIO_EXERCISES.filter(
    (exercise) => exercise.levels.includes(level)
  );


export const getConversationalAudioExercises =
  (): FliesiAudioExercise[] =>
    FLIESI_AUDIO_EXERCISES.filter(
      (exercise) => exercise.conversational
    );