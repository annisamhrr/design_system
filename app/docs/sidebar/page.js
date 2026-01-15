// components/Sidebar.jsx
'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';
import { Suspense } from 'react';
import DocsClient from './DocsClient';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DocsClient />
    </Suspense>
  );
}


const SidebarContainer = styled.div`
  width: 280px;
  background: ${props => props.variant === 'dark' ? '#333' : '#f8f8f8'};
  color: ${props => props.variant === 'dark' ? '#fff' : '#333'};
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const SidebarTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 800;
  padding: 1.5rem 1rem;
  margin: 0;
  border-bottom: 1px solid #ddd;
  color: #800000;
  background: #fff;
`;

const SectionTitle = styled.h3`
  font-size: 0.9rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 1rem 1rem 0.5rem;
  margin: 0;
  color: #666;
`;

const MenuItem = styled.a`
  display: block;
  padding: 0.75rem 1rem;
  text-decoration: none;
  color: ${props => props.active ? '#800000' : '#333'};
  font-weight: ${props => props.active ? '600' : '400'};
  background: ${props => props.active ? '#ffe6e6' : 'transparent'};
  border-left: 3px solid ${props => props.active ? '#800000' : 'transparent'};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: #f0f0f0;
    color: #800000;
  }
`;

export default function Sidebar({ title = "Menu", sections = [], variant = "default" }) {
    const router = useRouter();

    const handleScrollClick = (sectionId) => {
        // Jika sudah di halaman docs, scroll ke section
        if (window.location.pathname === '/docs') {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                // Update URL tanpa reload
                window.history.pushState({}, '', `/docs?section=${sectionId}`);
            }
        } else {
            // Jika di halaman lain, navigasi ke docs dengan section
            router.push(`/docs?section=${sectionId}`);
        }
    };

    return (
        <SidebarContainer variant={variant}>
            <SidebarTitle>{title}</SidebarTitle>
            
            {sections.map((section, index) => (
                <div key={index}>
                    <SectionTitle>{section.title}</SectionTitle>
                    <div>
                        {section.items.map((item, itemIndex) => {
                            if (item.href) {
                                return (
                                    <Link href={item.href} key={itemIndex} passHref legacyBehavior>
                                        <MenuItem active={item.active}>
                                            {item.label}
                                        </MenuItem>
                                    </Link>
                                );
                            }
                            
                            if (item.onClick) {
                                return (
                                    <MenuItem 
                                        key={itemIndex} 
                                        onClick={item.onClick}
                                        active={item.active}
                                    >
                                        {item.label}
                                    </MenuItem>
                                );
                            }
                            
                            // Default: scroll navigation
                            return (
                                <MenuItem 
                                    key={itemIndex}
                                    onClick={() => handleScrollClick(item.label.toLowerCase())}
                                    active={item.active}
                                >
                                    {item.label}
                                </MenuItem>
                            );
                        })}
                    </div>
                </div>
            ))}
        </SidebarContainer>
    );
}