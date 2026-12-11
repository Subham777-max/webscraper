import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const markdownComponents = {
  h1: ({ children }) => (
    <h1 className="text-xl font-semibold tracking-tight text-neutral-950 mt-5 mb-2.5 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-lg font-semibold tracking-tight text-neutral-950 mt-5 mb-2 first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-base font-semibold text-neutral-900 mt-4 mb-1.5 first:mt-0">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-sm sm:text-[15px] leading-7 text-neutral-700 mb-3.5 last:mb-0">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-5 space-y-1.5 my-3 text-sm sm:text-[15px] leading-6 text-neutral-700 marker:text-neutral-400">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-5 space-y-1.5 my-3 text-sm sm:text-[15px] leading-6 text-neutral-700 marker:text-neutral-500 marker:font-medium">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-neutral-950">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic text-neutral-800">{children}</em>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-neutral-950 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-950 transition-colors"
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-neutral-900 pl-4 my-4 text-neutral-600 italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-5 border-neutral-200" />,
  pre: ({ children }) => (
    <pre className="my-4 overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-100 p-4 font-mono text-xs leading-6 text-neutral-900">
      {children}
    </pre>
  ),
  code: ({ className, children, ...props }) => {
    const isBlock = Boolean(className);
    if (isBlock) {
      return (
        <code className="font-mono text-xs text-neutral-900" {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="rounded bg-neutral-100 border border-neutral-200 px-1.5 py-0.5 font-mono text-[12px] text-neutral-900"
        {...props}
      >
        {children}
      </code>
    );
  },
  table: ({ children }) => (
    <div className="my-4 overflow-x-auto rounded-lg border border-neutral-200">
      <table className="w-full border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-neutral-100 text-neutral-900">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="border-b border-neutral-200 px-3.5 py-2 font-semibold text-xs uppercase tracking-wider">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-neutral-200 px-3.5 py-2 text-neutral-700 last:border-b-0">
      {children}
    </td>
  ),
};

function MarkdownRenderer({ content }) {
  return (
    <div className="max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={markdownComponents}
      >
        {content || ""}
      </ReactMarkdown>
    </div>
  );
}

export default MarkdownRenderer;
