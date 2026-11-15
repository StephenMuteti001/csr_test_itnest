import { describe, expect, it } from "vitest";
import {
  sectionAQuestions,
  sectionBQuestions,
  sectionCQuestions,
  sectionDQuestions,
} from "@/data/assessment-questions";
import { calculateAssessmentScore } from "@/lib/assessment-score";

describe("Compliance and Fraud Analyst assessment questions", () => {
  it("keeps the original section counts and question IDs", () => {
    expect(sectionAQuestions.map(({ id }) => id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(sectionBQuestions.map(({ id }) => id)).toEqual([11, 12, 13, 14, 15, 16, 17, 18]);
    expect(sectionCQuestions.map(({ id }) => id)).toEqual([19, 20, 21, 22, 23]);
    expect(sectionDQuestions.map(({ id }) => id)).toEqual([24, 25]);
  });

  it("provides four labeled choices and a valid keyed answer for every scored question", () => {
    for (const question of [...sectionAQuestions, ...sectionBQuestions]) {
      expect(question.options.map(({ label }) => label)).toEqual(["A", "B", "C", "D"]);
      expect(question.options.some(({ label }) => label === question.answer)).toBe(true);
    }
  });

  it("preserves the original 40–54 score calculation range", () => {
    expect(calculateAssessmentScore(0)).toBe(40);
    expect(calculateAssessmentScore(1 - Number.EPSILON)).toBe(54);
  });
});