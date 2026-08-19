import { prisma } from "../db/prisma";
import { resolveCurriculum } from "./curriculum-resolver";

// ============================================================
// TYPES
// ============================================================

type RuntimeState = {
  block: string;
  step: string;
  status: "READY" | "WAITING_FOR_RESPONSE" | "COMPLETED";
};

type RuntimeResult = {
  sessionId: string;
  curriculumId: string;
  block: string;
  step: string;
  status: RuntimeState["status"];
  content: unknown;
};

type RuntimePosition = {
  block: string;
  step: string;
};

// ============================================================
// INITIALIZE RUNTIME
// ============================================================

export async function initializeRuntime(
  sessionId: string
): Promise<RuntimeResult> {
  // --------------------------------------------------------
  // Get session
  // --------------------------------------------------------

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id: sessionId,
      },
    });

  if (!session) {
    throw new Error("Learning session not found.");
  }

  // --------------------------------------------------------
  // Resolve curriculum
  // --------------------------------------------------------

  const curriculum = resolveCurriculum(
    session.level ?? "",
    session.day
  );

  // --------------------------------------------------------
  // Already initialized?
  // --------------------------------------------------------

  if (
    session.currentBlock &&
    session.currentStep
  ) {
    const content = getBlockContent(
      curriculum.curriculum,
      session.currentBlock,
      session.currentStep
    );

    return {
      sessionId: session.id,
      curriculumId: session.curriculumId,
      block: session.currentBlock,
      step: session.currentStep,
      status: "WAITING_FOR_RESPONSE",
      content,
    };
  }

  // --------------------------------------------------------
  // Start with welcome
  // --------------------------------------------------------

  const currentBlock = "welcome";
  const currentStep = "message";

  const runtimeState: RuntimeState = {
    block: currentBlock,
    step: currentStep,
    status: "WAITING_FOR_RESPONSE",
  };

  // --------------------------------------------------------
  // Persist runtime position
  // --------------------------------------------------------

  await prisma.learningSession.update({
    where: {
      id: session.id,
    },

    data: {
      currentBlock,
      currentStep,
      runtimeState,
    },
  });

  // --------------------------------------------------------
  // Get current content
  // --------------------------------------------------------

  const content = getBlockContent(
    curriculum.curriculum,
    currentBlock,
    currentStep
  );

  return {
    sessionId: session.id,
    curriculumId: session.curriculumId,
    block: currentBlock,
    step: currentStep,
    status: "WAITING_FOR_RESPONSE",
    content,
  };
}

// ============================================================
// ADVANCE RUNTIME
// ============================================================

export async function advanceRuntime(
  sessionId: string
): Promise<RuntimeResult> {
  // --------------------------------------------------------
  // Get session
  // --------------------------------------------------------

  const session =
    await prisma.learningSession.findUnique({
      where: {
        id: sessionId,
      },
    });

  if (!session) {
    throw new Error("Learning session not found.");
  }

  // --------------------------------------------------------
  // Resolve curriculum
  // --------------------------------------------------------

  const curriculum = resolveCurriculum(
    session.level ?? "",
    session.day
  );

  // --------------------------------------------------------
  // Current position
  // --------------------------------------------------------

  const currentBlock =
    session.currentBlock ?? "welcome";

  const currentStep =
    session.currentStep ?? "message";

  // --------------------------------------------------------
  // Determine next position
  // --------------------------------------------------------

  const next = getNextPosition(
    curriculum.curriculum,
    currentBlock,
    currentStep
  );

  // --------------------------------------------------------
  // Persist new runtime position
  // --------------------------------------------------------

  const runtimeState: RuntimeState = {
    block: next.block,
    step: next.step,
    status: "WAITING_FOR_RESPONSE",
  };

  await prisma.learningSession.update({
    where: {
      id: session.id,
    },

    data: {
      currentBlock: next.block,
      currentStep: next.step,
      runtimeState,
    },
  });

  // --------------------------------------------------------
  // Get next content
  // --------------------------------------------------------

  const content = getBlockContent(
    curriculum.curriculum,
    next.block,
    next.step
  );

  return {
    sessionId: session.id,
    curriculumId: session.curriculumId,
    block: next.block,
    step: next.step,
    status: "WAITING_FOR_RESPONSE",
    content,
  };
}

// ============================================================
// DETERMINE NEXT POSITION
// ============================================================

function getNextPosition(
  _curriculum: unknown,
  currentBlock: string,
  currentStep: string
): RuntimePosition {
  // --------------------------------------------------------
  // Day 1 — Welcome → Diagnostic Introduction
  // --------------------------------------------------------

  if (
    currentBlock === "welcome" &&
    currentStep === "message"
  ) {
    return {
      block: "diagnostic",
      step: "introduction",
    };
  }

  // --------------------------------------------------------
  // No transition defined
  // --------------------------------------------------------

  throw new Error(
    `No runtime transition defined for ${currentBlock}.${currentStep}.`
  );
}

// ============================================================
// GET BLOCK CONTENT
// ============================================================

function getBlockContent(
  curriculum: unknown,
  block: string,
  step: string
): unknown {
  // --------------------------------------------------------
  // Validate curriculum
  // --------------------------------------------------------

  if (
    typeof curriculum !== "object" ||
    curriculum === null
  ) {
    throw new Error(
      "Invalid curriculum structure."
    );
  }

  const data =
    curriculum as Record<string, unknown>;

  // --------------------------------------------------------
  // Get block
  // --------------------------------------------------------

  const blockData = data[block];

  if (
    typeof blockData !== "object" ||
    blockData === null
  ) {
    throw new Error(
      `Curriculum block "${block}" not found.`
    );
  }

  const blockObject =
    blockData as Record<string, unknown>;

  // --------------------------------------------------------
  // Simple message block
  // --------------------------------------------------------

  if (
    step === "message" &&
    "type" in blockObject &&
    "message" in blockObject
  ) {
    return blockObject;
  }

  // --------------------------------------------------------
  // Get requested step
  // --------------------------------------------------------

  if (!(step in blockObject)) {
    throw new Error(
      `Step "${step}" not found in block "${block}".`
    );
  }

  return blockObject[step];
}