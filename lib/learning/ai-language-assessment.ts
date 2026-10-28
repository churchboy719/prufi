
import OpenAI from "openai";

import type {
  Exercise,
  LearnerResponse,
  ExerciseResult,
  PerformanceLevel,
} from "./exercise-types";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

type AIOutcome =
  | "ASSESSABLE"
  | "NEEDS_CLARIFICATION";

type AILanguageAssessment = {
  outcome: AIOutcome;
  score: number;
  relevant: boolean;
  strengths: string[];
  corrections: string[];
  feedback: string;
  correctedVersion?: string;
};

type AssessOpenTextInput = {
  exercise: Exercise;
  response: LearnerResponse;
};

export async function assessOpenTextWithAI({
  exercise,
  response,
}: AssessOpenTextInput): Promise<ExerciseResult> {
  if (response.type !== "text") {
    throw new Error(
      "AI text assessment requires a text response."
    );
  }

  const answer =
    typeof response.value === "string"
      ? response.value.trim()
      : "";

  if (!answer) {
    return {
      exerciseId: exercise.id,
      responseType: response.type,
      completed: false,
      evidence: [],
      feedback: "Bitte gib eine Antwort ein.",
      nextAction: "retry",
    };
  }

  if (!process.env.OPENAI_API_KEY) {
    throw new Error(
      "OPENAI_API_KEY is not configured."
    );
  }

  const prompt = {
    exercise: {
      id: exercise.id,
      type: exercise.type,
      title: exercise.title,
      instruction: exercise.instruction,
      content: exercise.content,
      assessment: exercise.assessment,
    },
    learnerAnswer: answer,
    rules: [
      "Evaluate the learner's German, not their identity or background.",
      "Judge whether the answer addresses the actual task.",
      "Do not treat understandable German with grammatical errors as irrelevant.",
      "Distinguish grammar, vocabulary, word order, spelling and task relevance.",
      "Accept valid alternative answers.",
      "Do not invent errors or require one exact wording when alternatives are valid.",
      "For a relevant answer, provide constructive feedback in German.",
      "For an unrelated answer, ask the learner to try again without assigning a language score.",
      "Use a score from 0 to 1 only for assessable answers.",
      "Be proportionate to the learner's level and the exercise instructions.",
    ],
  };

  const completion =
    await client.chat.completions.create({
      model:
        process.env.OPENAI_MODEL ??
        "gpt-4.1-mini",
      temperature: 0.1,
      response_format: {
        type: "json_object",
      },
      messages: [
        {
          role: "system",
          content: `
You are PRÜFI, an expert German language assessor.

Return one valid JSON object with these fields:
{
  "outcome": "ASSESSABLE" | "NEEDS_CLARIFICATION",
  "score": number,
  "relevant": boolean,
  "strengths": string[],
  "corrections": string[],
  "feedback": string,
  "correctedVersion": string
}

Use NEEDS_CLARIFICATION when the answer does not address
the task or cannot reasonably be assessed.

A relevant answer with mistakes must normally be ASSESSABLE.
Do not confuse grammatical correctness with task relevance.
Do not claim that an answer is perfect when it contains errors.
          `.trim(),
        },
        {
          role: "user",
          content: JSON.stringify(prompt),
        },
      ],
    });

  const raw =
    completion.choices[0]?.message.content;

  if (!raw) {
    throw new Error(
      "The AI assessor returned an empty response."
    );
  }

  const result =
    JSON.parse(raw) as AILanguageAssessment;

  if (
    result.outcome !== "ASSESSABLE" &&
    result.outcome !== "NEEDS_CLARIFICATION"
  ) {
    throw new Error(
      "The AI assessor returned an invalid outcome."
    );
  }

  if (
    typeof result.relevant !== "boolean" ||
    typeof result.score !== "number" ||
    !Number.isFinite(result.score) ||
    !Array.isArray(result.strengths) ||
    !Array.isArray(result.corrections) ||
    typeof result.feedback !== "string"
  ) {
    throw new Error(
      "The AI assessor returned an invalid assessment."
    );
  }

  const needsClarification =
    result.outcome === "NEEDS_CLARIFICATION" ||
    !result.relevant;

  if (needsClarification) {
    return {
      exerciseId: exercise.id,
      responseType: response.type,
      completed: false,
      evidence: [],
      feedback:
        result.feedback ||
        "Bitte versuche es noch einmal und beantworte die Aufgabe direkt.",
      nextAction: "retry",
    };
  }

  const score = Math.max(
    0,
    Math.min(1, result.score)
  );

  const performance: PerformanceLevel =
    score >= 0.8
      ? "strong"
      : score >= 0.5
        ? "developing"
        : "weak";

  const signals =
    exercise.assessment?.signals ?? [];

  const feedback = [
    result.feedback,
    ...result.strengths.map(
      (item) => `Stärke: ${item}`
    ),
    ...result.corrections.map(
      (item) => `Verbesserung: ${item}`
    ),
    ...(result.correctedVersion
      ? [
          `Verbesserte Version: ${result.correctedVersion}`,
        ]
      : []),
  ];

  return {
    exerciseId: exercise.id,
    responseType: response.type,
    completed: true,
    score,
    evidence: signals.map((signal) => ({
      signal,
      performance,
      confidence: 0.7,
      note: "AI-assisted German language assessment.",
    })),
    feedback: feedback.join("\n"),
    nextAction: "continue",
  };
}
