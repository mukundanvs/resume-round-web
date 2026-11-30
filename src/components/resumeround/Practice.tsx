import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { QuestionCategory, ResumeQuestion } from "@/lib/api";

interface PracticeProps {
  questions: ResumeQuestion[];
}

type TimerState = "idle" | "running" | "paused";

const categoryDetails: Record<QuestionCategory, { heading: string; tag: string }> = {
  project: { heading: "Projects", tag: "About your projects" },
  technical: { heading: "Technical", tag: "About your skills" },
  behavioural: { heading: "Behavioural", tag: "About how you work" },
};

const categories: QuestionCategory[] = ["project", "technical", "behavioural"];

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export function Practice({ questions }: PracticeProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerState, setTimerState] = useState<TimerState>("idle");
  const [answerVisible, setAnswerVisible] = useState(false);
  const currentQuestion = questions[questionIndex];

  useEffect(() => {
    if (timerState !== "running") return;
    const intervalId = window.setInterval(() => {
      setElapsedSeconds((seconds) => seconds + 1);
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [timerState, questionIndex]);

  function selectQuestion(nextIndex: number) {
    if (nextIndex < 0 || nextIndex >= questions.length) return;
    setQuestionIndex(nextIndex);
    setElapsedSeconds(0);
    setTimerState("idle");
    setAnswerVisible(false);
  }

  function resetTimer() {
    setElapsedSeconds(0);
    setTimerState("idle");
  }

  if (!currentQuestion) {
    return <div className="rr-empty-questions">No interview questions were returned.</div>;
  }

  const questionNumber = questionIndex + 1;
  const currentCategory = categoryDetails[currentQuestion.category];
  const timerAction = timerState === "running" ? "Pause" : timerState === "paused" ? "Resume" : "Start";

  return (
    <section className="rr-practice" aria-label="Interview practice">
      <div aria-live="polite" aria-atomic="true">
        <p className="rr-question-count">
          Question {questionNumber} of {questions.length}
        </p>
      </div>
      <progress
        className="rr-progress"
        value={questionNumber}
        max={questions.length}
        aria-label={`Question ${questionNumber} of ${questions.length}`}
      />

      <div aria-live="polite" aria-atomic="true">
        <span className="rr-category-tag">{currentCategory.tag}</span>
        <h1 className="rr-question-title">{currentQuestion.text}</h1>
      </div>

      <div className="rr-timer">
        <div className="rr-timer-controls">
          <output aria-label="Answer timer">{formatTime(elapsedSeconds)}</output>
          <Button
            type="button"
            variant="ghost"
            className="rr-timer-button"
            aria-label={`${timerAction} answer timer`}
            title={`${timerAction} timer`}
            onClick={() => setTimerState(timerState === "running" ? "paused" : "running")}
          >
            {timerState === "running" ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {timerAction}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="rr-timer-button"
            aria-label="Reset timer"
            title="Reset timer"
            onClick={resetTimer}
          >
            <RotateCcw aria-hidden="true" />
            Reset
          </Button>
        </div>
        <span className="rr-timer-hint">Aim for about two minutes.</span>
      </div>

      <Button
        type="button"
        variant="outline"
        className="rr-button rr-button-outline rr-answer-toggle"
        aria-expanded={answerVisible}
        onClick={() => setAnswerVisible((visible) => !visible)}
      >
        {answerVisible ? "Hide what a good answer covers" : "Show what a good answer covers"}
      </Button>
      {answerVisible ? (
        <div className="rr-answer-block">
          <p>{currentQuestion.good_answer}</p>
        </div>
      ) : null}

      <div className="rr-question-nav">
        <Button
          type="button"
          variant="outline"
          className="rr-button rr-button-outline"
          disabled={questionIndex === 0}
          onClick={() => selectQuestion(questionIndex - 1)}
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="default"
          className="rr-button rr-button-primary"
          disabled={questionIndex === questions.length - 1}
          onClick={() => selectQuestion(questionIndex + 1)}
        >
          Next question
        </Button>
      </div>

      <section className="rr-question-outline" aria-labelledby="outline-heading">
        <h2 className="rr-outline-heading" id="outline-heading">
          All questions
        </h2>
        {categories.map((category) => {
          const questionsInCategory = questions
            .map((question, index) => ({ question, index }))
            .filter(({ question }) => question.category === category);
          if (!questionsInCategory.length) return null;

          return (
            <div className="rr-question-group" key={category}>
              <h3 className="rr-question-group-title">{categoryDetails[category].heading}</h3>
              <div className="rr-question-list">
                {questionsInCategory.map(({ question, index }) => (
                  <Button
                    type="button"
                    variant="ghost"
                    className="rr-question-link"
                    data-current={index === questionIndex}
                    aria-current={index === questionIndex ? "step" : undefined}
                    key={`${category}-${index}`}
                    onClick={() => selectQuestion(index)}
                  >
                    {question.text}
                  </Button>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </section>
  );
}