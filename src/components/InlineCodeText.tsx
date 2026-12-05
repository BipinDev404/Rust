interface InlineCodeTextProps {
  text: string;
  codeClassName?: string;
}

export function InlineCodeText({ text, codeClassName }: InlineCodeTextProps) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className={
                codeClassName ??
                'rounded px-1.5 py-0.5 font-mono text-[0.88em] bg-current/10'
              }
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}

export function stripBackticks(text: string): string {
  return text.replace(/`/g, '');
}
