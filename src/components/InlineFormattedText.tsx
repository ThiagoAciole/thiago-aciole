import { Fragment } from "react";
import styled from "styled-components";

const InlineCode = styled.code`
  font-family: var(--font-mono);
  font-size: 0.85em;
  padding: 0.1rem 0.38rem;
  border-radius: 6px;
  background: var(--surface-elevated);
  border: 1px solid var(--hairline);
  color: var(--ink);
`;

export function InlineFormattedText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return <InlineCode key={idx}>{part.slice(1, -1)}</InlineCode>;
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
