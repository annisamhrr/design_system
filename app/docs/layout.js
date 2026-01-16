'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import styled from 'styled-components';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';
import Footer from '../../components/Footer';
import { ThemeProvider } from '../../components/ThemeProvider'; 

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex: 1;
  position: relative;
`;

const SidebarWrapper = styled.div`
  position: sticky;
  top: 0;
  height: calc(100vh - 80px);
  overflow-y: auto;
  flex-shrink: 0;
  border-right: 1px solid #ddd;
  background: #f8f8f8;
  z-index: 10;
  width: 280px;
`;

const MainContent = styled.main`
  flex: 1;
  padding: 3rem;
  overflow-x: hidden;
  max-width: 1200px;
  margin: 0 auto;
  width: calc(100% - 280px);
`;

export default function DocsLayout({ children }) {
    const pathname = usePathname();
    
    const sidebarSections = [
        {
            title: 'Components',
            items: [
                { 
                    label: 'Button', 
                    href: '/docs/button',
                    // active: pathname === '/docs' || pathname === '/docs/button'
                },
                { 
                    label: 'Card', 
                    href: '/docs/card',
                    // active: pathname === '/docs/card'
                },
                { 
                    label: 'Header', 
                    href: '/docs/header',
                    // active: pathname === '/docs/header'
                },
                { 
                    label: 'Footer', 
                    href: '/docs/footer',
                    // active: pathname === '/docs/footer'
                },
                { 
                    label: 'Sidebar', 
                    href: '/docs/sidebarshowcase',
                    // active: pathname === '/docs/sidebar'
                },
            ],
        },
    ];

    return (
        <ThemeProvider>
        <PageWrapper>
            <Header variant="default" />
            <ContentWrapper>
                <SidebarWrapper>
                    <Sidebar
                        title="DOCS"
                        sections={sidebarSections}
                        variant="default"
                    />
                </SidebarWrapper>
                <MainContent>
                    {children}
                </MainContent>
            </ContentWrapper>
            <Footer variant="minimal" />
        </PageWrapper>
        </ThemeProvider>
    );
}