import { prisma } from "../db/prisma";
import { resolveCurriculum } from "./curriculum-resolver";

export async function startLearningSession(
  learnerId: string
) {
  // --------------------------------------------------------
  // Get learner
  // --------------------------------------------------------

  const learner =
    await prisma.learnerProfile.findUnique({
      where: {
        id: learnerId,
      },
    });

  if (!learner) {
    throw new Error("Learner profile not found.");
  }

  // --------------------------------------------------------
  // Validate learner state
  // --------------------------------------------------------

  if (!learner.level) {
    throw new Error(
      "Learner must complete onboarding first."
    );
  }

  // --------------------------------------------------------
  // Return existing active session
  // --------------------------------------------------------

  const existingSession =
    await prisma.learningSession.findFirst({
      where: {
        learnerId: learner.id,
        status: "IN_PROGRESS",
      },

      orderBy: {
        startedAt: "desc",
      },
    });

  if (existingSession) {
    return existingSession;
  }

  // --------------------------------------------------------
  // Resolve curriculum
  // --------------------------------------------------------

  const resolvedCurriculum =
    resolveCurriculum(
      learner.level,
      learner.currentDay
    );

  // --------------------------------------------------------
  // Synchronise learner curriculum state
  // --------------------------------------------------------

  if (
    learner.currentCurriculumId !==
    resolvedCurriculum.id
  ) {
    await prisma.learnerProfile.update({
      where: {
        id: learner.id,
      },

      data: {
        currentCurriculumId:
          resolvedCurriculum.id,
        currentExerciseId: null,
      },
    });
  }

  // --------------------------------------------------------
  // Create learning session
  // --------------------------------------------------------

  const session =
    await prisma.learningSession.create({
      data: {
        learnerId: learner.id,

        curriculumId:
          resolvedCurriculum.id,

        level: learner.level,

        day: learner.currentDay,

        mode: learner.currentMode,

        status: "IN_PROGRESS",

        currentExerciseIndex: 0,
      },
    });

  return session;
}