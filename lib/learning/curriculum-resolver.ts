import b2Day01 from "../../data/curriculum/progression/week-01/day-01";

export type ResolvedCurriculum = {
  id: string;
  level: string;
  day: number;
  curriculum: unknown;
};

export function resolveCurriculum(
  level: string,
  day: number
): ResolvedCurriculum {
  const normalizedLevel = level.trim().toUpperCase();

  if (normalizedLevel === "B2" && day === 1) {
    return {
      id: "b2-day-01",
      level: "B2",
      day: 1,
      curriculum: b2Day01,
    };
  }

  throw new Error(
    `No curriculum found for ${normalizedLevel} Day ${day}.`
  );
}