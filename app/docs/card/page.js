'use client';
import styled from 'styled-components';
import CardShowcase from '../../../components/CardShowcase';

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

export default function CardPage() {
    return (
        <div>
            <PageHeader>
                <Title>Card</Title>
                <Description>
                    Cards contain content and actions about a single subject.
                    They are perfect for displaying grouped information.
                </Description>
            </PageHeader>
            <CardShowcase />
        </div>
    );
}
