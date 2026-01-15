'use client';
import styled from 'styled-components';
import FooterShowcase from '../../../components/FooterShowcase';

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

export default function FooterPage() {
    return (
        <div>
            <PageHeader>
                <Title>Footer</Title>
                <Description>
                    Footers appear at the bottom of the page and provide supplementary links and copyright info.
                </Description>
            </PageHeader>
            <FooterShowcase />
        </div>
    );
}
