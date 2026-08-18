/**
 * PRÜFI — FLIESI
 * Real-World Situation System
 *
 * situations.ts defines WHERE and WHY language is used.
 *
 * It does NOT define:
 *
 *   - daily lessons
 *   - day numbers
 *   - fixed conversations
 *   - fixed vocabulary
 *   - individual grammar exercises
 *
 * Instead, situations are reusable contexts that FLIESI
 * dynamically combines with:
 *
 *   seed
 *   +
 *   pattern
 *   +
 *   vocabulary strategy
 *   +
 *   audio mode
 *   +
 *   learner state
 *
 * Example:
 *
 *   seed: "warten auf"
 *   pattern: "verb-preposition-chunk"
 *   situation: "waiting-for-delivery"
 *   modality: "voice"
 *
 * becomes a unique conversation.
 */


/* ============================================================
 * TYPES
 * ============================================================
 */

export type FliesiLevel =
  | "A1"
  | "A2"
  | "B1"
  | "B2"
  | "C1"
  | "C2";


export type FliesiSituationCategory =
  | "home"
  | "work"
  | "school"
  | "shopping"
  | "food"
  | "transport"
  | "travel"
  | "housing"
  | "health"
  | "administration"
  | "finance"
  | "social"
  | "relationships"
  | "communication"
  | "technology"
  | "services"
  | "problem-solving"
  | "opinions"
  | "narration"
  | "daily-life"
  | "professional";


export type FliesiInteractionType =
  | "casual-conversation"
  | "question-answer"
  | "request"
  | "complaint"
  | "explanation"
  | "negotiation"
  | "planning"
  | "decision"
  | "problem-solving"
  | "storytelling"
  | "small-talk"
  | "roleplay"
  | "opinion"
  | "clarification"
  | "advice"
  | "disagreement"
  | "persuasion"
  | "information-seeking";


export type FliesiSocialContext =
  | "alone"
  | "friend"
  | "family"
  | "partner"
  | "roommate"
  | "neighbour"
  | "colleague"
  | "manager"
  | "customer"
  | "employee"
  | "teacher"
  | "classmate"
  | "stranger"
  | "official"
  | "service-provider"
  | "professional";


export type FliesiRegister =
  | "casual"
  | "neutral"
  | "formal"
  | "professional"
  | "mixed";


export type FliesiSituationDifficulty =
  | "foundation"
  | "developing"
  | "intermediate"
  | "advanced"
  | "adaptive";


/* ============================================================
 * SITUATION INTERFACE
 * ============================================================
 */

export interface FliesiSituation {

  id: string;

  name: string;

  category: FliesiSituationCategory;

  interactionType: FliesiInteractionType;

  socialContext: FliesiSocialContext;

  register: FliesiRegister;

  difficulty: FliesiSituationDifficulty;

  levels: FliesiLevel[];

  /**
   * What is happening in the situation.
   */
  context: string;

  /**
   * What the learner is trying to accomplish.
   */
  communicativeGoal: string;

  /**
   * What FLIESI can naturally introduce or observe.
   */
  usefulLanguage: string[];

  /**
   * Possible complications that make the
   * conversation less predictable.
   */
  complications?: string[];

  /**
   * Possible directions the conversation can take.
   */
  conversationDirections?: string[];

  /**
   * Whether the situation works particularly well
   * with spoken practice.
   */
  voiceSuitable: boolean;

  /**
   * Whether the situation works well as roleplay.
   */
  roleplaySuitable: boolean;

  /**
   * Whether it can naturally support free conversation.
   */
  freeConversationSuitable: boolean;
}


/* ============================================================
 * 1. HOME
 * ============================================================
 */

export const HOME_SITUATIONS: FliesiSituation[] = [

  {
    id: "home-morning-routine",

    name: "Morning Routine",

    category: "home",

    interactionType: "casual-conversation",

    socialContext: "alone",

    register: "casual",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],

    context:
      "The learner is describing what they normally do in the morning and what is different today.",

    communicativeGoal:
      "Describe routines, changes and immediate plans.",

    usefulLanguage: [
      "time expressions",
      "separable verbs",
      "modal verbs",
      "frequency expressions",
      "temporal connectors"
    ],

    complications: [
      "The learner overslept.",
      "Something important was forgotten.",
      "The normal routine changed."
    ],

    conversationDirections: [
      "morning habits",
      "sleep",
      "breakfast",
      "work or school",
      "plans for the day"
    ],

    voiceSuitable: true,

    roleplaySuitable: false,

    freeConversationSuitable: true
  },


  {
    id: "home-cooking",

    name: "Cooking Something",

    category: "food",

    interactionType: "explanation",

    socialContext: "family",

    register: "casual",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2", "C1"],

    context:
      "The learner is preparing food and describing what they are doing or explaining how something is prepared.",

    communicativeGoal:
      "Describe actions, sequences, ingredients and preferences.",

    usefulLanguage: [
      "action verbs",
      "prepositions",
      "imperatives",
      "sequence connectors",
      "quantities"
    ],

    complications: [
      "An ingredient is missing.",
      "Something goes wrong.",
      "Someone asks for a different version."
    ],

    conversationDirections: [
      "ingredients",
      "preferences",
      "recipes",
      "shopping",
      "past cooking experiences"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  },


  {
    id: "home-cleaning",

    name: "Cleaning and Organising",

    category: "home",

    interactionType: "casual-conversation",

    socialContext: "roommate",

    register: "casual",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2"],

    context:
      "The learner is talking about cleaning, organising or changing something around the home.",

    communicativeGoal:
      "Describe location, movement, actions and preferences.",

    usefulLanguage: [
      "location prepositions",
      "directional expressions",
      "separable verbs",
      "modal verbs",
      "imperatives"
    ],

    complications: [
      "Something cannot be found.",
      "Someone objects to the arrangement.",
      "A task has to be postponed."
    ],

    conversationDirections: [
      "household routines",
      "organisation",
      "shared responsibilities",
      "things that need repairing"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  }
];


/* ============================================================
 * 2. SHOPPING
 * ============================================================
 */

export const SHOPPING_SITUATIONS: FliesiSituation[] = [

  {
    id: "shopping-supermarket",

    name: "At the Supermarket",

    category: "shopping",

    interactionType: "information-seeking",

    socialContext: "employee",

    register: "neutral",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2"],

    context:
      "The learner is shopping and needs to find products, compare options or ask an employee for help.",

    communicativeGoal:
      "Ask for information and make a purchase.",

    usefulLanguage: [
      "quantities",
      "prices",
      "location expressions",
      "requests",
      "polite questions"
    ],

    complications: [
      "The product is unavailable.",
      "The price is different from expected.",
      "The learner cannot find something."
    ],

    conversationDirections: [
      "products",
      "prices",
      "preferences",
      "availability",
      "payment"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  },


  {
    id: "shopping-return",

    name: "Returning Something",

    category: "shopping",

    interactionType: "complaint",

    socialContext: "employee",

    register: "neutral",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner bought something and needs to explain why they want to return or exchange it.",

    communicativeGoal:
      "Explain a problem, request a solution and respond to questions.",

    usefulLanguage: [
      "past tense",
      "problem descriptions",
      "requests",
      "modal verbs",
      "justification",
      "polite disagreement"
    ],

    complications: [
      "The receipt is missing.",
      "The employee offers a different solution.",
      "The return period is questioned."
    ],

    conversationDirections: [
      "what happened",
      "when it was bought",
      "possible solutions",
      "refund versus exchange"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  }
];


/* ============================================================
 * 3. TRANSPORT
 * ============================================================
 */

export const TRANSPORT_SITUATIONS: FliesiSituation[] = [

  {
    id: "transport-missed-train",

    name: "Missing a Train",

    category: "transport",

    interactionType: "problem-solving",

    socialContext: "employee",

    register: "neutral",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner has missed a train and needs to find another connection.",

    communicativeGoal:
      "Explain what happened and find a practical solution.",

    usefulLanguage: [
      "past tense",
      "time expressions",
      "prepositions",
      "modal verbs",
      "questions",
      "sequencing"
    ],

    complications: [
      "The next connection is delayed.",
      "The alternative route requires a change.",
      "The learner has an important appointment."
    ],

    conversationDirections: [
      "what happened",
      "alternative connections",
      "arrival time",
      "cost",
      "next steps"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  },


  {
    id: "transport-giving-directions",

    name: "Giving Directions",

    category: "transport",

    interactionType: "explanation",

    socialContext: "stranger",

    register: "neutral",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2"],

    context:
      "Someone asks the learner how to get somewhere.",

    communicativeGoal:
      "Explain a route clearly using location and movement language.",

    usefulLanguage: [
      "directional verbs",
      "prepositions",
      "location expressions",
      "imperatives",
      "sequence connectors"
    ],

    complications: [
      "The person does not understand.",
      "The route has changed.",
      "The learner needs to explain an alternative."
    ],

    conversationDirections: [
      "walking",
      "public transport",
      "landmarks",
      "distance",
      "alternative routes"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  }
];


/* ============================================================
 * 4. WORK
 * ============================================================
 */

export const WORK_SITUATIONS: FliesiSituation[] = [

  {
    id: "work-small-talk",

    name: "Small Talk at Work",

    category: "work",

    interactionType: "small-talk",

    socialContext: "colleague",

    register: "neutral",

    difficulty: "developing",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner has an informal conversation with a colleague before, during or after work.",

    communicativeGoal:
      "Maintain natural everyday conversation without a formal task.",

    usefulLanguage: [
      "fillers",
      "modal particles",
      "everyday vocabulary",
      "follow-up questions",
      "opinions",
      "past experiences"
    ],

    complications: [
      "The colleague changes the topic.",
      "The colleague asks an unexpected question.",
      "The learner needs to politely end the conversation."
    ],

    conversationDirections: [
      "weekend",
      "weather",
      "work",
      "food",
      "plans",
      "commuting",
      "hobbies"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  },


  {
    id: "work-explaining-a-problem",

    name: "Explaining a Problem at Work",

    category: "work",

    interactionType: "problem-solving",

    socialContext: "manager",

    register: "professional",

    difficulty: "intermediate",

    levels: ["B1", "B2", "C1"],

    context:
      "The learner needs to explain a problem at work and suggest what could be done.",

    communicativeGoal:
      "Describe the problem clearly, explain causes and propose a solution.",

    usefulLanguage: [
      "connectors",
      "causal expressions",
      "modal verbs",
      "past tense",
      "conditional language",
      "professional vocabulary"
    ],

    complications: [
      "The manager asks for more details.",
      "The proposed solution is not possible.",
      "Another person is involved."
    ],

    conversationDirections: [
      "cause",
      "consequences",
      "responsibility",
      "solutions",
      "next steps"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  },


  {
    id: "work-asking-for-help",

    name: "Asking a Colleague for Help",

    category: "work",

    interactionType: "request",

    socialContext: "colleague",

    register: "neutral",

    difficulty: "developing",

    levels: ["A2", "B1", "B2"],

    context:
      "The learner needs help with a task and must explain what they need.",

    communicativeGoal:
      "Make a natural request, explain the situation and respond to the colleague.",

    usefulLanguage: [
      "modal verbs",
      "polite requests",
      "explanation",
      "prepositions",
      "follow-up questions"
    ],

    complications: [
      "The colleague is busy.",
      "The colleague suggests another solution.",
      "The learner needs to explain why the help is important."
    ],

    conversationDirections: [
      "the task",
      "urgency",
      "possible solutions",
      "timing"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  }
];


/* ============================================================
 * 5. HOUSING
 * ============================================================
 */

export const HOUSING_SITUATIONS: FliesiSituation[] = [

  {
    id: "housing-viewing",

    name: "Apartment Viewing",

    category: "housing",

    interactionType: "information-seeking",

    socialContext: "service-provider",

    register: "neutral",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner is viewing an apartment and asking questions about the property and rental conditions.",

    communicativeGoal:
      "Ask relevant questions, understand information and express interest.",

    usefulLanguage: [
      "prepositions",
      "location descriptions",
      "questions",
      "modal verbs",
      "housing vocabulary",
      "numbers and dates"
    ],

    complications: [
      "Another applicant is interested.",
      "Some information is unclear.",
      "An additional document is required."
    ],

    conversationDirections: [
      "rent",
      "deposit",
      "location",
      "furniture",
      "utilities",
      "contract",
      "move-in date"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  },


  {
    id: "housing-neighbour",

    name: "Talking to a Neighbour",

    category: "housing",

    interactionType: "casual-conversation",

    socialContext: "neighbour",

    register: "neutral",

    difficulty: "developing",

    levels: ["A2", "B1", "B2"],

    context:
      "The learner meets a neighbour and has a short spontaneous conversation.",

    communicativeGoal:
      "Make small talk and exchange practical information.",

    usefulLanguage: [
      "fillers",
      "small talk",
      "location expressions",
      "requests",
      "everyday vocabulary"
    ],

    complications: [
      "A noise issue comes up.",
      "The neighbour asks for a favour.",
      "The conversation becomes more personal."
    ],

    conversationDirections: [
      "the building",
      "neighbourhood",
      "noise",
      "shopping",
      "local services",
      "daily routines"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  }
];


/* ============================================================
 * 6. ADMINISTRATION
 * ============================================================
 */

export const ADMINISTRATION_SITUATIONS: FliesiSituation[] = [

  {
    id: "administration-appointment",

    name: "Making an Appointment",

    category: "administration",

    interactionType: "information-seeking",

    socialContext: "official",

    register: "formal",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner needs to arrange an appointment with an office or institution.",

    communicativeGoal:
      "Request an appointment, explain the reason and understand the available options.",

    usefulLanguage: [
      "formal questions",
      "dates",
      "time expressions",
      "modal verbs",
      "polite requests"
    ],

    complications: [
      "The preferred date is unavailable.",
      "Additional information is required.",
      "The appointment needs to be changed."
    ],

    conversationDirections: [
      "reason for appointment",
      "availability",
      "documents",
      "confirmation",
      "rescheduling"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  },


  {
    id: "administration-explaining-situation",

    name: "Explaining a Personal Situation",

    category: "administration",

    interactionType: "explanation",

    socialContext: "official",

    register: "formal",

    difficulty: "advanced",

    levels: ["B1", "B2", "C1", "C2"],

    context:
      "The learner needs to explain a complicated personal or administrative situation clearly to an official.",

    communicativeGoal:
      "Narrate events, explain the current situation and communicate what is needed.",

    usefulLanguage: [
      "narration",
      "past tense",
      "connectors",
      "causal expressions",
      "formal vocabulary",
      "clarification"
    ],

    complications: [
      "The official asks for clarification.",
      "The learner needs to correct a misunderstanding.",
      "The official asks for chronological details."
    ],

    conversationDirections: [
      "what happened",
      "when it happened",
      "current situation",
      "documents",
      "next steps"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  }
];


/* ============================================================
 * 7. SOCIAL LIFE
 * ============================================================
 */

export const SOCIAL_SITUATIONS: FliesiSituation[] = [

  {
    id: "social-meeting-someone-new",

    name: "Meeting Someone New",

    category: "social",

    interactionType: "small-talk",

    socialContext: "stranger",

    register: "casual",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2", "C1"],

    context:
      "The learner meets someone for the first time in an everyday social environment.",

    communicativeGoal:
      "Introduce oneself, ask questions and maintain a natural first conversation.",

    usefulLanguage: [
      "introductions",
      "questions",
      "fillers",
      "personal information",
      "follow-up questions"
    ],

    complications: [
      "The other person asks an unexpected question.",
      "The conversation moves to hobbies.",
      "The learner needs to continue after the initial introduction."
    ],

    conversationDirections: [
      "work",
      "where someone lives",
      "hobbies",
      "weekend",
      "food",
      "travel"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  },


  {
    id: "social-making-plans",

    name: "Making Plans",

    category: "social",

    interactionType: "planning",

    socialContext: "friend",

    register: "casual",

    difficulty: "developing",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner and a friend are trying to decide what to do together.",

    communicativeGoal:
      "Suggest ideas, accept or reject suggestions and agree on a plan.",

    usefulLanguage: [
      "modal verbs",
      "suggestions",
      "future expressions",
      "opinions",
      "fillers",
      "negotiation"
    ],

    complications: [
      "The first plan does not work.",
      "The other person has a different preference.",
      "Someone cannot make the proposed time."
    ],

    conversationDirections: [
      "activity",
      "time",
      "location",
      "transport",
      "cost",
      "alternative plans"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  },


  {
    id: "social-disagreement",

    name: "Disagreeing Naturally",

    category: "social",

    interactionType: "disagreement",

    socialContext: "friend",

    register: "casual",

    difficulty: "advanced",

    levels: ["B1", "B2", "C1", "C2"],

    context:
      "The learner disagrees with someone's opinion but wants to remain conversational and respectful.",

    communicativeGoal:
      "Express disagreement, explain a position and respond to another perspective.",

    usefulLanguage: [
      "contrast connectors",
      "opinion expressions",
      "modal particles",
      "qualification",
      "concession"
    ],

    complications: [
      "The other person strongly disagrees.",
      "The learner changes their opinion.",
      "A compromise becomes possible."
    ],

    conversationDirections: [
      "reasons",
      "examples",
      "personal experience",
      "alternative viewpoints",
      "compromise"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  }
];


/* ============================================================
 * 8. PROBLEM-SOLVING
 * ============================================================
 */

export const PROBLEM_SOLVING_SITUATIONS: FliesiSituation[] = [

  {
    id: "problem-delivery-late",

    name: "Waiting for a Late Delivery",

    category: "problem-solving",

    interactionType: "complaint",

    socialContext: "service-provider",

    register: "neutral",

    difficulty: "developing",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner is waiting for a delivery that has not arrived as expected.",

    communicativeGoal:
      "Explain the situation, ask what happened and find out what will happen next.",

    usefulLanguage: [
      "warten auf",
      "time expressions",
      "past tense",
      "questions",
      "requests",
      "modal verbs"
    ],

    complications: [
      "The delivery was marked as delivered.",
      "The delivery has been delayed again.",
      "The address may be incorrect."
    ],

    conversationDirections: [
      "delivery status",
      "expected arrival",
      "address",
      "alternative arrangements",
      "complaint"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  },


  {
    id: "problem-misunderstanding",

    name: "Clearing Up a Misunderstanding",

    category: "communication",

    interactionType: "clarification",

    socialContext: "colleague",

    register: "neutral",

    difficulty: "advanced",

    levels: ["B1", "B2", "C1", "C2"],

    context:
      "The learner realises that another person misunderstood something they said.",

    communicativeGoal:
      "Clarify what was meant without creating unnecessary conflict.",

    usefulLanguage: [
      "clarification",
      "reformulation",
      "connectors",
      "modal particles",
      "conversation repair"
    ],

    complications: [
      "The misunderstanding has already caused a problem.",
      "The other person is frustrated.",
      "The learner also misunderstood something."
    ],

    conversationDirections: [
      "what was said",
      "what was understood",
      "what was actually meant",
      "next steps"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  }
];


/* ============================================================
 * 9. NARRATION
 * ============================================================
 */

export const NARRATION_SITUATIONS: FliesiSituation[] = [

  {
    id: "narration-yesterday",

    name: "What Happened Yesterday",

    category: "narration",

    interactionType: "storytelling",

    socialContext: "friend",

    register: "casual",

    difficulty: "developing",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner tells someone what happened during the previous day.",

    communicativeGoal:
      "Tell a connected story about past events.",

    usefulLanguage: [
      "Perfekt",
      "temporal expressions",
      "connectors",
      "separable verbs",
      "causal expressions"
    ],

    complications: [
      "Something unexpected happened.",
      "The learner needs to explain why plans changed.",
      "The listener asks for more detail."
    ],

    conversationDirections: [
      "morning",
      "work or school",
      "afternoon",
      "evening",
      "unexpected events",
      "feelings"
    ],

    voiceSuitable: true,

    roleplaySuitable: false,

    freeConversationSuitable: true
  },


  {
    id: "narration-first-time",

    name: "Talking About a First Experience",

    category: "narration",

    interactionType: "storytelling",

    socialContext: "friend",

    register: "casual",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner describes something they did or experienced for the first time.",

    communicativeGoal:
      "Describe an experience, explain how it happened and express a reaction.",

    usefulLanguage: [
      "schon mal",
      "Perfekt",
      "time expressions",
      "feelings",
      "opinions",
      "follow-up questions"
    ],

    complications: [
      "The experience did not go as expected.",
      "The learner would do something differently next time.",
      "Someone else influenced the experience."
    ],

    conversationDirections: [
      "what happened",
      "preparation",
      "expectations",
      "experience",
      "reaction",
      "whether they would do it again"
    ],

    voiceSuitable: true,

    roleplaySuitable: false,

    freeConversationSuitable: true
  }
];


/* ============================================================
 * 10. OPINION
 * ============================================================
 */

export const OPINION_SITUATIONS: FliesiSituation[] = [

  {
    id: "opinion-everyday-topic",

    name: "Everyday Opinion",

    category: "opinions",

    interactionType: "opinion",

    socialContext: "friend",

    register: "casual",

    difficulty: "developing",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner discusses an everyday topic and explains what they think about it.",

    communicativeGoal:
      "Express an opinion and support it with reasons or examples.",

    usefulLanguage: [
      "opinion expressions",
      "weil",
      "deshalb",
      "aber",
      "trotzdem",
      "examples"
    ],

    complications: [
      "The other person disagrees.",
      "The learner is asked for a concrete example.",
      "The learner changes their position."
    ],

    conversationDirections: [
      "personal preference",
      "experience",
      "advantages",
      "disadvantages",
      "examples"
    ],

    voiceSuitable: true,

    roleplaySuitable: false,

    freeConversationSuitable: true
  },


  {
    id: "opinion-complex-discussion",

    name: "Complex Discussion",

    category: "opinions",

    interactionType: "persuasion",

    socialContext: "colleague",

    register: "neutral",

    difficulty: "advanced",

    levels: ["B1", "B2", "C1", "C2"],

    context:
      "The learner discusses a more complex issue and has to explain and defend a position.",

    communicativeGoal:
      "Develop an argument, respond to opposing views and qualify statements.",

    usefulLanguage: [
      "concession",
      "contrast",
      "qualification",
      "causal connectors",
      "examples",
      "modal expressions"
    ],

    complications: [
      "The other person challenges the argument.",
      "A new piece of information changes the discussion.",
      "The learner must acknowledge a valid opposing point."
    ],

    conversationDirections: [
      "position",
      "reason",
      "example",
      "counterargument",
      "qualification",
      "conclusion"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  }
];


/* ============================================================
 * 11. SERVICES
 * ============================================================
 */

export const SERVICE_SITUATIONS: FliesiSituation[] = [

  {
    id: "service-phone-call",

    name: "Making a Phone Call",

    category: "services",

    interactionType: "information-seeking",

    socialContext: "service-provider",

    register: "neutral",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner has to make a phone call and communicate without visual support.",

    communicativeGoal:
      "Explain the reason for calling, understand the response and complete the interaction.",

    usefulLanguage: [
      "telephone expressions",
      "clarification",
      "formal questions",
      "spelling",
      "dates",
      "numbers"
    ],

    complications: [
      "The learner does not understand the first response.",
      "The wrong department answers.",
      "The learner has to call back later."
    ],

    conversationDirections: [
      "reason for calling",
      "personal details",
      "appointment",
      "documents",
      "next steps"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  },


  {
    id: "service-asking-for-information",

    name: "Asking for Information",

    category: "services",

    interactionType: "information-seeking",

    socialContext: "service-provider",

    register: "neutral",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2"],

    context:
      "The learner needs information from a shop, office or service provider.",

    communicativeGoal:
      "Ask a clear question and understand the answer.",

    usefulLanguage: [
      "question forms",
      "polite requests",
      "prepositions",
      "numbers",
      "dates"
    ],

    complications: [
      "The answer is unclear.",
      "The requested service is unavailable.",
      "The learner needs additional information."
    ],

    conversationDirections: [
      "price",
      "availability",
      "location",
      "opening times",
      "requirements"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  }
];


/* ============================================================
 * 12. TRAVEL
 * ============================================================
 */

export const TRAVEL_SITUATIONS: FliesiSituation[] = [

  {
    id: "travel-hotel-checkin",

    name: "Hotel Check-In",

    category: "travel",

    interactionType: "information-seeking",

    socialContext: "service-provider",

    register: "neutral",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2"],

    context:
      "The learner arrives at a hotel and needs to check in and ask practical questions.",

    communicativeGoal:
      "Complete check-in and obtain necessary information.",

    usefulLanguage: [
      "personal details",
      "dates",
      "questions",
      "requests",
      "location expressions"
    ],

    complications: [
      "The room is not ready.",
      "The booking information is incorrect.",
      "The learner needs an additional service."
    ],

    conversationDirections: [
      "booking",
      "room",
      "breakfast",
      "check-out",
      "facilities"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  }
];


/* ============================================================
 * 13. TECHNOLOGY
 * ============================================================
 */

export const TECHNOLOGY_SITUATIONS: FliesiSituation[] = [

  {
    id: "technology-explaining-tech-problem",

    name: "Explaining a Technical Problem",

    category: "technology",

    interactionType: "problem-solving",

    socialContext: "service-provider",

    register: "neutral",

    difficulty: "intermediate",

    levels: ["A2", "B1", "B2", "C1"],

    context:
      "The learner has a technical problem and needs to explain what is happening.",

    communicativeGoal:
      "Describe the problem, explain what has already been tried and understand the next step.",

    usefulLanguage: [
      "technical vocabulary",
      "past tense",
      "sequence connectors",
      "prepositions",
      "modal verbs",
      "cause and consequence"
    ],

    complications: [
      "The first solution does not work.",
      "The learner has already tried several things.",
      "The problem happens intermittently."
    ],

    conversationDirections: [
      "what happened",
      "when it started",
      "what was tried",
      "possible cause",
      "next step"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: false
  }
];


/* ============================================================
 * 14. EVERYDAY MICRO-SITUATIONS
 *
 * These are intentionally small.
 *
 * They are useful for unlimited short FLIESI sessions.
 * ============================================================
 */

export const MICRO_SITUATIONS: FliesiSituation[] = [

  {
    id: "micro-looking-for-something",

    name: "Looking for Something",

    category: "daily-life",

    interactionType: "problem-solving",

    socialContext: "friend",

    register: "casual",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1"],

    context:
      "The learner cannot find something and describes where they have already looked.",

    communicativeGoal:
      "Describe location and movement while explaining the search.",

    usefulLanguage: [
      "prepositions",
      "location",
      "directional verbs",
      "separable verbs"
    ],

    complications: [
      "Someone suggests another location.",
      "The item is eventually found.",
      "The learner realises it was somewhere obvious."
    ],

    conversationDirections: [
      "where it was",
      "where the learner looked",
      "where it might be"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  },


  {
    id: "micro-running-late",

    name: "Running Late",

    category: "daily-life",

    interactionType: "explanation",

    socialContext: "friend",

    register: "casual",

    difficulty: "foundation",

    levels: ["A1", "A2", "B1", "B2"],

    context:
      "The learner is late and needs to explain why and what will happen next.",

    communicativeGoal:
      "Explain a current problem, give an expected arrival time and apologise naturally.",

    usefulLanguage: [
      "time expressions",
      "modal verbs",
      "causal connectors",
      "future expressions",
      "apologies"
    ],

    complications: [
      "The other person is already waiting.",
      "Transport is delayed.",
      "The learner needs to suggest an alternative."
    ],

    conversationDirections: [
      "reason",
      "arrival time",
      "transport",
      "alternative plan"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  },


  {
    id: "micro-asking-favour",

    name: "Asking for a Favour",

    category: "social",

    interactionType: "request",

    socialContext: "friend",

    register: "casual",

    difficulty: "developing",

    levels: ["A2", "B1", "B2"],

    context:
      "The learner needs to ask someone for a favour and explain why.",

    communicativeGoal:
      "Make a natural request, explain the reason and respond to the person's reaction.",

    usefulLanguage: [
      "modal verbs",
      "polite requests",
      "reasons",
      "fillers",
      "follow-up questions"
    ],

    complications: [
      "The person cannot help immediately.",
      "The person asks why.",
      "The learner needs to negotiate another solution."
    ],

    conversationDirections: [
      "the favour",
      "reason",
      "timing",
      "alternative solutions"
    ],

    voiceSuitable: true,

    roleplaySuitable: true,

    freeConversationSuitable: true
  }
];


/* ============================================================
 * 15. MASTER SITUATION BANK
 * ============================================================
 */

export const FLIESI_SITUATIONS: FliesiSituation[] = [

  ...HOME_SITUATIONS,

  ...SHOPPING_SITUATIONS,

  ...TRANSPORT_SITUATIONS,

  ...WORK_SITUATIONS,

  ...HOUSING_SITUATIONS,

  ...ADMINISTRATION_SITUATIONS,

  ...SOCIAL_SITUATIONS,

  ...PROBLEM_SOLVING_SITUATIONS,

  ...NARRATION_SITUATIONS,

  ...OPINION_SITUATIONS,

  ...SERVICE_SITUATIONS,

  ...TRAVEL_SITUATIONS,

  ...TECHNOLOGY_SITUATIONS,

  ...MICRO_SITUATIONS
];


/* ============================================================
 * SITUATION SELECTION CONTEXT
 * ============================================================
 */

export interface FliesiSituationSelectionContext {

  level: FliesiLevel;

  preferredCategory?: FliesiSituationCategory;

  preferredInteraction?: FliesiInteractionType;

  preferredSocialContext?: FliesiSocialContext;

  preferredRegister?: FliesiRegister;

  currentTopic?: string;

  learnerInterests?: string[];

  learnerWeaknesses?: string[];

  recentSituations?: string[];

  voiceMode?: boolean;

  roleplayMode?: boolean;

  freeConversationMode?: boolean;
}


/* ============================================================
 * SELECTION RULES
 * ============================================================
 */

export const SITUATION_SELECTION_RULES = [

  {
    priority: 1,

    criterion: "learner communication need",

    description:
      "Prefer situations that give the learner a genuine reason to communicate."
  },

  {
    priority: 2,

    criterion: "learner weakness",

    description:
      "Choose situations that naturally trigger language the learner needs to improve."
  },

  {
    priority: 3,

    criterion: "real-life usefulness",

    description:
      "Prefer situations likely to occur in the learner's everyday life."
  },

  {
    priority: 4,

    criterion: "variation",

    description:
      "Avoid repeatedly using the same situation unless recycling is pedagogically useful."
  },

  {
    priority: 5,

    criterion: "modality compatibility",

    description:
      "Choose situations that work naturally with the selected text, audio or voice modality."
  },

  {
    priority: 6,

    criterion: "level appropriateness",

    description:
      "Keep the communicative challenge appropriate while allowing language slightly above the learner's current comfort zone."
  },

  {
    priority: 7,

    criterion: "personal relevance",

    description:
      "Prefer situations connected to the learner's real environment, interests and recurring needs."
  }
];


/* ============================================================
 * SITUATION VARIATION
 *
 * One situation should be able to generate many
 * different conversations.
 * ============================================================
 */

export const SITUATION_VARIATION_DIMENSIONS = [

  "location",

  "time",

  "social relationship",

  "urgency",

  "speaker intention",

  "emotional state",

  "level of formality",

  "problem severity",

  "available options",

  "unexpected complication",

  "learner opinion",

  "previous experience",

  "future consequence"
];


/* ============================================================
 * CONVERSATION GENERATION RULES
 * ============================================================
 */

export const FLIESI_SITUATION_RULES = {

  rules: [

    "A situation is a context, not a script.",

    "Never force the learner through a predetermined dialogue when natural conversation is possible.",

    "The same situation can be reused with different seeds, patterns and vocabulary.",

    "Change the details of a situation when it is recycled.",

    "Prefer genuine communicative goals over artificial grammar prompts.",

    "Use complications to make spoken practice unpredictable.",

    "Do not introduce complications merely to make a situation difficult.",

    "Allow the learner's response to determine the next conversational turn.",

    "Use the learner's actual response as the source of follow-up questions.",

    "For voice sessions, prefer situations that require spontaneous reaction.",

    "For advanced learners, gradually increase ambiguity, negotiation and unexpected developments.",

    "For beginners, keep the communicative goal simple even when the context is realistic.",

    "A situation should be reusable across multiple proficiency levels.",

    "The same situation may appear in casual, neutral or formal register.",

    "Do not confuse topic with situation: 'food' is a topic, while 'ordering food at a restaurant' is a situation.",

    "Do not confuse grammar with situation: 'Perfekt' is a language target, while 'telling a friend what happened yesterday' is a situation.",

    "FLIESI should prioritise situations that naturally trigger the target language rather than inserting the target artificially."
  ]
};


/* ============================================================
 * HELPERS
 * ============================================================
 */

export const getSituationById = (
  id: string
): FliesiSituation | undefined =>
  FLIESI_SITUATIONS.find(
    (situation) => situation.id === id
  );


export const getSituationsByCategory = (
  category: FliesiSituationCategory
): FliesiSituation[] =>
  FLIESI_SITUATIONS.filter(
    (situation) => situation.category === category
  );


export const getSituationsByLevel = (
  level: FliesiLevel
): FliesiSituation[] =>
  FLIESI_SITUATIONS.filter(
    (situation) => situation.levels.includes(level)
  );


export const getVoiceSuitableSituations =
  (): FliesiSituation[] =>
    FLIESI_SITUATIONS.filter(
      (situation) => situation.voiceSuitable
    );


export const getRoleplaySituations =
  (): FliesiSituation[] =>
    FLIESI_SITUATIONS.filter(
      (situation) => situation.roleplaySuitable
    );


export const getFreeConversationSituations =
  (): FliesiSituation[] =>
    FLIESI_SITUATIONS.filter(
      (situation) => situation.freeConversationSuitable
    );


export const getSituationsByInteractionType = (
  interactionType: FliesiInteractionType
): FliesiSituation[] =>
  FLIESI_SITUATIONS.filter(
    (situation) =>
      situation.interactionType === interactionType
  );