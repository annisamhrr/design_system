'use client';
import { useState } from 'react';
import styled from 'styled-components';
import CodeBlock from './CodeBlock';

const Wrapper = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 2rem;
  background: white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
`;

const PreviewArea = styled.div`
  padding: 3rem;
  background: #f8fafc;
  display: flex;
  justify-content: center;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
  background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
  background-size: 20px 20px;
`;

const CodeArea = styled.div`
  background: #0f172a;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background: #f1f5f9;
  border-bottom: 1px solid #e2e8f0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #475569;
`;

const CopyButton = styled.button`
  background: white;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #f1f5f9;
    color: #0f172a;
  }
`;

export default function ComponentPreview({ title = "Preview", code, children }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Wrapper>
            <Header>
                <span>{title}</span>
            </Header>
            <PreviewArea>
                {children}
            </PreviewArea>
            <CodeArea>
                <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '8px 16px 0' }}>
                    <CopyButton onClick={handleCopy}>{copied ? 'Copied!' : 'Copy Code'}</CopyButton>
                </div>
                <CodeBlock>{code}</CodeBlock>
            </CodeArea>
        </Wrapper>
    );
}
