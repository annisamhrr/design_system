'use client';

import styled from 'styled-components';
import { useTheme } from './ThemeProvider';

const FloatingPanel = styled.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: white;
  border-radius: 14px;
  padding: 14px;
  box-shadow: 0 12px 30px rgba(0,0,0,0.15);
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 9999;
`;

const ThemeButton = styled.button`
  border: none;
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
`;

export default function ThemeConfigurator() {
  const { setTheme } = useTheme();

  return (
    <FloatingPanel>
      <ThemeButton onClick={() => setTheme('light')}>🌤 Light</ThemeButton>
      <ThemeButton onClick={() => setTheme('dark')}>🌙 Dark</ThemeButton>
      <ThemeButton onClick={() => setTheme('colorful')}>🎨 Colorful</ThemeButton>
    </FloatingPanel>
  );
}
