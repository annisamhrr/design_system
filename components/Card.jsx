'use client';

import styled, { css } from 'styled-components';
import { useEffect } from 'react';

/* ================= VARIANTS ================= */

const variants = {
  default: css`
    background: #800000;
    color: white;
    padding: 28px;
  `,

  article: css`
    background: white;
    color: #222;
    padding: 24px;
  `,

  articleWithButton: css`
    background: white;
    padding: 0;
    overflow: hidden;
  `,

  animatedSideline: css`
    background: #800000;
    color: white;
    padding: 28px;
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: -100%;
      width: 4px;
      height: 100%;
      background: linear-gradient(
        to bottom,
        transparent,
        #ffffff,
        transparent
      );
      animation: sidelineMove 3s infinite;
    }
  `,
};

/* ================= CARD ================= */

const StyledCard = styled.div`
  ${({ $variant }) => variants[$variant]};

  border-radius: 16px;
  height: 320px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  box-shadow: 0 10px 28px rgba(0,0,0,0.08);
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 40px rgba(0,0,0,0.12);
  }
`;

/* ================= CODE BLOCK ================= */

const CodeWrapper = styled.pre`
  margin-top: 16px;
  background: #2b2b2b;
  color: #f8f8f2;
  padding: 20px;
  border-radius: 14px;
  font-size: 13px;
  line-height: 1.6;
  overflow-x: auto;

  box-shadow: inset 0 0 0 2px #800000;

  code {
    font-family: 'JetBrains Mono', monospace;
    white-space: pre;
  }
`;

/* ================= TEXT ================= */

export const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 800;
  text-transform: uppercase;
`;

export const CardContent = styled.p`
  font-size: 14px;
  line-height: 1.6;
  opacity: 0.9;
`;

/* ================= ARTICLE PARTS ================= */

export const CardImage = styled.div`
  height: 140px;
  background: linear-gradient(135deg, #800000, #a83232);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: white;
`;

export const CardBody = styled.div`
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const CardFooter = styled.div`
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ArticleMeta = styled.div`
  font-size: 12px;
  color: #777;
`;

export const ArticleTitle = styled.h3`
  font-size: 17px;
  font-weight: 700;
  color: #800000;
`;

export const ArticleExcerpt = styled.p`
  font-size: 13px;
  line-height: 1.5;
  color: #555;
`;

export const Tag = styled.span`
  background: #f3f3f3;
  color: #800000;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
`;

export const ArticleButton = styled.button`
  background: #800000;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`;

/* ================= ANIMATION ================= */

const AnimationStyles = () => {
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes sidelineMove {
        0% { top: -100%; }
        50% { top: 100%; }
        100% { top: -100%; }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);
  return null;
};

/* ================= MAIN EXPORT ================= */

export default function Card({ variant = 'default', children, code }) {
  return (
    <>
      <AnimationStyles />

      <div>
        <StyledCard $variant={variant}>
          {children}
        </StyledCard>

        {code && (
          <CodeWrapper>
            <code>{code}</code>
          </CodeWrapper>
        )}
      </div>
    </>
  );
}
