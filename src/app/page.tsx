import chapters from "@/content/chapters.json";

export default function Home() {
  return (
    <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">{chapters.subject}</h1>
        <p className="text-gray-500 mt-1 text-sm">
          {chapters.totalConcepts} 个知识点 · {chapters.totalQuestions} 道自测题
        </p>
      </header>

      <section className="mb-6">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">
          学习进度
        </h2>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex justify-between text-sm mb-2">
            <span>整体进度</span>
            <span className="font-mono text-gray-500">0/{chapters.totalConcepts}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-300"
              style={{ width: "0%" }}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">
          章节
        </h2>
        <ul className="space-y-2">
          {chapters.chapters.map((ch) => (
            <li key={ch.slug}>
              <a
                href={`/${ch.slug}`}
                className="block bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:border-blue-200 hover:shadow transition-all active:scale-[0.98]"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{ch.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">
                      {ch.concepts.length} 个知识点
                    </p>
                  </div>
                  <span className="text-xl">{ch.icon}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-8 text-center text-xs text-gray-300">
        AI 生成内容 · 仅供学习参考
      </footer>
    </main>
  );
}
