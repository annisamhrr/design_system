'use client';
import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';
import Link from 'next/link';

/* =======================
   VARIANT STYLE
======================= */
const variants = {
  default: css`
    background-color: var(--color-primary, #800000);
    color: var(--color-text, #ffffff);
    padding: 1rem 2.5rem;
  `,

  hero: css`
    background: linear-gradient(135deg, var(--color-primary, #800000), var(--color-textSecondary, #a83232));
    color: var(--color-text, #ffffff);
    padding: 3rem 2.5rem;
    text-align: center;
  `,

  shimmer: css`
    background: linear-gradient(
      90deg,
      var(--color-bgSecondary, #5a0000) 0%,
      var(--color-primary, #800000) 25%,
      var(--color-textSecondary, #a83232) 50%,
      var(--color-primary, #800000) 75%,
      var(--color-bgSecondary, #5a0000) 100%
    );
    background-size: 200% 100%;
    animation: shimmerMove 4s linear infinite;
    color: var(--color-text, #ffffff);
    padding: 1rem 2.5rem;
  `,
};

/* =======================
   MOTION VARIANT
======================= */
const motionVariants = {
  default: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
  },
  hero: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
  },
  shimmer: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
};

/* =======================
   STYLED COMPONENT
======================= */
const StyledHeader = styled(motion.header)`
  ${({ $variant }) => variants[$variant] || variants.default};
  position: relative;
  width: 100%;
  border-radius: 8px;
  font-family: 'Poppins', sans-serif;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  z-index: 50;
`;

const Nav = styled.nav`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  font-size: 1.4rem;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const NavItems = styled.div`
  display: flex;
  gap: 2rem;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavItem = styled(Link)`
  color: #ffffff;
  text-decoration: none;
  font-weight: 500;
  cursor: pointer;
  transition: 0.25s;
  opacity: 0.9;

  &:hover {
    color: #ffd6d6;
    opacity: 1;
  }
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 1rem;
`;

const AuthButton = styled.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;

  border: ${({ $primary }) =>
    $primary ? 'none' : '2px solid #ffffff'};

  background: ${({ $primary }) =>
    $primary ? '#600000' : 'transparent'};

  color: #ffffff;
  transition: 0.25s;

  &:hover {
    transform: translateY(-2px);
    background: ${({ $primary }) =>
    $primary ? '#a83232' : 'rgba(255,255,255,0.1)'};
  }
`;

/* =======================
   ANIMATION KEYFRAMES
======================= */
const AnimationStyles = styled.div`
  @keyframes shimmerMove {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
  }
`;

/* =======================
   COMPONENT
======================= */
export default function Header({
  variant = 'default',
  logo = 'DocsSystem',
  menu = [
    { label: 'Home', href: '/' },
    { label: 'Docs', href: '/docs' },
    { label: 'Components', href: '/docs/button' }
  ],
}) {
  return (
    <>
      <AnimationStyles />
      <StyledHeader
        $variant={variant}
        {...motionVariants[variant]}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <Nav>
          <NavItems>
            {menu.map((item, index) => (
              <NavItem key={index} href={item.href || '#'}>{item.label}</NavItem>
            ))}
          </NavItems>

          <AuthButtons>
            <AuthButton>Log In</AuthButton>
            <AuthButton $primary>Sign Up</AuthButton>
          </AuthButtons>
        </Nav>
      </StyledHeader>
    </>
  );
}
