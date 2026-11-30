"use client";

import { useState } from "react";

type ChoiceQuestion = {
  key: string;
  question: string;
  options: string[];
};

type Props = {
  title: string;
  questions: ChoiceQuestion[];
  backRoute?: string;
  onBack?: () => void;
  onComplete: (
    answers: Record<string, string>
  ) => void;
};

export default function SequentialChoices({
  title,
  questions,
  onComplete,
  onBack,
}: Props) {
  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [answers, setAnswers] =
    useState<Record<string, string>>({});

  const selectOption = (
    key: string,
    value: string
  ) => {
    const updatedAnswers = {
      ...answers,
      [key]: value,
    };

    setAnswers(updatedAnswers);

    if (
      currentIndex <
      questions.length - 1
    ) {
      setCurrentIndex(
        currentIndex + 1
      );
    }
  };

  const allAnswered =
    questions.every(
      (q) => answers[q.key]
    );

  return (
    <div>
      <h2
        style={{
          color: "#38bdf8",
          marginBottom: "30px",
        }}
      >
        {title}
      </h2>

      {questions
        .slice(0, currentIndex + 1)
        .map((question) => (
          <div
            key={question.key}
            style={{
              marginBottom: "40px",
            }}
          >
            <h3
              style={{
                color: "#d4af37",
                marginBottom: "15px",
              }}
            >
              {question.question}
            </h3>

            {question.options.map(
              (option) => (
                <div
                  key={option}
                  onClick={() =>
                    selectOption(
                      question.key,
                      option
                    )
                  }
                  style={{
                    padding: "18px",
                    marginBottom: "10px",
                    background:
                      answers[
                        question.key
                      ] === option
                        ? "rgba(37,99,235,0.25)"
                        : "#07153d",
                    borderRadius: "14px",
                    border:
                      answers[
                        question.key
                      ] === option
                        ? "2px solid #38bdf8"
                        : "1px solid rgba(255,255,255,0.10)",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent:
                      "space-between",
                  }}
                >
                  <span>{option}</span>

                  <span>
                    {answers[
                      question.key
                    ] === option
                      ? "✓"
                      : "○"}
                  </span>
                </div>
              )
            )}
          </div>
        ))}

      {allAnswered && (
        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            marginTop: "30px",
          }}
        >
          <button
            type="button"
            onClick={onBack}
            style={{
              background: "#07153d",
              color: "#fff",
              padding: "14px 24px",
              borderRadius: "12px",
              border:
                "1px solid rgba(255,255,255,0.15)",
              cursor: "pointer",
            }}
          >
            ← Back
          </button>

          <button
            type="button"
            onClick={() =>
              onComplete(answers)
            }
            style={{
              background: "#d4af37",
              color: "#000",
              padding: "14px 24px",
              borderRadius: "12px",
              border: "none",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Continue →
          </button>
        </div>
      )}
    </div>
  );
}
