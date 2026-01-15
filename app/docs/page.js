'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTheme } from '../../components/ThemeProvider';
import styled from 'styled-components';

import ButtonShowcase from '../../components/ButtonShowcase';
import CardShowcase from '../../components/CardShowcase';
import HeaderShowcase from '../../components/HeaderShowcase';
import FooterShowcase from '../../components/FooterShowcase';
import SidebarShowcase from '../../components/SidebarShowcase';
import { Suspense } from 'react';
import DocsClient from './DocsClient';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DocsClient />
    </Suspense>
  );
}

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
  border: 2px solid ${({ active }) => (active ? '#800000' : '#ddd')};
  background: ${({ active }) => (active ? '#800000' : '#fff')};
  color: ${({ active }) => (active ? '#fff' : '#333')};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #800000;
  }
`;

/* ================= PAGE ================= */

export default function DocsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const section = searchParams.get('section');
  const themeFromUrl = searchParams.get('theme');

  // ✅ WAJIB: ambil setTheme
  const { theme, setTheme } = useTheme();

  /* ===== APPLY THEME FROM URL ===== */
  useEffect(() => {
    if (themeFromUrl) {
      setTheme(themeFromUrl);
    }
  }, [themeFromUrl, setTheme]);

  /* ===== SCROLL TO SECTION ===== */
  useEffect(() => {
    if (section) {
      const element = document.getElementById(section);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [section]);

  return (
    <>
    <ThemeBar>
        {['light', 'dark', 'colorful'].map((t) => (
            <ThemeButton
            key={t}
            active={theme === t}
            onClick={() => setTheme(t)}
            >
            {t.toUpperCase()}
            </ThemeButton>
        ))}
    </ThemeBar>
      <Intro>
        <h1
          style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
          }}
        >
          Design System Documentation
        </h1>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
          Welcome to our comprehensive design system. Browse through our collection
          of reusable components, view their variations, and copy ready-to-use code snippets.
        </p>
      </Intro>

      <Section id="button">
        <SectionTitle>Button Component</SectionTitle>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Interactive elements for triggering actions throughout your application.
        </p>
        <ButtonShowcase />
      </Section>

      <Section id="card">
        <SectionTitle>Card Component</SectionTitle>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Flexible containers for displaying grouped content.
        </p>
        <CardShowcase />
      </Section>

      <Section id="header">
        <SectionTitle>Header Component</SectionTitle>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Navigation and branding elements for the top of your pages.
        </p>
        <HeaderShowcase />
      </Section>

      <Section id="footer">
        <SectionTitle>Footer Component</SectionTitle>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Consistent bottom sections for your pages with links and information.
        </p>
        <FooterShowcase />
      </Section>

      <Section id="sidebar">
        <SectionTitle>Sidebar Component</SectionTitle>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Vertical navigation panels for organizing your application's structure.
        </p>
        <SidebarShowcase />
      </Section>
    </>
  );
}
