"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type QuizQuestion = {
  id: string;
  type: "choice" | "fill" | "open";
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
};

type QuizData = {
  chapter: string;
  questions: QuizQuestion[];
};

type Chapter = {
  slug: string;
  title: string;
  icon: string;
  concepts: { title: string; brief: string }[];
};

export default function QuizClient({
  chapter,
  quizData,
}: {
  chapter: Chapter;
  quizData: QuizData;
}) {
  const router = useRouter();
  const questions = quizData.questions;

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const q = questions[currentQ];

  const handleAnswer = (answer: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: answer }));
  };

  const handleSubmit = () => {
    let correct = 0;
    questions.forEach((q) => {
      if ((answers[q.id] || "").trim().toLowerCase() === q.answer.trim().toLowerCase()) {
        correct++;
      }
    });
    setScore(correct);
    setShowResult(true);

    const stored = JSON.parse(localStorage.getItem("exam-cram-progress") || "{}");
    stored[chapter.slug] = {
      done: correct,
      total: questions.length,
      date: new Date().toISOString(),
    };
    localStorage.setItem("exam-cram-progress", JSON.stringify(stored));
  };

  if (showResult) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
          <div className="text-5xl mb-4">{pct >= 80 ? "🎉" : pct >= 60 ? "📚" : "💪"}</div>
          <h2 className="text-2xl font-bold mb-2">
            {score}/{questions.length}
          </h2>
          <p className="text-gray-500 mb-6">
            {pct >= 80
              ? "掌握得很好！"
              : pct >= 60
                ? "继续加油，薄弱点去对话里深挖"
                : "别灰心，回对话窗口我陪你过一遍"}
          </p>

          <div className="space-y-3 mb-6">
            {questions.map((q, i) => {
              const userAns = (answers[q.id] || "").trim().toLowerCase();
              const correctAns = q.answer.trim().toLowerCase();
              const isCorrect = userAns === correctAns;
              return (
                <div
                  key={q.id}
                  className={`text-left p-3 rounded-lg text-sm ${isCorrect ? "bg-green-50" : "bg-red-50"}`}
                >
                  <p className="font-medium">
                    {i + 1}. {q.question}
                  </p>
                  <p className="text-green-700 mt-1">正确答案: {q.answer}</p>
                  {!isCorrect && (
                    <p className="text-red-500 mt-0.5">
                      你的回答: {answers[q.id] || "未作答"}
                    </p>
                  )}
                  <p className="text-gray-400 text-xs mt-1">{q.explanation}</p>
                </div>
              );
            })}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => router.push(`/${chapter.slug}`)}
              className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 text-sm font-medium"
            >
              返回学习
            </button>
            <button
              onClick={() => {
                setShowResult(false);
                setCurrentQ(0);
                setAnswers({});
                setScore(0);
              }}
              className="flex-1 py-2.5 px-4 rounded-xl bg-blue-500 text-white text-sm font-medium"
            >
              重新自测
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full">
      <div className="flex items-center justify-between mb-4">
        <a href={`/${chapter.slug}`} className="text-sm text-blue-500 hover:underline">
          ← 返回
        </a>
        <span className="text-sm text-gray-400">
          {currentQ + 1}/{questions.length}
        </span>
      </div>

      <div className="h-1.5 bg-gray-100 rounded-full mb-4 overflow-hidden">
        <div
          className="h-full bg-blue-500 rounded-full transition-all"
          style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-4">
        <p className="font-medium text-lg mb-4">{q.question}</p>

        {q.type === "choice" && q.options ? (
          <div className="space-y-2">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                className={`w-full text-left p-3 rounded-lg border text-sm transition-all active:scale-[0.98] ${
                  answers[q.id] === opt
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <span className="font-mono text-gray-400 mr-2">
                  {String.fromCharCode(65 + i)}.
                </span>
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <div>
            <textarea
              value={answers[q.id] || ""}
              onChange={(e) => handleAnswer(e.target.value)}
              placeholder="输入你的回答..."
              className="w-full p-3 rounded-lg border border-gray-200 text-sm min-h-[120px] resize-y focus:outline-none focus:border-blue-500"
            />
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
          disabled={currentQ === 0}
          className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium disabled:opacity-30"
        >
          上一题
        </button>
        {currentQ < questions.length - 1 ? (
          <button
            onClick={() => setCurrentQ(currentQ + 1)}
            className="flex-1 py-2.5 rounded-xl bg-gray-900 text-white text-sm font-medium"
          >
            下一题
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={Object.keys(answers).length < questions.length}
            className="flex-1 py-2.5 rounded-xl bg-blue-500 text-white text-sm font-medium disabled:opacity-30"
          >
            提交 ({Object.keys(answers).length}/{questions.length})
          </button>
        )}
      </div>
    </main>
  );
}
