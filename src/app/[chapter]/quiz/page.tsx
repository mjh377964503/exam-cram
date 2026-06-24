import { notFound } from "next/navigation";
import chapters from "@/content/chapters.json";
import fs from "fs";
import path from "path";
import QuizClient from "./QuizClient";

export function generateStaticParams() {
  return chapters.chapters.map((ch) => ({ chapter: ch.slug }));
}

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

function loadQuizData(slug: string): QuizData | null {
  try {
    const filePath = path.join(process.cwd(), "src", "content", `quiz-${slug}.json`);
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    return null;
  }
}

export default async function QuizPage({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: slug } = await params;
  const chapter = chapters.chapters.find((ch) => ch.slug === slug);
  if (!chapter) notFound();

  const quizData = loadQuizData(slug);

  if (!quizData) {
    return (
      <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full text-center">
        <p className="text-gray-400 mb-4">该章节暂无自测题</p>
        <a href={`/${slug}`} className="text-blue-500 text-sm hover:underline">
          ← 返回学习
        </a>
      </main>
    );
  }

  return <QuizClient chapter={chapter} quizData={quizData} />;
}
