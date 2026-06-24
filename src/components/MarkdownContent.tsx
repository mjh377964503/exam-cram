export default function MarkdownContent({ content }: { content: string }) {
  const html = content
    .replace(/^### (.+)$/gm, '<h3 class="font-semibold text-base mt-5 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="font-bold text-lg mt-6 mb-3">$1</h2>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 text-sm text-gray-600 leading-relaxed">$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li class="ml-4 text-sm text-gray-600 leading-relaxed">$1. $2</li>')
    .replace(/\n\n/g, '</p><p class="text-sm text-gray-600 leading-relaxed mb-3">')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>')
    .replace(/`(.+?)`/g, '<code class="bg-gray-100 px-1 py-0.5 rounded text-xs font-mono text-blue-600">$1</code>');

  return (
    <div
      className="prose-sm max-w-none"
      dangerouslySetInnerHTML={{ __html: `<p class="text-sm text-gray-600 leading-relaxed mb-3">${html}</p>` }}
    />
  );
}
