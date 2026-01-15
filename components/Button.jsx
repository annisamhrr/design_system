'use client';
import styled, { css } from 'styled-components';

const variants = {
  default: css`
    background: #800000;
    color: white;
    border: 2px solid #800000;
  `,

  primary: css`
    background: #800000;
    color: white;
    border: 2px solid #800000;
  `,

  secondary: css`
    background: #f3e6e6;
    color: #800000;
    border: 2px solid #d6b3b3;
  `,

  danger: css`
    background: #5a0000;
    color: white;
    border: 2px solid #5a0000;
  `,

  outline: css`
    background: transparent;
    color: #800000;
    border: 2px solid #800000;
  `,
};

const StyledButton = styled.button`
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;

  ${({ $variant }) => variants[$variant]}

  &:hover {
    opacity: 0.9;
  }
`;

export default function Button({
  label,
  variant = 'default',
  ...props
}) {
  return (
    <StyledButton $variant={variant} {...props}>
      {label}
    </StyledButton>
  );
}
