'use client';

import styled from 'styled-components';
import Sidebar from './Sidebar';
import ComponentPreview from './ComponentPreview';

const ShowcaseContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
`;

const PreviewWrapper = styled.div`
  display: flex;
  background: #f9f9f9;
  width: 100%;
  height: 500px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px dashed #ddd;
`;

const SidebarFrame = styled.div`
  width: 280px;
  height: 100%;
`;

const mockSections = [
  {
    title: 'Main',
    items: [
      { label: 'Dashboard' },
      { label: 'Settings' },
    ],
  },
];

export default function SidebarShowcase() {
  return (
    <ShowcaseContainer>

      <ComponentPreview
        title="Variant 1: Default"
        code={`<Sidebar
  variant="default"
  title="SIDEBAR"
  sections={mockSections}
/>`}
      >
        <PreviewWrapper>
          <SidebarFrame>
            <Sidebar
              variant="default"
              title="SIDEBAR"
              sections={mockSections}
            />
          </SidebarFrame>
        </PreviewWrapper>
      </ComponentPreview>

      <ComponentPreview
        title="Variant 2: Collapsible"
        code={`<Sidebar
  variant="collapsible"
  collapsible
  sections={mockSections}
/>`}
      >
        <PreviewWrapper>
          <SidebarFrame>
            <Sidebar
              variant="collapsible"
              collapsible
              sections={mockSections}
            />
          </SidebarFrame>
        </PreviewWrapper>
      </ComponentPreview>

      <ComponentPreview
        title="Variant 3: Dashboard"
        code={`<Sidebar
  variant="dashboard"
  title="DASHBOARD"
  profile={{
    name: 'User',
    role: 'Admin',
    initials: 'U',
  }}
  sections={mockSections}
/>`}
      >
        <PreviewWrapper>
          <SidebarFrame>
            <Sidebar
              variant="dashboard"
              title="DASHBOARD"
              profile={{
                name: 'User',
                role: 'Admin',
                initials: 'U',
              }}
              sections={mockSections}
            />
          </SidebarFrame>
        </PreviewWrapper>
      </ComponentPreview>

    </ShowcaseContainer>
  );
}
