import React from "react";

interface CodeBlockProps {
  children: string;
  title?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ children, title }) => {
  return (
    <div className="my-5">
      {title && (
        <div className="text-xs font-mono px-4 py-1.5 rounded-t-lg inline-block" style={{ background: "hsl(var(--zc-navy-light))", color: "hsl(var(--zc-cyan))" }}>
          {title}
        </div>
      )}
      <pre
        className="p-5 rounded-lg font-mono text-sm leading-7 overflow-x-auto border-l-[5px]"
        style={{
          background: "hsl(var(--zc-navy))",
          color: "hsl(210, 30%, 88%)",
          borderLeftColor: "hsl(var(--zc-red))",
          borderTopLeftRadius: title ? 0 : undefined,
        }}
      >
        <code>{children}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
