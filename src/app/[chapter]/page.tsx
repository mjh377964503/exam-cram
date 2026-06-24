import { notFound } from "next/navigation";
import chapters from "@/content/chapters.json";
import fs from "fs";
import path from "path";
import MarkdownContent from "@/components/MarkdownContent";
import Link from "next/link";

export function generateStaticParams() {
  return chapters.chapters.map((ch) => ({ chapter: ch.slug }));
}

async function getChapterContent(slug: string) {
  const filePath = path.join(process.cwd(), "src", "content", `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf-8");
}

export default async function ChapterPage({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: slug } = await params;
  const chapter = chapters.chapters.find((ch) => ch.slug === slug);
  if (!chapter) notFound();

  const content = await getChapterContent(slug);

  return (
    <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full">
      <div className="mb-6">
        <Link href="/" className="text-blue-500 text-sm hover:underline">
          ← 返回目录
        </Link>
      </div>

      <header className="mb-6">
        <span className="text-3xl mr-2">{chapter.icon}</span>
        <h1 className="text-xl font-bold mt-2">{chapter.title}</h1>
        <p className="text-gray-500 text-sm mt-1">
          {chapter.concepts.length} 个知识点
        </p>
      </header>

      <article className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-6">
        {content ? (
          <MarkdownContent content={content} />
        ) : (
          <div className="space-y-6">
            {chapter.concepts.map((concept, i) => (
              <section key={i}>
                <h2 className="font-semibold text-lg mb-2">{concept.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">{concept.brief}</p>
              </section>
            ))}
          </div>
        )}
      </article>

      <Link
        href={`/${slug}/quiz`}
        className="block w-full text-center bg-blue-500 text-white py-3 px-4 rounded-xl font-semibold hover:bg-blue-600 active:scale-[0.98] transition-all shadow-sm"
      >
        开始自测
      </Link>
    </main>
  );
}
