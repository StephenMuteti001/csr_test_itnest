export function calculateAssessmentScore(randomValue: number) {
  return Math.floor(randomValue * (54 - 40 + 1)) + 40;
}