"use client";

import { useState } from "react";

type Question = {
  key: string;
  label: string;
  type?: string;
  required?: boolean;
  options?: string[];
};

type Props = {
  title: string;
  questions: Question[];
  onBack?: () => void;
  onComplete: (
    answers: Record<string, string>
  ) => void;
};

export default function SequentialQuestions({
  title,
  questions,
  onBack,
  onComplete,
}: Props) {
  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [editingIndex, setEditingIndex] =
    useState<number | null>(null);

  const [draftValue, setDraftValue] =
    useState("");

  const [showError, setShowError] =
    useState(false);

  const [answers, setAnswers] =
    useState<Record<string, string>>({});

  const currentQuestion =
    questions[currentIndex];

  const handleEnter = (
    e: React.KeyboardEvent<HTMLInputElement>,
    questionIndex: number
  ) => {
    if (e.key !== "Enter") return;

    const question =
      questions[questionIndex];

    const value =
      answers[question.key] || "";

    if (
      question.required !== false &&
      !value.trim()
    ) {
      return;
    }

    if (
      questionIndex === currentIndex &&
      currentIndex <
        questions.length - 1
    ) {
      setCurrentIndex(
        currentIndex + 1
      );
    }
  };

  const allAnswered =
    questions.every((q) => {
      if (q.required === false) {
        return true;
      }

      return answers[q.key]?.trim();
    });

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
        .map((question, index) => (
          <div
            key={question.key}
            style={{
              marginBottom: "30px",
            }}
          >
            <label
              style={{
                display: "block",
                marginBottom: "10px",
                color: "#d4af37",
                fontWeight: 600,
              }}
            >
              {question.label}

              {question.required ===
                false && (
                <span
                  style={{
                    color: "#94a3b8",
                    marginLeft: "8px",
                  }}
                >
                  (Optional)
                </span>
              )}
            </label>

            {answers[question.key] && (
              <div
                style={{
                  background: "#07153d",
                  padding: "14px",
                  borderRadius: "12px",
                  border:
                    "1px solid rgba(255,255,255,0.08)",
                  marginBottom: "10px",
                }}
              >
                <div>
                  {
                    answers[
                      question.key
                    ]
                  }
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEditingIndex(
                      index
                    );

                    setDraftValue(
                      answers[
                        question.key
                      ] || ""
                    );

                    setShowError(
                      false
                    );
                  }}
                  style={{
                    marginTop: "10px",
                    background:
                      "none",
                    border: "none",
                    color:
                      "#38bdf8",
                    cursor:
                      "pointer",
                  }}
                >
                  ✏ Edit
                </button>
              </div>
            )}

            {(index === currentIndex ||
              editingIndex ===
                index) && (
              <>

{question.options ? (
  <select
    value={
      editingIndex === index
        ? draftValue
        : answers[question.key] || ""
    }
onChange={(e) => {
  const value = e.target.value;

  if (editingIndex === index) {
    setDraftValue(value);

    if (showError) {
      setShowError(false);
    }
  } else {
    setAnswers((prev) => ({
      ...prev,
      [question.key]: value,
    }));

    if (
      index === currentIndex &&
      currentIndex < questions.length - 1
    ) {
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 150);
    }
  }
}}    style={{
      width: "100%",
      padding: "14px",
      borderRadius: "12px",
      background: "#020617",
      color: "#fff",
      border:
        "1px solid rgba(255,255,255,0.15)",
    }}
  >
    <option value="">
      Select an option
    </option>

    {question.options.map(
      (option) => (
        <option
          key={option}
          value={option}
        >
          {option}
        </option>
      )
    )}
  </select>
) : (
  <input
    type={
      question.type || "text"
    }
    value={
      editingIndex === index
        ? draftValue
        : answers[question.key] || ""
    }
    onChange={(e) => {
      if (
        editingIndex === index
      ) {
        setDraftValue(
          e.target.value
        );

        if (showError) {
          setShowError(false);
        }
      } else {
        setAnswers((prev) => ({
          ...prev,
          [question.key]:
            e.target.value,
        }));
      }
    }}
    onKeyDown={(e) =>
      editingIndex === null
        ? handleEnter(
            e,
            index
          )
        : undefined
    }
    autoFocus
    style={{
      width: "100%",
      padding: "14px",
      borderRadius: "12px",
      background: "#020617",
      color: "#fff",
      border:
        "1px solid rgba(255,255,255,0.15)",
    }}
  />
)}
                {editingIndex ===
                  index && (
                  <>
                    {showError &&
                      question.required !==
                        false &&
                      !draftValue.trim() && (
                        <div
                          style={{
                            color:
                              "#ef4444",
                            marginTop:
                              "8px",
                            fontSize:
                              "13px",
                          }}
                        >
                          Andy: I'll
                          need this
                          information
                          before we can
                          continue.
                        </div>
                      )}

                    <div
                      style={{
                        display:
                          "flex",
                        gap: "10px",
                        marginTop:
                          "12px",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          const isEmpty =
                            question.required !==
                              false &&
                            !draftValue.trim();

                          if (
                            isEmpty
                          ) {
                            setShowError(
                              true
                            );
                            return;
                          }

                          setAnswers(
                            (
                              prev
                            ) => ({
                              ...prev,
                              [question
                                .key]:
                                draftValue,
                            })
                          );

                          setEditingIndex(
                            null
                          );

                          setShowError(
                            false
                          );
                        }}
                        style={{
                          background:
                            "#d4af37",
                          color:
                            "#000",
                          border:
                            "none",
                          padding:
                            "10px 18px",
                          borderRadius:
                            "8px",
                          fontWeight: 700,
                          cursor:
                            "pointer",
                        }}
                      >
                        ✓ Save
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingIndex(
                            null
                          );

                          setDraftValue(
                            ""
                          );

                          setShowError(
                            false
                          );
                        }}
                        style={{
                          background:
                            "#07153d",
                          color:
                            "#fff",
                          border:
                            "1px solid rgba(255,255,255,0.15)",
                          padding:
                            "10px 18px",
                          borderRadius:
                            "8px",
                          cursor:
                            "pointer",
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        ))}

      {allAnswered && (
        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            marginTop: "40px",
          }}
        >
          <button
            type="button"
            onClick={onBack}
            style={{
              background:
                "#07153d",
              color: "#fff",
              padding:
                "14px 24px",
              borderRadius:
                "12px",
              border:
                "1px solid rgba(255,255,255,0.15)",
              cursor:
                "pointer",
            }}
          >
            ← Back
          </button>

          <button
            type="button"
            onClick={() =>
              onComplete(
                answers
              )
            }
            style={{
              background:
                "#d4af37",
              color: "#000",
              padding:
                "14px 24px",
              borderRadius:
                "12px",
              border: "none",
              fontWeight: 700,
              cursor:
                "pointer",
            }}
          >
            Continue →
          </button>
        </div>
      )}
    </div>
  );
}
