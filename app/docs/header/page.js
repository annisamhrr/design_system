'use client';
import styled from 'styled-components';
import HeaderShowcase from '../../../components/HeaderShowcase';

const PageHeader = styled.div`
  margin-bottom: 3rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: #800000;
  margin-bottom: 1rem;
`;

const Description = styled.p`
  font-size: 1.1rem;
  color: #666;
  line-height: 1.6;
`;

export default function HeaderPage() {
    return (
        <div>
            <PageHeader>
                <Title>Header</Title>
                <Description>
                    Headers appear at the top of the screen and provide consistent navigation and branding.
                </Description>
            </PageHeader>
            <HeaderShowcase />
        </div>
    );
}
