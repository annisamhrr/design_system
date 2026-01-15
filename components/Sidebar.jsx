'use client';

import styled, { css, createGlobalStyle } from 'styled-components';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/* ================= VARIANTS ================= */

const variants = {
  default: css`
    background: #2c1a1a;
    color: white;
    width: 250px;
    padding: 1.5rem;
  `,

  collapsible: css`
    background: #800000;
    color: white;
    width: ${({ $collapsed }) => ($collapsed ? '64px' : '250px')};
    padding: 1rem;
    transition: 0.3s ease;
  `,

  dashboard: css`
    background: linear-gradient(180deg, #1a0f0f, #2c1a1a);
    color: white;
    width: 280px;
    padding: 1.5rem;
  `,
};

/* ================= STYLED ================= */

const Wrapper = styled.aside`
  ${({ $variant }) => variants[$variant]};
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h3`
  font-size: 12px;
  letter-spacing: 2px;
  font-weight: 700;
  opacity: 0.7;
  text-transform: uppercase;
`;

const CollapseBtn = styled.button`
  background: none;
  border: none;
  color: inherit;
  font-size: 18px;
  cursor: pointer;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const ItemBase = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;
  font-size: 0.95rem;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
  }

  &.active {
    background: #800000;
    font-weight: 600;
  }
`;

const Section = styled.div`
  margin-top: 16px;
`;

const SectionTitle = styled.div`
  font-size: 11px;
  opacity: 0.5;
  margin-bottom: 8px;
  padding-left: 12px;
  text-transform: uppercase;
`;

const Profile = styled.div`
  display: flex;
  gap: 10px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 10px;
`;

const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #d36b6b;
  display: grid;
  place-items: center;
  font-weight: 700;
`;

/* ================= COMPONENT ================= */

export default function Sidebar({
  variant = 'default',
  title,
  collapsible = false,
  sections = [],
  profile,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <Wrapper $variant={variant} $collapsed={collapsed}>
        {(title || collapsible) && (
          <Header>
            {!collapsed && title && <Title>{title}</Title>}
            {collapsible && (
              <CollapseBtn onClick={() => setCollapsed(!collapsed)}>
                {collapsed ? '→' : '←'}
              </CollapseBtn>
            )}
          </Header>
        )}

        {!collapsed && profile && (
          <Profile>
            <Avatar>{profile.initials}</Avatar>
            <div>
              <strong>{profile.name}</strong>
              <div style={{ fontSize: 12 }}>{profile.role}</div>
            </div>
          </Profile>
        )}

        {!collapsed && (
          <Content>
            {sections.map((section, i) => (
              <Section key={i}>
                {section.title && (
                  <SectionTitle>{section.title}</SectionTitle>
                )}

                {section.items.map((item, idx) => {
                  const isActive =
                    item.href && pathname === item.href;

                  const content = (
                    <>
                      {item.icon && <span>{item.icon}</span>}
                      {item.label}
                    </>
                  );

                  return item.href ? (
                    <ItemBase
                      as={Link}
                      href={item.href}
                      key={idx}
                      className={isActive ? 'active' : ''}
                    >
                      {content}
                    </ItemBase>
                  ) : (
                    <ItemBase key={idx}>{content}</ItemBase>
                  );
                })}
              </Section>
            ))}
          </Content>
        )}
      </Wrapper>
    </>
  );
}
