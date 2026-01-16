'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import styled from 'styled-components';
import { useTheme } from '../../components/ThemeProvider';

import ButtonShowcase from '../../components/ButtonShowcase';
import CardShowcase from '../../components/CardShowcase';
import HeaderShowcase from '../../components/HeaderShowcase';
import FooterShowcase from '../../components/FooterShowcase';
import SidebarShowcase from '../../components/SidebarShowcase';

/* ================= STYLED ================= */

const Intro = styled.div`
  margin-bottom: 4rem;
  padding: 2rem;
  background: #fff0f0;
  border-radius: 12px;
  border: 1px solid #ffcccc;
`;

const Section = styled.div`
  margin-bottom: 5rem;
  scroll-margin-top: 100px;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  color: #800000;
  border-bottom: 2px solid #eee;
  padding-bottom: 1rem;
`;

const ThemeBar = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-bottom: 2rem;
`;

const ThemeButton = styled.button`
  padding: 0.5rem 1.2rem;
  border-radius: 999px;
  border: 2px solid ${({ $active }) => ($active ? '#800000' : '#ddd')};
  background: ${({ $active }) => ($active ? '#800000' : '#fff')};
  color: ${({ $active }) => ($active ? '#fff' : '#333')};
  font-weight: 600;
  cursor: pointer;

  &:hover {
    border-color: #800000;
  }
`;

/* ================= PAGE CONTENT ================= */

export default function DocsClient() {
  const searchParams = useSearchParams();
  const section = searchParams.get('section');
  const themeFromUrl = searchParams.get('theme');

  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (themeFromUrl) setTheme(themeFromUrl);
  }, [themeFromUrl, setTheme]);

  useEffect(() => {
    if (section) {
      const el = document.getElementById(section);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [section]);

  return (
    <>
      <ThemeBar>
        {['light', 'dark', 'colorful'].map((t) => (
          <ThemeButton
            key={t}
            $active={theme === t}
            onClick={() => setTheme(t)}
          >
            {t.toUpperCase()}
          </ThemeButton>
        ))}
      </ThemeBar>

      <Intro>
        <h1>Design System Documentation</h1>
        <p>Reusable UI components showcase</p>
      </Intro>

      <Section id="button">
        <SectionTitle>Button</SectionTitle>
        <ButtonShowcase />
      </Section>

      <Section id="card">
        <SectionTitle>Card</SectionTitle>
        <CardShowcase />
      </Section>

      <Section id="header">
        <SectionTitle>Header</SectionTitle>
        <HeaderShowcase />
      </Section>

      <Section id="footer">
        <SectionTitle>Footer</SectionTitle>
        <FooterShowcase />
      </Section>

      <Section id="sidebar">
        <SectionTitle>Sidebar</SectionTitle>
        <SidebarShowcase />
      </Section>
    </>
  );
}
