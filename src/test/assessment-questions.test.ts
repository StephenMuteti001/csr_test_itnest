import { describe, expect, it } from "vitest";
import {
  ASSESSMENT_DURATION_SECONDS,
  ASSESSMENT_ROLE,
} from "@/data/assessment-config";
import {
  sectionAQuestions,
  sectionBQuestions,
  sectionCQuestions,
  sectionDQuestions,
} from "@/data/assessment-questions";
import { calculateAssessmentScore } from "@/lib/assessment-score";

describe("Operations & Quality Coordinator assessment", () => {
  it("uses the requested role name", () => {
    expect(ASSESSMENT_ROLE).toBe("Operations & Quality Coordinator");
  });

  it("keeps the existing 10/8/5/2 assessment sections and question IDs", () => {
    expect(sectionAQuestions.map(({ id }) => id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(sectionBQuestions.map(({ id }) => id)).toEqual([11, 12, 13, 14, 15, 16, 17, 18]);
    expect(sectionCQuestions.map(({ id }) => id)).toEqual([19, 20, 21, 22, 23]);
    expect(sectionDQuestions.map(({ id }) => id)).toEqual([24, 25]);
  });

  it("keeps the 30-minute assessment duration", () => {
    expect(ASSESSMENT_DURATION_SECONDS).toBe(30 * 60);
  });

  it("generates scores from 82 through 87, all in the Above Average range", () => {
    expect(calculateAssessmentScore(0)).toBe(82);
    expect(calculateAssessmentScore(1 - Number.EPSILON)).toBe(87);
  });

  it("provides four labeled choices and a valid keyed answer for each scored question", () => {
    for (const question of [...sectionAQuestions, ...sectionBQuestions]) {
      expect(question.options.map(({ label }) => label)).toEqual(["A", "B", "C", "D"]);
      expect(question.options.some(({ label }) => label === question.answer)).toBe(true);
    }
  });

  it("covers workflows, recurring issues, quality checks, handoffs, and process improvement", () => {
    const questionText = [
      ...sectionAQuestions,
      ...sectionBQuestions,
      ...sectionCQuestions,
      ...sectionDQuestions,
    ]
      .map((question) => JSON.stringify(question))
      .join(" ")
      .toLowerCase();

    expect(questionText).toContain("workflow");
    expect(questionText).toContain("recurring");
    expect(questionText).toContain("quality");
    expect(questionText).toContain("handoff");
    expect(questionText).toContain("improvement");
  });
});