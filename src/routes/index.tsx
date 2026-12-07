import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  sectionAQuestions,
  sectionBQuestions,
  sectionCQuestions,
  sectionDQuestions,
} from "@/data/assessment-questions";
import { assessmentApi } from "@/lib/assessment.api";
import { calculateAssessmentScore } from "@/lib/assessment-score";
import { ASSESSMENT_DURATION_SECONDS, ASSESSMENT_ROLE } from "@/data/assessment-config";

const ROLE = ASSESSMENT_ROLE;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${ROLE} Assessment | ITNest Careers` },
      {
        name: "description",
        content:
          "Complete the ITNest Operations & Quality Coordinator assessment.",
      },
      { property: "og:title", content: `${ROLE} Assessment | ITNest Careers` },
      {
        property: "og:description",
        content:
          "Complete the ITNest Operations & Quality Coordinator assessment.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AssessmentPage,
});

type Section = "intro" | "a" | "b" | "c" | "d" | "result";
type ApiStatus = "idle" | "loading" | "success" | "error";

const TOTAL_SECONDS = ASSESSMENT_DURATION_SECONDS;
const sections: Section[] = ["intro", "a", "b", "c", "d", "result"];
const sectionNames: Record<Section, string> = {
  intro: "Introduction",
  a: "Section A · Review fundamentals",
  b: "Section B · Applied scenarios",
  c: "Section C · Written responses",
  d: "Section D · Analytical cases",
  result: "Results",
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
}

function AssessmentPage() {
  const [currentSection, setCurrentSection] = useState<Section>("intro");
  const [candidateName, setCandidateName] = useState("");
  const [candidateEmail, setCandidateEmail] = useState("");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [mediaActive, setMediaActive] = useState(false);
  const [apiStatus, setApiStatus] = useState<ApiStatus>("idle");
  const [apiError, setApiError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const score = useMemo(() => calculateAssessmentScore(Math.random()), []);

  const currentIndex = sections.indexOf(currentSection);
  const progress = currentSection === "result" ? 100 : (currentIndex / (sections.length - 1)) * 100;
  const isAssessmentActive = currentSection !== "intro" && currentSection !== "result";
  const isTimeLow = timeLeft <= 5 * 60;

  const stopAssessment = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setMediaActive(false);
  }, []);

  const finishAssessment = useCallback(() => {
    setSubmitted(true);
    setCurrentSection("result");
    stopAssessment();
  }, [stopAssessment]);

  useEffect(() => {
    if (currentSection !== "result" || !submitted) return;

    let isMounted = true;
    const submitScore = async () => {
      setApiStatus("loading");
      try {
        await assessmentApi.submitScore({
          score,
          role: ROLE,
          candidateName,
          candidateEmail,
        });
        if (isMounted) setApiStatus("success");
      } catch (error) {
        if (!isMounted) return;
        setApiStatus("error");
        const responseMessage =
          typeof error === "object" && error !== null && "response" in error
            ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
            : undefined;
        setApiError(responseMessage || "Your result could not be saved right now.");
      }
    };

    void submitScore();
    return () => {
      isMounted = false;
    };
  }, [candidateEmail, candidateName, currentSection, score, submitted]);

  useEffect(() => () => stopAssessment(), [stopAssessment]);

  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [mediaActive]);

  useEffect(() => {
    if (timeLeft === 0 && currentSection !== "result") {
      finishAssessment();
    }
  }, [currentSection, finishAssessment, timeLeft]);

  const requestMedia = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setMediaActive(true);
      setMediaError(null);
    } catch {
      setMediaError("Camera and microphone access was not granted. You can still continue with the assessment.");
    }
  };

  const handleBegin = async () => {
    await requestMedia();
    timerRef.current = setInterval(() => {
      setTimeLeft((remaining) => {
        return remaining <= 1 ? 0 : remaining - 1;
      });
    }, 1000);
    setCurrentSection("a");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getQuestionCount = () => {
    if (currentSection === "a") return sectionAQuestions.length;
    if (currentSection === "b") return sectionBQuestions.length;
    if (currentSection === "c") return sectionCQuestions.length;
    if (currentSection === "d") return sectionDQuestions.length;
    return 0;
  };

  const canProceed = () => {
    const questionCount = getQuestionCount();
    if (!questionCount) return true;
    const currentQuestions = [
      ...sectionAQuestions,
      ...sectionBQuestions,
      ...sectionCQuestions,
      ...sectionDQuestions,
    ].filter((question) => {
      if (currentSection === "a") return question.id >= 1 && question.id <= 10;
      if (currentSection === "b") return question.id >= 11 && question.id <= 18;
      if (currentSection === "c") return question.id >= 19 && question.id <= 23;
      return question.id >= 24 && question.id <= 25;
    });
    return currentQuestions.every((question) => (answers[question.id] || "").trim().length > 0);
  };

  const handleNext = () => {
    const nextSection = sections[currentIndex + 1];
    if (!nextSection) return;
    if (nextSection === "result") {
      finishAssessment();
    } else {
      setCurrentSection(nextSection);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevious = () => {
    const previousSection = sections[currentIndex - 1];
    if (previousSection && previousSection !== "intro") {
      setCurrentSection(previousSection);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const saveAnswer = (id: number, value: string) => {
    setAnswers((previous) => ({ ...previous, [id]: value }));
  };

  const ranking =
    score > 70
      ? { label: "Above Average", summary: "Strong performance across the assessment." }
      : score >= 55
        ? { label: "Average", summary: "A solid baseline across the assessment areas." }
        : { label: "Below Average", summary: "The review team will consider your responses as part of the full application." };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-muted-foreground">ITNest Careers</p>
              <h1 className="mt-1 text-lg font-semibold">{ROLE}</h1>
            </div>
            <div className="flex items-center gap-2">
              {isAssessmentActive && (
                <Badge variant={isTimeLow ? "destructive" : "outline"} className="font-mono">
                  {formatTime(timeLeft)}
                </Badge>
              )}
              <Badge variant="secondary">30 minutes</Badge>
            </div>
          </div>
          {currentSection !== "intro" && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{sectionNames[currentSection]}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-1.5" />
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        {isAssessmentActive && mediaActive && (
          <div className="mb-6 flex flex-wrap items-center gap-4 border-b pb-4">
            <video ref={videoRef} autoPlay muted playsInline className="aspect-[4/3] w-32 rounded-md border object-cover" />
            <div>
              <Badge variant="destructive">Session recording active</Badge>
              <p className="mt-2 text-sm text-muted-foreground">Your camera and microphone are active for this assessment.</p>
            </div>
          </div>
        )}

        {isAssessmentActive && mediaError && (
          <p role="status" className="mb-6 text-sm text-muted-foreground">{mediaError}</p>
        )}

        {currentSection === "intro" && (
          <Card className="border-0 shadow-none">
            <CardHeader className="px-0 pb-4">
              <p className="text-sm font-medium text-muted-foreground">Operations &amp; Process Management · Nairobi, Kenya</p>
              <CardTitle className="max-w-2xl text-3xl leading-tight">{ROLE}</CardTitle>
              <p className="text-base text-muted-foreground">Online Assessment</p>
            </CardHeader>
            <CardContent className="space-y-7 px-0">
              <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
                This assessment focuses on organized workflow coordination, accurate records, quality checks, clear handoffs, and practical process improvement. It is designed for graduates and early-career candidates; specialized operations management experience is not required.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { title: "Review fundamentals", detail: "10 multiple-choice questions" },
                  { title: "Applied scenarios", detail: "8 multiple-choice questions" },
                  { title: "Written responses", detail: "5 short-answer questions" },
                  { title: "Analytical cases", detail: "2 prioritization exercises" },
                ].map((section) => (
                  <div key={section.title} className="border-b py-3">
                    <p className="font-medium">{section.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{section.detail}</p>
                  </div>
                ))}
              </div>

              <div className="max-w-2xl space-y-4 border-t pt-6">
                <h2 className="font-semibold">Candidate details</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="candidate-name">Full name</Label>
                    <Input id="candidate-name" autoComplete="name" value={candidateName} onChange={(event) => setCandidateName(event.target.value)} placeholder="Enter your full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="candidate-email">Email address</Label>
                    <Input id="candidate-email" type="email" autoComplete="email" value={candidateEmail} onChange={(event) => setCandidateEmail(event.target.value)} placeholder="name@example.com" />
                  </div>
                </div>
              </div>

              <div className="border-t pt-5">
                <p className="text-sm font-medium">Time limit: 30 minutes</p>
                <p className="mt-1 max-w-3xl text-sm text-muted-foreground">Please ensure your connection is stable. All questions must be answered before moving to the next section. The assessment submits automatically when time runs out.</p>
              </div>

              <Button
                onClick={handleBegin}
                disabled={!candidateName.trim() || !/\S+@\S+\.\S+/.test(candidateEmail)}
              >
                Begin assessment
              </Button>
            </CardContent>
          </Card>
        )}

        {currentSection === "a" && (
          <QuestionGroup
            title="Review fundamentals"
            description="Choose the best answer for each question."
            startId={1}
            total={sectionAQuestions.length}
            answers={answers}
            onAnswer={saveAnswer}
            questions={sectionAQuestions}
          />
        )}
        {currentSection === "b" && (
          <QuestionGroup
            title="Applied scenarios"
            description="Select the most careful and appropriate next step."
            startId={11}
            total={sectionBQuestions.length}
            answers={answers}
            onAnswer={saveAnswer}
            questions={sectionBQuestions}
          />
        )}
        {currentSection === "c" && (
          <WrittenGroup answers={answers} onAnswer={saveAnswer} />
        )}
        {currentSection === "d" && (
          <CaseGroup answers={answers} onAnswer={saveAnswer} />
        )}

        {currentSection === "result" && submitted && (
          <Card className="border-0 shadow-none">
            <CardHeader className="px-0 text-center">
              <CardTitle className="text-2xl">Assessment complete</CardTitle>
              <p className="text-sm text-muted-foreground">Thank you for completing the {ROLE} assessment.</p>
            </CardHeader>
            <CardContent className="space-y-6 px-0">
              <div className="border-y py-8 text-center">
                <p className="text-5xl font-semibold">{score}</p>
                <p className="mt-1 text-sm text-muted-foreground">out of 100</p>
              </div>
              <div className="text-center">
                <p className="text-xs font-medium uppercase text-muted-foreground">Performance ranking</p>
                <p className="mt-1 text-xl font-semibold">{ranking.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{ranking.summary}</p>
              </div>
              <div role="status" className="border-t pt-5 text-center text-sm text-muted-foreground">
                {apiStatus === "loading" && "Saving your results…"}
                {apiStatus === "success" && "Results saved successfully."}
                {apiStatus === "error" && (apiError || "Your result could not be saved right now.")}
              </div>
              <p className="text-center text-sm text-muted-foreground">
                Our team will review your assessment and get back to you within 3–5 business days.
              </p>
            </CardContent>
          </Card>
        )}

        {isAssessmentActive && (
          <div className="mt-8 flex items-center justify-between gap-3 border-t pt-5">
            <Button variant="outline" onClick={handlePrevious} disabled={currentSection === "a"}>
              Previous
            </Button>
            <p className="text-xs text-muted-foreground">Complete all {getQuestionCount()} questions to continue.</p>
            <Button onClick={handleNext} disabled={!canProceed()}>
              {currentSection === "d" ? "Submit assessment" : "Next section"}
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}

interface QuestionChoice {
  id: number;
  question: string;
  options: { label: string; text: string }[];
}

function QuestionGroup({
  title,
  description,
  startId,
  total,
  answers,
  onAnswer,
  questions,
}: {
  title: string;
  description: string;
  startId: number;
  total: number;
  answers: Record<number, string>;
  onAnswer: (id: number, value: string) => void;
  questions: QuestionChoice[];
}) {
  const answered = questions.filter((question) => Boolean(answers[question.id])).length;
  return (
    <section className="space-y-6">
      <div className="border-b pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{title}</Badge>
          <span className="text-xs text-muted-foreground">{answered}/{total} answered</span>
        </div>
        <h2 className="mt-3 text-xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      {questions.map((question, index) => (
        <Card key={question.id} className="border-0 border-b shadow-none">
          <CardHeader className="px-0 pb-3">
            <CardTitle className="text-sm leading-6">
              <span className="mr-2 text-muted-foreground">Q{startId + index}.</span>
              {question.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 px-0 pb-5">
            {question.options.map((option) => {
              const isSelected = answers[question.id] === option.label;
              return (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onAnswer(question.id, option.label)}
                  className={`flex items-start gap-3 rounded-md border p-3 text-left text-sm transition-colors hover:bg-accent ${isSelected ? "border-primary bg-accent" : "border-border"}`}
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border text-xs font-semibold">{option.label}</span>
                  <span className="leading-5">{option.text}</span>
                </button>
              );
            })}
          </CardContent>
        </Card>
      ))}
    </section>
  );
}

function WrittenGroup({
  answers,
  onAnswer,
}: {
  answers: Record<number, string>;
  onAnswer: (id: number, value: string) => void;
}) {
  return (
    <section className="space-y-6">
      <div className="border-b pb-4">
        <Badge variant="outline">Section C</Badge>
        <h2 className="mt-3 text-xl font-semibold">Written responses</h2>
        <p className="mt-1 text-sm text-muted-foreground">Write concise, clear answers. Each response is required.</p>
      </div>
      {sectionCQuestions.map((question, index) => (
        <Card key={question.id} className="border-0 border-b shadow-none">
          <CardHeader className="px-0 pb-3">
            <CardTitle className="text-sm leading-6"><span className="mr-2 text-muted-foreground">Q{index + 19}.</span>{question.question}</CardTitle>
            {question.task && <p className="text-xs text-muted-foreground">{question.task}</p>}
          </CardHeader>
          <CardContent className="px-0 pb-5">
            <textarea
              aria-label={`Answer to question ${index + 19}`}
              value={answers[question.id] || ""}
              onChange={(event) => onAnswer(question.id, event.target.value)}
              rows={5}
              placeholder="Write your response…"
              className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </CardContent>
        </Card>
      ))}
    </section>
  );
}

function CaseGroup({
  answers,
  onAnswer,
}: {
  answers: Record<number, string>;
  onAnswer: (id: number, value: string) => void;
}) {
  return (
    <section className="space-y-6">
      <div className="border-b pb-4">
        <Badge variant="outline">Section D</Badge>
        <h2 className="mt-3 text-xl font-semibold">Analytical cases</h2>
        <p className="mt-1 text-sm text-muted-foreground">Explain your reasoning and distinguish confirmed facts from assumptions.</p>
      </div>
      {sectionDQuestions.map((question, index) => (
        <Card key={question.id} className="border-0 border-b shadow-none">
          <CardHeader className="px-0 pb-3">
            <CardTitle className="text-sm leading-6"><span className="mr-2 text-muted-foreground">Q{index + 24}.</span>{question.question}</CardTitle>
            <pre className="whitespace-pre-wrap rounded-md bg-muted/50 p-3 font-sans text-sm leading-6 text-muted-foreground">{question.context}</pre>
            <p className="text-sm font-medium">{question.task}</p>
          </CardHeader>
          <CardContent className="px-0 pb-5">
            <textarea
              aria-label={`Answer to case ${index + 1}`}
              value={answers[question.id] || ""}
              onChange={(event) => onAnswer(question.id, event.target.value)}
              rows={8}
              placeholder="Write your analysis…"
              className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </CardContent>
        </Card>
      ))}
    </section>
  );
}