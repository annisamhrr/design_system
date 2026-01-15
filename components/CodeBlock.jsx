'use client';

import styled from 'styled-components';

const Wrapper = styled.pre`
  background: #0f172a;        /* dark navy */
  color: #e5e7eb;
  padding: 16px 20px;
  border-radius: 12px;
  font-size: 13px;
  line-height: 1.6;
  overflow-x: auto;
  font-family: 'JetBrains Mono', monospace;
`;

export default function CodeBlock({ children }) {
  return (
    <Wrapper>
      <code>{children}</code>
    </Wrapper>
  );
}
